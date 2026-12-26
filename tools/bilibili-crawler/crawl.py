#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""被窝卷的小窝 · B 站自动发现爬虫（二次开发版）

来源说明
--------
本文件基于 GitHub 开源项目 `yingchuixue12/bilibili-crawler`（MIT License）
的“无 Cookie 抓取 B 站公开视频元数据”思路二次开发，原项目见
https://github.com/yingchuixue12/bilibili-crawler
与同目录 UPSTREAM.md。原作者只提供了按 UP 主空间抓取视频列表的脚本；
本项目把它改造成“关键词自动发现 → 相关性筛选 → 自动分类 → 取播放地址 →
写回小程序 data.js”的离线维护工具。

它做什么
--------
1. 按 works.json 里的关键词逐页搜索 B 站公开视频；
2. 只保留标题 / 标签 / 简介提到布团卷（或白名单作者）的视频；
3. 按“直播回放 / 投稿视频 / 歌切·二创”自动分类，读取真实标题、UP 主、
   发布时间、时长、封面和分 P 列表；
4. 取每个视频第 1 个分 P 的匿名 MP4 播放地址（默认 720P，HTTP 直链）；
5. 把结果写进 data.js 的 <works:auto:start> ... <works:auto:end> 区块；
6. 每一步的原始响应都存进 snapshots/，断网时可用 --offline 重建 data.js。

它不做什么
----------
* 不登录、不使用 Cookie、不抓取用户隐私数据；
* 不下载、不保存视频 / 音频文件，只记录 B 站 CDN 的临时播放直链；
* 不绕过付费 / 会员 / 地区限制，只取匿名可播放的公开内容；
* 小程序运行时不会运行本脚本，也不直接访问 B 站接口。

用法（在 beiwowo-miniprogram/tools/bilibili-crawler 目录下）
----------------------------------------------------------
    python crawl.py                 # 联网：自动发现 + 补齐快照 + 写 data.js
    python crawl.py --refresh       # 忽略旧快照，全部重新抓取
    python crawl.py --offline       # 不联网，仅用 snapshots/ 重建 data.js
    python crawl.py --dry-run       # 只抓取 / 统计，不写 data.js
    python crawl.py --delay 0.8     # 放慢请求速度（默认 0.5 秒基准）

依赖：Python 3.9+，requests（见 requirements.txt）。请遵守 B 站 robots 与
服务条款，保持合理频率，仅用于非商业粉丝展示；作品版权归原作者所有。
"""

from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any
from urllib.parse import parse_qs, quote, urlparse

try:
    import requests
except ImportError:  # pragma: no cover - 只给没装依赖的用户一个清楚提示
    raise SystemExit("缺少 requests：请先执行 `pip install -r requirements.txt`，或使用 `--offline`。")


# ---------------------------------------------------------------------------
# 路径与常量
# ---------------------------------------------------------------------------
HERE = Path(__file__).resolve().parent
PROJECT_ROOT = HERE.parent.parent
DATA_FILE = PROJECT_ROOT / "data.js"
CONFIG_FILE = HERE / "works.json"
SNAPSHOT_DIR = HERE / "snapshots"
VIEW_DIR = SNAPSHOT_DIR / "views"
STREAM_DIR = SNAPSHOT_DIR / "streams"
INDEX_FILE = SNAPSHOT_DIR / "index.json"
ACCOUNT_FILE = SNAPSHOT_DIR / "account.json"
LATEST_FILE = SNAPSHOT_DIR / "works.latest.json"

START_MARK = "// <works:auto:start>"
END_MARK = "// <works:auto:end>"

SEARCH_API = "https://api.bilibili.com/x/web-interface/search/type"
VIEW_API = "https://api.bilibili.com/x/web-interface/view"
CARD_API = "https://api.bilibili.com/x/web-interface/card"
PLAYURL_API = "https://api.bilibili.com/x/player/playurl"

DESKTOP_UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36"
)
SHANGHAI = timezone(timedelta(hours=8))

# 默认抓取节奏（秒）。想更保守可以 --delay 1.0。
DEFAULT_DELAY = 0.5

# 总结规则：这些账号长期搬运 / 留存布团卷的直播与歌切。
ARCHIVE_AUTHORS = {
    "直播留档员",
    "゚゚゚",
    "陽だまりにて和む猫_",
    "北辰寂寒",
    "ぜろいち_",
    "押入れ住み",
    "bronya-official",
}
CUT_AUTHORS = {
    "钅太",
    "岚影湖光",
    "超浓厚水蜜桃果汁",
    "dioneni",
    "Cheese_catt",
    "苏轼_Official",
    "chickenjohn",
    "活档",
}
COMPILATION_AUTHORS = {"_yagumi_"}
VIDEO_AUTHORS = {
    "叶叶叶叶叶书瑶",
    "聆听黑暗浪潮",
    "炎炎玉子卷き",
    "慕秋帆",
    "-時雨ユカリ-",
    "贰三3三",
    "大颗玉米Darkyume",
}
TONE_CYCLE = ["peach", "butter", "rose", "sage"]
GLYPH_CYCLE = {
    "歌切": ["♪", "♫", "♩", "♬"],
    "二创": ["✿", "✦", "❋", "❀"],
    "合集": ["♫", "♪", "♬", "♩"],
}
QUALITY_LABELS = {16: "360P", 32: "480P", 64: "720P", 80: "1080P", 112: "1080P+", 120: "4K"}


class CrawlError(RuntimeError):
    """抓取失败时抛出，带可读原因。"""


# ---------------------------------------------------------------------------
# 基础工具
# ---------------------------------------------------------------------------
def now_iso() -> str:
    return datetime.now(SHANGHAI).strftime("%Y-%m-%dT%H:%M:%S%z")


def clean_text(value: Any) -> str:
    text = html.unescape(str(value or ""))
    text = re.sub(r"<[^>]+>", "", text)
    return re.sub(r"\s+", " ", text).strip()


def normalize_image_url(value: Any) -> str:
    url = str(value or "").strip()
    if url.startswith("//"):
        url = "https:" + url
    elif url.startswith("http://"):
        url = "https://" + url[len("http://"):]
    return url


def format_duration(seconds: int) -> str:
    seconds = max(0, int(seconds or 0))
    h, rem = divmod(seconds, 3600)
    m, s = divmod(rem, 60)
    if h:
        return f"{h:02d}:{m:02d}:{s:02d}"
    return f"{m:02d}:{s:02d}"


def load_json(path: Path) -> Any:
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path: Path, payload: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def load_config() -> dict[str, Any]:
    config = load_json(CONFIG_FILE)
    account = config.get("account") or {}
    for key in ("mid", "spaceUrl", "liveUrl"):
        if not account.get(key):
            raise CrawlError(f"works.json 的 account 缺少 {key}")
    if not (config.get("discovery") or {}).get("keywords"):
        raise CrawlError("works.json 的 discovery.keywords 不能为空")
    return config


def log(message: str) -> None:
    print(message, flush=True)


# ---------------------------------------------------------------------------
# HTTP 客户端：只带浏览器 UA 与公开页面 Referer
# ---------------------------------------------------------------------------
def build_session() -> requests.Session:
    session = requests.Session()
    session.headers.update(
        {
            "User-Agent": DESKTOP_UA,
            "Accept": "application/json, text/plain, */*",
            "Accept-Language": "zh-CN,zh;q=0.9,ja;q=0.8,en;q=0.6",
            "Origin": "https://www.bilibili.com",
            "Referer": "https://www.bilibili.com/",
        }
    )
    return session


def request_public_json(
    session: requests.Session,
    url: str,
    params: dict[str, Any] | None = None,
    referer: str = "https://www.bilibili.com/",
    retries: int = 4,
) -> dict[str, Any]:
    """请求公开 JSON 接口；对 412 / 429 / -799 等做退避重试。"""
    last_reason = "未知错误"
    for attempt in range(1, retries + 1):
        try:
            response = session.get(url, params=params, headers={"Referer": referer}, timeout=25)
        except requests.RequestException as exc:
            last_reason = f"网络异常：{exc}"
        else:
            status = response.status_code
            if status == 200:
                try:
                    payload = response.json()
                except ValueError:
                    last_reason = "响应不是合法 JSON"
                else:
                    if isinstance(payload, dict):
                        code = payload.get("code")
                        if code == 0:
                            return payload
                        last_reason = f"接口返回 code={code}：{payload.get('message') or payload.get('msg') or '无说明'}"
                        if code not in (-412, -799, -509):
                            raise CrawlError(f"{url} -> {last_reason}")
                    else:
                        raise CrawlError(f"{url} -> 响应结构异常")
            else:
                last_reason = f"HTTP {status}"
                if status not in (412, 429) and status < 500:
                    raise CrawlError(f"{url} -> {last_reason}")
        if attempt < retries:
            wait = min(8.0, 1.4 * attempt + (0.8 if "code=-799" in last_reason else 0.0))
            log(f"  ! 第 {attempt} 次请求失败（{last_reason}），{wait:.1f}s 后重试…")
            time.sleep(wait)
    raise CrawlError(f"{url} -> 重试 {retries} 次仍失败：{last_reason}")


# ---------------------------------------------------------------------------
# 获取账号名片、视频详情、播放地址
# ---------------------------------------------------------------------------
def fetch_account(session: requests.Session, mid: str) -> dict[str, Any]:
    payload = request_public_json(
        session,
        CARD_API,
        {"mid": mid, "photo": "true"},
        referer=f"https://space.bilibili.com/{mid}",
    )
    return payload


def fetch_view(session: requests.Session, bvid: str) -> dict[str, Any]:
    payload = request_public_json(
        session,
        VIEW_API,
        {"bvid": bvid},
        referer=f"https://www.bilibili.com/video/{bvid}",
    )
    data = payload.get("data")
    if not isinstance(data, dict) or not data.get("bvid"):
        raise CrawlError(f"view 接口没有返回 {bvid} 的详情")
    return payload


def fetch_playurl(session: requests.Session, bvid: str, cid: str, fetched_at: int | None = None) -> dict[str, Any]:
    """取第 1 个分 P 的匿名 MP4 播放地址（不下载文件）。"""
    payload = request_public_json(
        session,
        PLAYURL_API,
        {
            "bvid": bvid,
            "cid": str(cid),
            "qn": 64,
            "fnval": 0,
            "platform": "html5",
            "high_quality": 1,
        },
        referer=f"https://www.bilibili.com/video/{bvid}",
    )
    data = payload.get("data") or {}
    durl = data.get("durl") or []
    if not durl:
        raise CrawlError(f"playurl 接口没有返回 {bvid} 的 MP4 地址（可能需登录 / 充电 / 地区限制）")
    first = durl[0] or {}
    url = first.get("url") or first.get("backup_url") or ""
    if not url:
        raise CrawlError(f"playurl 返回的 {bvid} 地址为空")
    if url.startswith("http://"):
        url = "https://" + url[len("http://"):]
    if url.startswith("//"):
        url = "https:" + url
    fetched = int(fetched_at or time.time())
    deadline = 0
    try:
        query = parse_qs(urlparse(url).query)
        deadline = int((query.get("deadline") or ["0"])[0])
    except (ValueError, TypeError):
        deadline = 0
    quality = int(data.get("quality") or 0)
    return {
        "bvid": bvid,
        "cid": str(cid),
        "quality": quality,
        "qualityLabel": QUALITY_LABELS.get(quality, f"{quality}P" if quality else ""),
        "size": int(first.get("size") or 0),
        "length": int(first.get("length") or 0),
        "segmentCount": len(durl),
        "acceptQuality": data.get("accept_quality") or [],
        "url": url,
        "fetchedAt": fetched,
        # URL 里的 deadline 是 CDN 签名过期时间；没有时保守按 2 小时算。
        "expireAt": deadline or (fetched + 7200),
    }


# ---------------------------------------------------------------------------
# 自动发现与相关性筛选
# ---------------------------------------------------------------------------
def name_terms(discovery: dict[str, Any]) -> list[str]:
    return [str(t).strip().lower() for t in (discovery.get("nameTerms") or []) if str(t).strip()]


def search_text(item: dict[str, Any]) -> str:
    parts = [item.get("title"), item.get("tag"), item.get("description")]
    return html.unescape(" ".join(str(p or "") for p in parts)).lower()


def is_relevant(item: dict[str, Any], discovery: dict[str, Any]) -> bool:
    """标题 / 标签 / 简介要出现布团卷的名字；少数只写“小卷”的账号走白名单。"""
    text = search_text(item)
    if any(term in text for term in name_terms(discovery)):
        return True
    author = str(item.get("author") or "").strip()
    allow = {str(a).strip() for a in (discovery.get("authorAllowlist") or [])}
    return author in allow


def discover(session: requests.Session, discovery: dict[str, Any], search_delay: float) -> dict[str, dict[str, Any]]:
    """按关键词逐页搜索，返回 {bvid: 搜索条目}（只含强相关视频）。"""
    selected: dict[str, dict[str, Any]] = {}
    keywords = discovery.get("keywords") or []
    total_queries = sum(int(entry.get("pages") or 1) for entry in keywords)
    done = 0
    for entry in keywords:
        keyword = str(entry.get("q") or "").strip()
        pages = max(1, int(entry.get("pages") or 1))
        if not keyword:
            continue
        for page in range(1, pages + 1):
            done += 1
            params = {
                "search_type": "video",
                "keyword": keyword,
                "page": page,
                "page_size": 30,
                "order": "totalrank",
            }
            referer = "https://search.bilibili.com/all?keyword=" + quote(keyword)
            try:
                payload = request_public_json(session, SEARCH_API, params, referer=referer)
            except CrawlError as exc:
                log(f"  ! 搜索「{keyword}」第 {page} 页失败，跳过：{exc}")
                continue
            result = (payload.get("data") or {}).get("result") or []
            added = 0
            for item in result:
                if not isinstance(item, dict) or item.get("type") != "video":
                    continue
                bvid = str(item.get("bvid") or "").strip()
                if not bvid or bvid in selected:
                    continue
                if is_relevant(item, discovery):
                    selected[bvid] = item
                    added += 1
            log(f"  [{done:02d}/{total_queries:02d}] 「{keyword}」P{page}：{len(result)} 条 → 新增相关 {added}，累计 {len(selected)}")
            time.sleep(search_delay)
    if not selected:
        raise CrawlError("没有搜索到任何相关视频：请检查网络，或查看 works.json 的关键词。")
    return selected


# ---------------------------------------------------------------------------
# 数据清洗与自动分类
# ---------------------------------------------------------------------------
def slim_view_response(payload: dict[str, Any], fetched_at: int | None = None) -> dict[str, Any]:
    """只保留组装页面需要的字段，原始响应已经由调用方按需处理。"""
    data = payload.get("data") if isinstance(payload, dict) else None
    if not isinstance(data, dict):
        raise CrawlError("保存 view 快照失败：payload.data 不是对象")
    owner = data.get("owner") or {}
    stat = data.get("stat") or {}
    pages = []
    for index, page in enumerate(data.get("pages") or [], 1):
        pages.append(
            {
                "page": int(page.get("page") or index),
                "cid": str(page.get("cid") or ""),
                "part": str(page.get("part") or f"P{index}"),
                "duration": int(page.get("duration") or 0),
            }
        )
    slim = {
        "bvid": data.get("bvid"),
        "aid": data.get("aid"),
        "title": data.get("title"),
        "pic": data.get("pic"),
        "desc": data.get("desc"),
        "pubdate": data.get("pubdate"),
        "ctime": data.get("ctime"),
        "duration": data.get("duration"),
        "cid": str(data.get("cid") or (pages[0]["cid"] if pages else "")),
        "videos": data.get("videos"),
        "tname": data.get("tname"),
        "copyright": data.get("copyright"),
        "owner": {"mid": owner.get("mid"), "name": owner.get("name"), "face": owner.get("face")},
        "stat": {
            "view": stat.get("view"),
            "danmaku": stat.get("danmaku"),
            "reply": stat.get("reply"),
            "favorite": stat.get("favorite"),
            "coin": stat.get("coin"),
            "share": stat.get("share"),
            "like": stat.get("like"),
        },
        "pages": pages,
        "_fetchedAt": int(fetched_at or time.time()),
    }
    return slim


def normalize_view(raw: dict[str, Any]) -> dict[str, Any]:
    owner = raw.get("owner") or {}
    parts: list[dict[str, Any]] = []
    for index, page in enumerate(raw.get("pages") or [], 1):
        cid = str(page.get("cid") or "")
        if not cid:
            continue
        parts.append(
            {
                "page": int(page.get("page") or index),
                "cid": cid,
                "title": clean_text(page.get("part")) or f"P{index}",
                "duration": int(page.get("duration") or 0),
            }
        )
    first_cid = str(raw.get("cid") or "")
    if not parts and first_cid:
        parts = [{"page": 1, "cid": first_cid, "title": "P1", "duration": int(raw.get("duration") or 0)}]
    if not parts:
        parts = [{"page": 1, "cid": "", "title": "P1", "duration": int(raw.get("duration") or 0)}]
    published = int(raw.get("pubdate") or raw.get("ctime") or 0)
    duration_seconds = int(raw.get("duration") or sum(p["duration"] for p in parts))
    bvid = str(raw.get("bvid") or "").strip()
    return {
        "bvid": bvid,
        "title": clean_text(raw.get("title")) or bvid,
        "description": str(raw.get("desc") or ""),
        "publishedAt": published,
        "date": datetime.fromtimestamp(published, SHANGHAI).strftime("%Y-%m-%d") if published else "",
        "durationSeconds": duration_seconds,
        "duration": format_duration(duration_seconds),
        "author": clean_text(owner.get("name")) or "未知作者",
        "authorMid": str(owner.get("mid") or ""),
        "cover": normalize_image_url(raw.get("pic")),
        "cid": first_cid or parts[0]["cid"],
        "parts": parts,
        "partCount": len(parts),
        "tname": clean_text(raw.get("tname")),
    }


def classify(meta: dict[str, Any]) -> tuple[str, str]:
    """根据标题、作者、时长给出 (kind, type)。规则集中在这里，方便按需调整。"""
    title = meta["title"]
    author = meta["author"]
    duration = int(meta["durationSeconds"])
    upper = title.upper()

    # 1) 歌切合集（长视频、分 P 多，放“歌切 · 二创”里作为一个条目）
    if "合集" in title or author in COMPILATION_AUTHORS:
        return "creations", "合集"

    # 2) 直播回放：档案号 / 标题关键词 / 官方长时间【歌】
    if (
        author in ARCHIVE_AUTHORS
        or re.search(r"直播回放|回放|录播|直播留档|直播录像|直播录屏", title)
        or (author == "物述有栖_Official" and duration >= 3000)
    ):
        return "replays", ("长档回放" if duration >= 14400 else "常规回放")

    # 3) 专门做歌切 / 二创的 UP 主
    if author in CUT_AUTHORS:
        if "歌切" in title:
            return "creations", "歌切"
        return "creations", "二创"
    if author == "雨の歌Ame":
        return ("videos", "翻唱") if "百天纪念" in title else ("creations", "二创")
    if author == "叶叶叶叶叶书瑶" or author in VIDEO_AUTHORS:
        return "creations", "二创"
    if author == "天华鑫瑞":
        if "歌切" in title:
            return "creations", "歌切"
        if any(word in title for word in ("双声道", "雨夜的安眠", "轻语", "抽出了两个金")):
            return "creations", "二创"
        return "videos", "翻唱"
    if author == "夕涼見三":
        if "歌切" in title:
            return "creations", "歌切"
        if "自用" in title:
            return "creations", "二创"
        return "videos", "翻唱 MV" if ("MV" in upper or "OPUS" in upper) else "翻唱"
    if author == "久而山流海":
        return ("creations", "二创") if duration < 90 else ("videos", "翻唱")
    if author == "夜听雨0628" and duration < 100:
        return "creations", "二创"
    if author == "物述有栖_Official" and "自用" in title and "【歌】" not in title:
        return "creations", "二创"

    # 4) 通用兜底：有“歌切 / 切片”字样的先归二创，其余按投稿唱歌视频
    if "歌切" in title:
        return "creations", "歌切"
    if "切片" in title or "卷切" in title:
        return "creations", "二创"
    if author == "お布団巻き" and "LIVE2D" in upper:
        return "videos", "投稿"
    if "MV" in upper or "OPUS" in upper:
        return "videos", "翻唱 MV"
    return "videos", "翻唱"


def clean_description(raw: str) -> str:
    """把 B 站简介整理成适合放进卡片的一句话。"""
    text = html.unescape(re.sub(r"<[^>]+>", "", str(raw or "")))
    text = re.sub(r"https?://[^\s，。；）)】\]]+", " ", text)
    text = re.sub(r"(?:www\.|b23\.tv/|bili2233\.cn/)\S+", " ", text, flags=re.I)
    text = re.sub(r"BV[0-9A-Za-z]{10}", " ", text)
    text = re.sub(r"@[\w\u4e00-\u9fff_\-]+", " ", text)
    text = re.sub(r"(?i)ofter|oftmk", " ", text)
    text = re.sub(r"(?:个人主页|个人空间|直播间|主页|录播来源|直播来源|来源|直播时间|直播标题)\s*[:：]?\s*", " ", text)
    text = re.sub(r"[（(【\[]\s*[）)】\]]", " ", text)
    # 去掉简介里常见的装饰分隔线、颜文字尾巴和引流/封面致谢句，避免卡片摘要出现一长串符号。
    text = re.sub(r"[-_=—–─━~～﹍﹎﹉﹊＿‾]{2,}", " ", text)
    text = re.sub(r"[♪♫♬♩♡♥❤☆★✨🌸🎵🎶]+", " ", text)
    text = re.sub(
        r"(?:欢迎关注|感谢关注|求关注|喜欢的话|封面来自|封面图来自|封面：|背景图来自|素材来自|视频制作工具)[^。！!？?]*[。！!？?]?",
        " ",
        text,
    )
    text = re.sub(r"(?:【お布団巻き】\s*){2,}", " ", text)
    text = re.sub(r"素材\s*\d{4}[.\-/年]\d{1,2}[.\-/月]\d{1,2}日?", " ", text)
    # 去掉“关注喵 / 谢谢关注”等口号
    text = re.sub(r"(?:喜欢|请|欢迎|记得)?关注[^。！!？?]{0,26}(?:喵|谢谢|thanks?|thank you)[^。！!？?]*[。！!？?]?", " ", text, flags=re.I)
    text = re.sub(r"\s+", " ", text).strip(" \u3000，,。；;：:—~|/、-")
    text = re.sub(r"^[。；;，,、\s：:—~|/、-]+", "", text)
    return re.sub(r"\s+", " ", text).strip()


def fallback_summary(author: str, category: str, duration: str, part_count: int) -> str:
    if category == "replays":
        return f"来自「{author}」的直播留档，共 {part_count} 个分 P。" if part_count > 1 else f"来自「{author}」的直播留档，时长 {duration}。"
    if category == "videos":
        return f"「{author}」发布的翻唱投稿，时长 {duration}。"
    if category == "歌切":
        return f"「{author}」剪辑的直播歌切，时长 {duration}。"
    if category == "合集":
        return f"「{author}」整理的歌切合集，共 {part_count} 个分 P。"
    return f"「{author}」制作的二创短片，时长 {duration}。"


def clip_summary(text: str, limit: int = 78) -> str:
    if len(text) <= limit:
        return text
    match = re.match(r"^.{24,%d}[。！？!?]" % limit, text)
    if match:
        return match.group(0)
    return text[: limit - 1].rstrip("，,。；;：:、 ") + "…"


def make_summary(meta: dict[str, Any], category: str, override: dict[str, Any]) -> str:
    custom = override.get("summary") or override.get("note")
    if custom:
        return str(custom).strip()
    cleaned = clean_description(meta.get("description", ""))
    if len(cleaned) < 24:
        return fallback_summary(meta["author"], category, meta["duration"], meta["partCount"])
    return clip_summary(cleaned)


def tone_for(bvid: str, override: dict[str, Any]) -> str:
    if override.get("tone") in ("peach", "butter", "rose", "sage", "milk"):
        return str(override["tone"])
    index = int(hashlib.md5(bvid.encode("utf-8")).hexdigest(), 16) % len(TONE_CYCLE)
    return TONE_CYCLE[index]


def glyph_for(category: str, override: dict[str, Any], index: int = 0) -> str:
    if override.get("glyph"):
        return str(override["glyph"])
    cycle = GLYPH_CYCLE.get(category, GLYPH_CYCLE["二创"])
    return cycle[index % len(cycle)]


def ordered_types(records: list[dict[str, Any]], canonical: list[str], key: str = "type") -> list[str]:
    present = {str(item.get(key)) for item in records if item.get(key)}
    ordered = [label for label in canonical if label in present]
    extras = sorted(present - set(ordered))
    return ["全部"] + ordered + extras


# ---------------------------------------------------------------------------
# 组装 records（全部是小程序 data.js 直接可用的字段）
# ---------------------------------------------------------------------------
def stream_fields(stream: dict[str, Any] | None) -> dict[str, Any]:
    stream = stream or {}
    return {
        "streamUrl": str(stream.get("url") or ""),
        "streamQuality": str(stream.get("qualityLabel") or ""),
        "streamExpireAt": int(stream.get("expireAt") or 0),
    }


def build_records(
    views: list[dict[str, Any]],
    streams: dict[str, dict[str, Any]],
    config: dict[str, Any],
) -> tuple[dict[str, int], list[str], list[dict[str, Any]], list[str], list[dict[str, Any]], list[str], list[dict[str, Any]]]:
    overrides: dict[str, dict[str, Any]] = config.get("overrides") or {}
    replays: list[dict[str, Any]] = []
    videos: list[dict[str, Any]] = []
    creations: list[dict[str, Any]] = []
    glyph_index = 0

    for view in sorted(views, key=lambda item: (item["publishedAt"], item["bvid"]), reverse=True):
        bvid = view["bvid"]
        if not bvid:
            continue
        override = overrides.get(bvid) or {}
        kind, type_label = classify(view)
        url = f"https://www.bilibili.com/video/{bvid}"
        common = {
            "bvid": bvid,
            "title": override.get("displayTitle") or view["title"],
            "date": view["date"],
            "duration": view["duration"],
            "tone": tone_for(bvid, override),
            "author": view["author"],
            "cover": view["cover"],
            "url": url,
            "cid": view["cid"],
            "partCount": view["partCount"],
            "parts": view["parts"],
        }
        common.update(stream_fields(streams.get(bvid)))

        if kind == "replays":
            item = {
                "id": f"replay-{bvid}",
                "bvid": bvid,
                "title": override.get("displayTitle") or view["title"],
                "type": type_label,
                "date": view["date"],
                "duration": view["duration"],
                "tone": common["tone"],
                "author": view["author"],
                "summary": make_summary(view, "replays", override),
                "cover": view["cover"],
                "url": url,
                "cid": view["cid"],
                "partCount": view["partCount"],
                "parts": view["parts"],
                "streamUrl": common["streamUrl"],
                "streamQuality": common["streamQuality"],
                "streamExpireAt": common["streamExpireAt"],
            }
            if item["title"] != view["title"]:
                item["originalTitle"] = view["title"]
            replays.append(item)
        elif kind == "videos":
            item = {
                "id": f"video-{bvid}",
                "bvid": bvid,
                "title": override.get("displayTitle") or view["title"],
                "type": type_label,
                "date": view["date"],
                "duration": view["duration"],
                "tone": common["tone"],
                "author": view["author"],
                "summary": make_summary(view, "videos", override),
                "cover": view["cover"],
                "url": url,
                "cid": view["cid"],
                "partCount": view["partCount"],
                "parts": view["parts"],
                "streamUrl": common["streamUrl"],
                "streamQuality": common["streamQuality"],
                "streamExpireAt": common["streamExpireAt"],
            }
            if item["title"] != view["title"]:
                item["originalTitle"] = view["title"]
            videos.append(item)
        else:
            glyph = glyph_for(type_label, override, glyph_index)
            glyph_index += 1
            item = {
                "id": f"creation-{bvid}",
                "bvid": bvid,
                "title": override.get("displayTitle") or view["title"],
                "category": type_label,
                "date": view["date"],
                "duration": view["duration"],
                "tone": common["tone"],
                "glyph": glyph,
                "author": view["author"],
                "note": make_summary(view, type_label, override),
                "cover": view["cover"],
                "url": url,
                "cid": view["cid"],
                "partCount": view["partCount"],
                "parts": view["parts"],
                "streamUrl": common["streamUrl"],
                "streamQuality": common["streamQuality"],
                "streamExpireAt": common["streamExpireAt"],
            }
            if item["title"] != view["title"]:
                item["originalTitle"] = view["title"]
            creations.append(item)

    stats = {
        "total": len(replays) + len(videos) + len(creations),
        "replays": len(replays),
        "videos": len(videos),
        "creations": len(creations),
        "parts": sum(int(item["partCount"]) for item in replays + videos + creations),
    }
    replay_types = ordered_types(replays, ["常规回放", "长档回放"])
    video_types = ordered_types(videos, ["翻唱", "翻唱 MV", "投稿"])
    creation_types = ordered_types(creations, ["歌切", "二创", "合集"], key="category")
    return stats, replay_types, replays, video_types, videos, creation_types, creations


def render_works_block(
    stats: dict[str, int],
    replay_types: list[str],
    replays: list[dict[str, Any]],
    video_types: list[str],
    videos: list[dict[str, Any]],
    creation_types: list[str],
    creations: list[dict[str, Any]],
) -> str:
    """生成 data.js 自动区块的 JS 文本（JSON 是 JS 的子集，安全转义）。"""
    def dump(value: Any) -> str:
        return json.dumps(value, ensure_ascii=False, indent=2)

    lines = [
        "// ==================== 8. 作品数据 · 爬虫自动生成区【请勿手改】 ====================",
        "// 以下内容由 tools/bilibili-crawler/crawl.py 自动写入；要改分类 / 说明请编辑",
        "// tools/bilibili-crawler/works.json 的 overrides，然后重新运行爬虫。",
        f"// 生成时间：{now_iso()} · 数据源：B 站公开搜索 / 视频详情 / 播放地址接口",
        "",
        f"const stats = {json.dumps(stats, ensure_ascii=False)};",
        "",
        f"const replayTypes = {json.dumps(replay_types, ensure_ascii=False)};",
        "",
        f"const replays = {dump(replays)};",
        "",
        f"const videoTypes = {json.dumps(video_types, ensure_ascii=False)};",
        "",
        f"const videos = {dump(videos)};",
        "",
        f"const creationTypes = {json.dumps(creation_types, ensure_ascii=False)};",
        "",
        f"const creations = {dump(creations)};",
        "",
    ]
    return "\n".join(lines)


def update_data_file(block: str) -> None:
    text = DATA_FILE.read_text(encoding="utf-8")
    start = text.find(START_MARK)
    end = text.find(END_MARK)
    if start == -1 or end == -1 or end <= start:
        raise CrawlError(f"{DATA_FILE} 中缺少 {START_MARK} / {END_MARK} 标记")
    prefix = text[:start]
    suffix = text[end + len(END_MARK):]
    new_text = prefix + START_MARK + "\n" + block + END_MARK + suffix
    DATA_FILE.write_text(new_text, encoding="utf-8")


# ---------------------------------------------------------------------------
# 快照：在线 / 离线共用
# ---------------------------------------------------------------------------
def snapshot_account_path() -> Path:
    return ACCOUNT_FILE


def load_account_online(session: requests.Session, config: dict[str, Any], refresh: bool) -> dict[str, Any] | None:
    account = config["account"]
    cached = load_json(ACCOUNT_FILE) if ACCOUNT_FILE.exists() else None
    if cached and not refresh:
        return cached
    try:
        payload = fetch_account(session, str(account["mid"]))
    except CrawlError as exc:
        if cached:
            log(f"  ! 账号名片更新失败，继续使用旧快照：{exc}")
            return cached
        log(f"  ! 账号名片抓取失败（不影响作品爬取）：{exc}")
        return None
    write_json(ACCOUNT_FILE, payload)
    log("  · 已更新 B 站公开账号名片快照")
    return payload


def stream_is_fresh(stream: dict[str, Any] | None, now: int) -> bool:
    if not stream or not stream.get("url"):
        return False
    expire_at = int(stream.get("expireAt") or 0)
    # 预留 5 分钟余量，避免刚写进 data.js 就过期。
    return expire_at > now + 300


def fetch_views_online(
    session: requests.Session,
    bvids: list[str],
    refresh: bool,
    delay: float,
) -> list[dict[str, Any]]:
    views: list[dict[str, Any]] = []
    for index, bvid in enumerate(bvids, 1):
        path = VIEW_DIR / f"{bvid}.json"
        raw: dict[str, Any] | None = None
        if path.exists() and not refresh:
            try:
                raw = load_json(path)
            except (OSError, ValueError):
                raw = None
        if raw is None:
            try:
                payload = fetch_view(session, bvid)
            except CrawlError as exc:
                log(f"  ! [{index}/{len(bvids)}] {bvid} 详情抓取失败，跳过：{exc}")
                time.sleep(delay)
                continue
            raw = slim_view_response(payload)
            raw["_fetchedAt"] = int(time.time())
            write_json(path, raw)
        try:
            view = normalize_view(raw)
            views.append(view)
        except (TypeError, ValueError) as exc:
            log(f"  ! [{index}/{len(bvids)}] {bvid} 详情解析失败：{exc}")
        if index == 1 or index % 20 == 0 or index == len(bvids):
            log(f"  · 视频详情 {index}/{len(bvids)}")
        if raw is not None and path.exists() and (not refresh or index > 0):
            # 缓存命中不发请求；只有真正请求过才 sleep（用是否原来存在判断稍复杂，统一轻量等待）。
            pass
        time.sleep(delay)
    return views


def fetch_streams_online(
    session: requests.Session,
    views: list[dict[str, Any]],
    refresh: bool,
    delay: float,
) -> dict[str, dict[str, Any]]:
    streams: dict[str, dict[str, Any]] = {}
    now = int(time.time())
    total = len(views)
    for index, view in enumerate(views, 1):
        bvid = view["bvid"]
        cid = str(view["cid"] or (view["parts"][0]["cid"] if view["parts"] else ""))
        path = STREAM_DIR / f"{bvid}.json"
        cached: dict[str, Any] | None = None
        if path.exists() and not refresh:
            try:
                cached = load_json(path)
            except (OSError, ValueError):
                cached = None
        if stream_is_fresh(cached, now):
            streams[bvid] = cached  # type: ignore[assignment]
        elif cid:
            try:
                stream = fetch_playurl(session, bvid, cid)
                if int(stream.get("segmentCount") or 1) > 1:
                    log(f"  ! {bvid} 的 durl 有 {stream['segmentCount']} 段，暂只保存第 1 段，播放可能不完整")
                write_json(path, stream)
                streams[bvid] = stream
                time.sleep(delay)
            except CrawlError as exc:
                log(f"  ! [{index}/{total}] {bvid} 播放地址抓取失败，保留空地址：{exc}")
                if cached and cached.get("url"):
                    streams[bvid] = cached
                time.sleep(delay)
        if index == 1 or index % 20 == 0 or index == total:
            log(f"  · 播放地址 {index}/{total}（已取得 {sum(1 for v in streams.values() if v.get('url'))} 个）")
    return streams


def discover_and_save(session: requests.Session, config: dict[str, Any], search_delay: float) -> list[str]:
    found = discover(session, config["discovery"], search_delay)
    bvids = sorted(
        found,
        key=lambda bvid: (int(found[bvid].get("pubdate") or 0), bvid),
        reverse=True,
    )
    write_json(
        INDEX_FILE,
        {
            "generatedAt": now_iso(),
            "source": "bilibili-search-api",
            "count": len(bvids),
            "bvids": bvids,
        },
    )
    log(f"  · 自动发现完成：{len(bvids)} 条相关视频 → snapshots/index.json")
    return bvids


def load_offline() -> tuple[list[str], list[dict[str, Any]], dict[str, dict[str, Any]]]:
    if not INDEX_FILE.exists():
        raise CrawlError("没有 snapshots/index.json，请先联网运行一次 crawl.py。")
    index = load_json(INDEX_FILE)
    bvids = [str(b) for b in (index.get("bvids") or [])]
    views: list[dict[str, Any]] = []
    missing_views: list[str] = []
    for bvid in bvids:
        path = VIEW_DIR / f"{bvid}.json"
        if not path.exists():
            missing_views.append(bvid)
            continue
        try:
            views.append(normalize_view(load_json(path)))
        except (OSError, ValueError, TypeError) as exc:
            log(f"  ! 跳过损坏的 view 快照 {bvid}：{exc}")
    streams: dict[str, dict[str, Any]] = {}
    missing_streams: list[str] = []
    for bvid in bvids:
        path = STREAM_DIR / f"{bvid}.json"
        if path.exists():
            try:
                streams[bvid] = load_json(path)
            except (OSError, ValueError):
                missing_streams.append(bvid)
        else:
            missing_streams.append(bvid)
    if missing_views:
        log(f"  ! 有 {len(missing_views)} 条视频缺少详情快照，本次先跳过（可联网后重跑补齐）。")
    if missing_streams:
        log(f"  ! 有 {len(missing_streams)} 条视频还没有播放地址快照，站内播放会尝试运行时刷新。")
    if not views:
        raise CrawlError("snapshots/views 中没有可用详情，请先联网运行 crawl.py。")
    return bvids, views, streams


# ---------------------------------------------------------------------------
# 主流程
# ---------------------------------------------------------------------------
def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="被窝卷的小窝 · B 站自动发现爬虫")
    parser.add_argument("--offline", action="store_true", help="不联网，仅使用 snapshots/ 里的已有快照重建 data.js")
    parser.add_argument("--refresh", action="store_true", help="忽略旧快照，重新抓取全部视频详情与播放地址")
    parser.add_argument("--dry-run", action="store_true", help="只抓取与统计，不写 data.js")
    parser.add_argument("--delay", type=float, default=DEFAULT_DELAY, help="请求间隔基准秒数（默认 0.5）")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    delay = max(0.15, float(args.delay))
    try:
        config = load_config()
        if args.offline:
            log("开始离线重建（不访问网络）…")
            bvids, views, streams = load_offline()
        else:
            log("开始自动发现：搜索 B 站公开视频…")
            session = build_session()
            load_account_online(session, config, refresh=args.refresh)
            bvids = discover_and_save(session, config, search_delay=max(0.35, delay * 1.1))
            log("开始读取视频详情…")
            views = fetch_views_online(session, bvids, refresh=args.refresh, delay=max(0.3, delay * 1.2))
            log("开始获取第 1 个分 P 的匿名 MP4 播放地址…")
            streams = fetch_streams_online(session, views, refresh=args.refresh, delay=max(0.2, delay * 0.7))

        stats, replay_types, replays, video_types, videos, creation_types, creations = build_records(views, streams, config)
        block = render_works_block(stats, replay_types, replays, video_types, videos, creation_types, creations)
        # 最新一次整理后的页面数据（与 data.js 的自动区块一致），方便离线核对与文档追溯。
        # 注意：旧版 v1.1 的 works.latest.json 只有 6 条手工清单；运行本脚本会被这份完整目录替换。
        write_json(
            LATEST_FILE,
            {
                "generatedAt": now_iso(),
                "source": "bilibili-search-api+view+playurl",
                "stats": stats,
                "replays": replays,
                "videos": videos,
                "creations": creations,
            },
        )
        log(
            "整理完成：共 {total} 条（回放 {replays} / 投稿 {videos} / 歌切二创 {creations}，"
            "分 P 合计 {parts}）；有播放地址 {playable} 条。".format(
                playable=sum(1 for item in replays + videos + creations if item.get("streamUrl")), **stats
            )
        )
        if args.dry_run:
            log("--dry-run：未写入 data.js。以下是自动区块前 1200 字符：")
            print(block[:1200])
            return 0
        update_data_file(block)
        log(f"已写入 {DATA_FILE}（只替换自动区块，其余手写内容保持不动）。")
        log("下一步：重新运行 Node 测试 / 本地预览，并重新打包源代码 zip。")
        return 0
    except CrawlError as exc:
        log(f"爬取失败：{exc}")
        return 1
    except KeyboardInterrupt:
        log("已手动中断；已保存的快照会保留，下次可继续使用。")
        return 130


if __name__ == "__main__":
    sys.exit(main())
