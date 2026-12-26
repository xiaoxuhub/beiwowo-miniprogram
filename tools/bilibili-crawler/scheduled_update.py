#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""被窝卷的小窝 · 定时增量更新入口。

和手动 `crawl.py` 的区别
------------------------
* 只新增：先搜索，再把“旧 index 里已有 + 本次确认有详情和播放地址的新候选”合并写回。
  搜索漏页、个别关键词失败或 B 站临时风控时，不会把旧作品删掉。
* 只补新作品：已有作品直接用 snapshots/ 里的详情和播放地址快照，不重复请求几百条旧作品。
  播放地址过期由小程序的代理刷新处理。
* 没有新作品时完全不写文件（不刷新时间戳），GitHub Actions 不会产生空提交。
* 新候选必须“详情 + 播放地址”都成功才入库；失败的不留半截快照，下次定时任务自动重试。

用法：
    python scheduled_update.py
    python scheduled_update.py --delay 0.8 --log-file logs/scheduled.log

依赖：同上，Python 3.9+ 与 requests。若本机有 vendored 的 _vendor/ 目录会自动优先使用，
不需要修改系统 Python 或全局安装依赖。
"""

from __future__ import annotations

import argparse
import sys
import time
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Callable

HERE = Path(__file__).resolve().parent
_VENDOR = HERE / "_vendor"
if _VENDOR.is_dir():
    sys.path.insert(0, str(_VENDOR))

try:
    import requests  # noqa: F401  (requests 由 crawl 导入；这里只负责更早地给出依赖提示)
except ImportError:  # pragma: no cover
    raise SystemExit(
        "缺少 requests：本机定时任务请重新运行安装脚本，或执行 "
        "`pip install -r requirements.txt`。"
    )

import crawl

DEFAULT_DELAY = 0.8


@dataclass
class UpdateOutcome:
    """一次增量更新可交给日志/测试检查的结果。"""

    found: int = 0
    existing: int = 0
    candidates: int = 0
    added: list[str] = field(default_factory=list)
    skipped: dict[str, str] = field(default_factory=dict)
    stats: dict[str, int] | None = None


class _Tee:
    """把 stdout/stderr 同时写到终端和日志文件。"""

    def __init__(self, stream: Any, logfile: Any) -> None:
        self.stream = stream
        self.logfile = logfile

    def write(self, text: str) -> int:
        self.stream.write(text)
        self.stream.flush()
        self.logfile.write(text)
        self.logfile.flush()
        return len(text)

    def flush(self) -> None:
        self.stream.flush()
        self.logfile.flush()

    def isatty(self) -> bool:
        return False


def candidate_bvids(existing: list[str], found: dict[str, dict[str, Any]]) -> list[str]:
    """本次搜索新发现、且旧目录没有的 BV；按搜索发布时间从新到旧排。"""
    known = set(existing)
    fresh = [bvid for bvid in found if bvid not in known]
    return sorted(
        fresh,
        key=lambda bvid: (int(found[bvid].get("pubdate") or 0), bvid),
        reverse=True,
    )


def _read_existing_index() -> tuple[dict[str, Any], list[str]]:
    if not crawl.INDEX_FILE.exists():
        raise crawl.CrawlError("缺少 snapshots/index.json；请先手动运行一次 crawl.py。")
    try:
        index = crawl.load_json(crawl.INDEX_FILE)
    except (OSError, ValueError) as exc:
        raise crawl.CrawlError(f"snapshots/index.json 读取失败：{exc}") from exc
    if not isinstance(index, dict) or not isinstance(index.get("bvids"), list):
        raise crawl.CrawlError("snapshots/index.json 结构异常：缺少 bvids 数组。")
    # 去重但保留旧顺序：旧目录是只增不减的底册。
    existing = list(dict.fromkeys(str(item) for item in index["bvids"] if str(item).strip()))
    return index, existing


def update_from_discovery(
    session: Any,
    config: dict[str, Any],
    found: dict[str, dict[str, Any]],
    *,
    delay: float = DEFAULT_DELAY,
    fetch_view_fn: Callable[[Any, str], dict[str, Any]] | None = None,
    fetch_playurl_fn: Callable[[Any, str, str], dict[str, Any]] | None = None,
    write_json_fn: Callable[[Path, Any], None] | None = None,
    now_iso_fn: Callable[[], str] | None = None,
) -> UpdateOutcome:
    """把一次搜索结果安全合并进快照与 data.js。

    fetch_* 与 write_json 可注入替身，方便离线单元测试；生产调用用默认实现。
    此处不做搜索本身，因此网络错误只可能来自新候选的详情/播放地址请求。
    """
    fetch_view_fn = fetch_view_fn or crawl.fetch_view
    fetch_playurl_fn = fetch_playurl_fn or crawl.fetch_playurl
    write_json_fn = write_json_fn or crawl.write_json
    now_iso_fn = now_iso_fn or crawl.now_iso

    outcome = UpdateOutcome(found=len(found))
    index, existing = _read_existing_index()
    outcome.existing = len(existing)
    fresh = candidate_bvids(existing, found)
    outcome.candidates = len(fresh)
    crawl.log(
        f"搜索得到 {len(found)} 条相关视频；旧目录 {len(existing)} 条；"
        f"新候选 {len(fresh)} 条（旧作品不会被本次搜索结果删除）。"
    )
    if not fresh:
        crawl.log("没有新候选，本次不写任何文件。")
        return outcome

    # 先确认 data.js 的两个标记完好，再花网络请求去抓新候选。
    data_text = crawl.DATA_FILE.read_text(encoding="utf-8")
    if data_text.find(crawl.START_MARK) == -1 or data_text.find(crawl.END_MARK) == -1:
        raise crawl.CrawlError(f"{crawl.DATA_FILE} 中缺少 {crawl.START_MARK} / {crawl.END_MARK} 标记")

    added: list[str] = []
    for position, bvid in enumerate(fresh, 1):
        try:
            payload = fetch_view_fn(session, bvid)
            raw = crawl.slim_view_response(payload)
            raw["_fetchedAt"] = int(time.time())
            view = crawl.normalize_view(raw)
            cid = str(view.get("cid") or "")
            if not cid:
                raise crawl.CrawlError("详情里没有可用 cid")
            stream = fetch_playurl_fn(session, bvid, cid)
            if not stream.get("url"):
                raise crawl.CrawlError("播放地址为空")
        except crawl.CrawlError as exc:
            outcome.skipped[bvid] = str(exc)
            crawl.log(f"  ! [{position}/{len(fresh)}] 新候选 {bvid} 暂不入库，下次重试：{exc}")
            time.sleep(delay)
            continue

        # 两个请求都成功才落盘，避免留下一半的快照。
        write_json_fn(crawl.VIEW_DIR / f"{bvid}.json", raw)
        write_json_fn(crawl.STREAM_DIR / f"{bvid}.json", stream)
        added.append(bvid)
        crawl.log(
            f"  + [{position}/{len(fresh)}] {bvid} 已入库："
            f"{view.get('title', '')[:34]}（{stream.get('qualityLabel') or stream.get('quality')}）"
        )
        time.sleep(delay)

    outcome.added = added
    if not added:
        crawl.log("本次没有新作品成功入库；index.json 与 data.js 保持原样。")
        return outcome

    new_index = dict(index)
    new_index.update(
        {
            "generatedAt": now_iso_fn(),
            "source": "bilibili-search-api",
            "count": len(existing) + len(added),
            "bvids": existing + added,
        }
    )
    write_json_fn(crawl.INDEX_FILE, new_index)
    crawl.log(f"index.json 已更新：{len(existing)} → {len(existing) + len(added)} 条（只增不减）。")

    # 用全部快照重新组装 data.js；旧作品的过期直链会保留，播放页会走代理刷新。
    _bvids, views, streams = crawl.load_offline()
    stats, replay_types, replays, video_types, videos, creation_types, creations = crawl.build_records(
        views, streams, config
    )
    block = crawl.render_works_block(
        stats, replay_types, replays, video_types, videos, creation_types, creations
    )
    write_json_fn(
        crawl.LATEST_FILE,
        {
            "generatedAt": now_iso_fn(),
            "source": "bilibili-search-api+view+playurl",
            "stats": stats,
            "replays": replays,
            "videos": videos,
            "creations": creations,
        },
    )
    crawl.update_data_file(block)
    outcome.stats = stats
    crawl.log(
        "已重新生成 data.js：共 {total} 条（回放 {replays} / 投稿 {videos} / 歌切二创 {creations}）。".format(
            **stats
        )
    )
    return outcome


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="被窝卷的小窝 · 定时增量更新（不删旧作品）")
    parser.add_argument("--delay", type=float, default=DEFAULT_DELAY, help="请求间隔基准秒数（默认 0.8）")
    parser.add_argument(
        "--log-file",
        default="",
        help="把本次输出同时追加到日志文件（相对路径按本脚本目录解析）",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    delay = max(0.4, float(args.delay))  # 自动任务比手动跑更保守，不鼓励打满 B 站。
    logfile = None
    exit_code = 1
    old_stdout, old_stderr = sys.stdout, sys.stderr
    try:
        if args.log_file:
            log_path = Path(args.log_file)
            if not log_path.is_absolute():
                log_path = HERE / log_path
            log_path.parent.mkdir(parents=True, exist_ok=True)
            logfile = log_path.open("a", encoding="utf-8")
            logfile.write(f"\n===== {crawl.now_iso()} 定时增量更新开始 =====\n")
            logfile.flush()
            sys.stdout = _Tee(old_stdout, logfile)  # type: ignore[assignment]
            sys.stderr = _Tee(old_stderr, logfile)  # type: ignore[assignment]

        crawl.log(f"[{crawl.now_iso()}] 定时增量更新开始（delay={delay:g}s）。")
        config = crawl.load_config()
        session = crawl.build_session()
        crawl.log("步骤 1/2：搜索 B 站公开视频（只增不删）…")
        found = crawl.discover(
            session,
            config["discovery"],
            search_delay=max(0.4, delay * 1.1),
        )
        crawl.log("步骤 2/2：补齐新候选的详情与首 P 播放地址…")
        outcome = update_from_discovery(session, config, found, delay=delay)
        if outcome.skipped:
            crawl.log(f"有 {len(outcome.skipped)} 条新候选本次未成功，下次定时任务会自动重试。")
        if outcome.added:
            crawl.log(f"定时更新完成：新增 {len(outcome.added)} 条。")
        else:
            crawl.log("定时更新完成：没有新增，旧数据保持不变。")
        exit_code = 0
        return 0
    except crawl.CrawlError as exc:
        crawl.log(f"定时更新失败，旧数据保持不变：{exc}")
        exit_code = 1
        return 1
    except KeyboardInterrupt:
        crawl.log("定时更新被中断，已落盘的快照会保留，下次可继续使用。")
        exit_code = 130
        return 130
    finally:
        sys.stdout, sys.stderr = old_stdout, old_stderr
        if logfile is not None:
            logfile.write(f"===== {crawl.now_iso()} 结束，exit={exit_code} =====\n")
            logfile.flush()
            logfile.close()


if __name__ == "__main__":
    sys.exit(main())
