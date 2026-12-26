# -*- coding: utf-8 -*-
"""定时增量更新脚本的离线单元测试（不访问网络、不碰真实快照/数据）。"""

from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path
from typing import Any

import crawl
import scheduled_update as scheduled


def full_view_payload(
    bvid: str,
    *,
    title: str,
    author: str,
    pubdate: int,
    cid: str,
    duration: int = 600,
) -> dict[str, Any]:
    return {
        "data": {
            "bvid": bvid,
            "aid": 1,
            "title": title,
            "pic": "https://i0.hdslb.com/bfs/archive/test.jpg",
            "desc": "布团卷相关公开作品 · 定时更新测试用",
            "pubdate": pubdate,
            "ctime": pubdate,
            "duration": duration,
            "cid": cid,
            "videos": 1,
            "tname": "翻唱",
            "copyright": 1,
            "owner": {"mid": 42, "name": author, "face": ""},
            "stat": {"view": 1},
            "pages": [{"page": 1, "cid": cid, "part": "P1", "duration": duration}],
        }
    }


def stream_for(bvid: str, cid: str) -> dict[str, Any]:
    return {
        "bvid": bvid,
        "cid": cid,
        "quality": 64,
        "qualityLabel": "720P",
        "url": f"https://cdn.example.invalid/{bvid}.mp4",
        "size": 123,
        "length": 600,
        "segmentCount": 1,
        "expireAt": 4102444800,
    }


class ScheduledUpdateTests(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = Path(tempfile.mkdtemp(prefix="beiwowo-scheduled-test-"))
        self.snapshot = self.tmp / "snapshots"
        self.views_dir = self.snapshot / "views"
        self.streams_dir = self.snapshot / "streams"
        self.views_dir.mkdir(parents=True)
        self.streams_dir.mkdir(parents=True)
        self.index_path = self.snapshot / "index.json"
        self.data_path = self.tmp / "data.js"
        self.latest_path = self.snapshot / "works.latest.json"
        self.saved = {
            name: getattr(crawl, name)
            for name in ("DATA_FILE", "INDEX_FILE", "VIEW_DIR", "STREAM_DIR", "LATEST_FILE")
        }
        crawl.DATA_FILE = self.data_path
        crawl.INDEX_FILE = self.index_path
        crawl.VIEW_DIR = self.views_dir
        crawl.STREAM_DIR = self.streams_dir
        crawl.LATEST_FILE = self.latest_path

        self.assertEqual(self.saved["DATA_FILE"], crawl.PROJECT_ROOT / "data.js")
        self.data_path.write_text(
            "// 保留的前缀\n// <works:auto:start>\n旧自动区块\n// <works:auto:end>\n// 保留的后缀\n",
            encoding="utf-8",
        )
        self.old_views = {
            "BV1old00001": ("旧回放一：直播回放", "直播留档员", 100, "90000000001"),
            "BV1old00002": ("旧回放二：直播回放", "直播留档员", 90, "90000000002"),
        }
        for bvid, (title, author, pubdate, cid) in self.old_views.items():
            self._write_initial_view(bvid, title, author, pubdate, cid)
            crawl.write_json(self.streams_dir / f"{bvid}.json", stream_for(bvid, cid))
        crawl.write_json(
            self.index_path,
            {
                "generatedAt": "2026-12-24T16:33:12+0800",
                "source": "bilibili-search-api",
                "count": len(self.old_views),
                "bvids": list(self.old_views),
            },
        )

    def tearDown(self) -> None:
        for name, value in self.saved.items():
            setattr(crawl, name, value)

    def _write_initial_view(self, bvid: str, title: str, author: str, pubdate: int, cid: str) -> None:
        payload = full_view_payload(bvid, title=title, author=author, pubdate=pubdate, cid=cid)
        raw = crawl.slim_view_response(payload, fetched_at=1700000000)
        crawl.write_json(self.views_dir / f"{bvid}.json", raw)

    def _run(self, found: dict[str, dict[str, Any]], **kwargs: Any) -> scheduled.UpdateOutcome:
        calls: dict[str, Any] = {"view": [], "stream": []}
        self.calls = calls
        view_payloads = kwargs.pop("view_payloads", {})
        bad_view = kwargs.pop("bad_view", set())
        bad_stream = kwargs.pop("bad_stream", set())

        def fetch_view(session: Any, bvid: str) -> dict[str, Any]:
            calls["view"].append(bvid)
            if bvid in bad_view:
                raise crawl.CrawlError("模拟详情抓取失败")
            return view_payloads[bvid]

        def fetch_playurl(session: Any, bvid: str, cid: str) -> dict[str, Any]:
            calls["stream"].append((bvid, cid))
            if bvid in bad_stream:
                raise crawl.CrawlError("模拟播放地址 412")
            return stream_for(bvid, cid)

        return scheduled.update_from_discovery(
            object(),
            {"overrides": {}},
            found,
            delay=0,
            fetch_view_fn=fetch_view,
            fetch_playurl_fn=fetch_playurl,
            now_iso_fn=lambda: "2026-12-26T20:00:00+0800",
            **kwargs,
        )

    def _found_new(self, bvid: str, pubdate: int, *, title: str | None = None, cid: str | None = None) -> dict[str, Any]:
        view_id = cid or f"91{bvid[-8:].ljust(8, '0')}"
        if not view_id.isdigit():
            view_id = str(91000000000 + pubdate)
        payload = full_view_payload(
            bvid,
            title=title or f"【お布団巻き】直播回放 {bvid}",
            author="直播留档员",
            pubdate=pubdate,
            cid=view_id,
        )
        return {"payload": payload, "cid": view_id, "pubdate": pubdate}

    def test_candidate_bvids_keeps_only_new_sorted_by_pubdate_desc(self) -> None:
        found = {
            "BV1old00001": {"pubdate": 999},
            "BV1new00001": {"pubdate": 100},
            "BV1new00002": {"pubdate": 300},
            "BV1new00003": {"pubdate": 200},
        }
        self.assertEqual(
            scheduled.candidate_bvids(["BV1old00001", "BV1old00002"], found),
            ["BV1new00002", "BV1new00003", "BV1new00001"],
        )

    def test_adds_only_new_works_and_keeps_old_index_and_snapshots(self) -> None:
        old_bytes_before = {
            p.relative_to(self.snapshot): p.read_bytes()
            for p in list(self.views_dir.glob("*.json")) + list(self.streams_dir.glob("*.json"))
        }
        one = self._found_new("BV1new00001", 100)
        two = self._found_new("BV1new00002", 300)
        found = {
            "BV1new00001": {"pubdate": 100},
            "BV1old00001": {"pubdate": 50},  # 旧目录中的 BV1old00002 没被搜到，也必须保留
            "BV1new00002": {"pubdate": 300},
        }
        outcome = self._run(
            found,
            view_payloads={"BV1new00001": one["payload"], "BV1new00002": two["payload"]},
        )

        self.assertEqual(outcome.added, ["BV1new00002", "BV1new00001"])
        self.assertEqual(outcome.candidates, 2)
        self.assertEqual(outcome.existing, 2)
        self.assertEqual(outcome.stats, {"total": 4, "replays": 4, "videos": 0, "creations": 0, "parts": 4})
        index = json.loads(self.index_path.read_text(encoding="utf-8"))
        self.assertEqual(index["bvids"], ["BV1old00001", "BV1old00002", "BV1new00002", "BV1new00001"])
        self.assertEqual(index["count"], 4)
        self.assertEqual(index["generatedAt"], "2026-12-26T20:00:00+0800")
        for rel, old_bytes in old_bytes_before.items():
            self.assertEqual((self.snapshot / rel).read_bytes(), old_bytes)
        for bvid in ("BV1new00001", "BV1new00002"):
            self.assertTrue((self.views_dir / f"{bvid}.json").exists())
            self.assertTrue((self.streams_dir / f"{bvid}.json").exists())
        data = self.data_path.read_text(encoding="utf-8")
        self.assertIn("BV1new00002", data)
        self.assertIn("旧回放一", data)
        self.assertIn("旧回放二", data)
        self.assertIn('"total": 4', data)
        self.assertIn("// 保留的前缀", data)
        self.assertIn("// 保留的后缀", data)
        self.assertEqual(self.calls["view"], ["BV1new00002", "BV1new00001"])
        self.assertEqual([bvid for bvid, _cid in self.calls["stream"]], ["BV1new00002", "BV1new00001"])
        latest = json.loads(self.latest_path.read_text(encoding="utf-8"))
        self.assertEqual(latest["stats"]["total"], 4)
        self.assertEqual(len(latest["replays"]), 4)
        self.assertEqual(latest["generatedAt"], "2026-12-26T20:00:00+0800")

    def test_failed_new_candidates_leave_no_orphan_snapshot_and_are_not_added(self) -> None:
        good = self._found_new("BV1new00009", 200)
        bad_view = self._found_new("BV1new00008", 150)
        bad_stream = self._found_new("BV1new00007", 120)
        found = {bvid: {"pubdate": item["pubdate"]} for bvid, item in {
            "BV1new00009": good, "BV1new00008": bad_view, "BV1new00007": bad_stream
        }.items()}
        payloads = {
            "BV1new00009": good["payload"],
            "BV1new00008": bad_view["payload"],
            "BV1new00007": bad_stream["payload"],
        }
        outcome = self._run(
            found,
            view_payloads=payloads,
            bad_view={"BV1new00008"},
            bad_stream={"BV1new00007"},
        )
        self.assertEqual(outcome.added, ["BV1new00009"])
        self.assertEqual(set(outcome.skipped), {"BV1new00008", "BV1new00007"})
        self.assertIn("详情抓取失败", outcome.skipped["BV1new00008"])
        self.assertIn("412", outcome.skipped["BV1new00007"])
        index = json.loads(self.index_path.read_text(encoding="utf-8"))
        self.assertEqual(index["bvids"], ["BV1old00001", "BV1old00002", "BV1new00009"])
        self.assertEqual(index["count"], 3)
        self.assertFalse((self.views_dir / "BV1new00008.json").exists(), "详情失败不能留下 view 快照")
        self.assertFalse((self.streams_dir / "BV1new00008.json").exists())
        self.assertFalse((self.views_dir / "BV1new00007.json").exists(), "地址失败不能留下半截快照")
        self.assertFalse((self.streams_dir / "BV1new00007.json").exists())
        self.assertNotIn("BV1new00007", self.data_path.read_text(encoding="utf-8"))
        self.assertNotIn("BV1new00008", self.data_path.read_text(encoding="utf-8"))
        self.assertIn("BV1new00009", self.data_path.read_text(encoding="utf-8"))
        self.assertEqual(outcome.stats["total"], 3)

    def _snapshot_before(self) -> dict[str, Any]:
        return {
            "data": self.data_path.read_bytes(),
            "index": self.index_path.read_bytes(),
            "views": sorted(p.name for p in self.views_dir.glob("*.json")),
            "streams": sorted(p.name for p in self.streams_dir.glob("*.json")),
        }

    def _assert_unchanged(self, before: dict[str, Any]) -> None:
        self.assertEqual(self.data_path.read_bytes(), before["data"])
        self.assertEqual(self.index_path.read_bytes(), before["index"])
        self.assertEqual(sorted(p.name for p in self.views_dir.glob("*.json")), before["views"])
        self.assertEqual(sorted(p.name for p in self.streams_dir.glob("*.json")), before["streams"])
        self.assertFalse(self.latest_path.exists())

    def test_only_old_results_does_not_request_views_or_touch_any_file(self) -> None:
        before = self._snapshot_before()
        outcome = self._run({"BV1old00001": {"pubdate": 999}})
        self.assertEqual(outcome.added, [])
        self.assertEqual(self.calls["view"], [])
        self.assertEqual(self.calls["stream"], [])
        self._assert_unchanged(before)

    def test_all_failed_candidates_does_not_touch_any_file(self) -> None:
        before = self._snapshot_before()
        candidate = self._found_new("BV1new00006", 500)
        outcome = self._run(
            {"BV1new00006": {"pubdate": 500}},
            view_payloads={"BV1new00006": candidate["payload"]},
            bad_stream={"BV1new00006"},
        )
        self.assertEqual(outcome.added, [])
        self.assertEqual(set(outcome.skipped), {"BV1new00006"})
        self.assertEqual(self.calls["view"], ["BV1new00006"])
        self.assertEqual(self.calls["stream"], [("BV1new00006", candidate["cid"])])
        self._assert_unchanged(before)


if __name__ == "__main__":
    unittest.main()
