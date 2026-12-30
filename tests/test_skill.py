"""Run with python -m unittest discover -s tests, or pass BAOYAN_SKILL to test an installed copy."""
import json
import os
from pathlib import Path
import subprocess
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]
SKILL = Path(os.getenv("BAOYAN_SKILL", ROOT / "skills" / "baoyan-advisor"))
SCRIPT = SKILL / "scripts" / "search.py"


def run(*args):
    output = subprocess.check_output([sys.executable, str(SCRIPT), *args], cwd=ROOT)
    return json.loads(output.decode("utf-8"))


class Advisor(unittest.TestCase):
    def test_audited_research(self):
        for school, name, term in (("南京大学", "张晔", "金属凝胶"),
                                   ("江南大学", "张超锋", "半导体全产业链"),
                                   ("河北工业大学", "陈翠欣", "金属层状复合材料")):
            res = run("mentors", "--school", school, "--name", name, "--official-direction")
            self.assertIn(term, res["items"][0]["dir"])
        row = run("mentors", "--name", "王海丰", "--school", "西北工业大学")["items"][0]
        self.assertIn("404", row["sourceIssue"])
        self.assertEqual(row["dirEvidence"], "原档待核")

    def test_review_status(self):
        totals = run("check")
        self.assertEqual(totals["论文归属待复核"], 12)
        self.assertEqual(totals["论文仅历史来源"], 11)
        self.assertEqual(totals["项目仅历史来源"], 9)
        rows = run("mentors", "--name", "黄云辉", "--school", "武汉理工大学", "--include-history")["items"]
        self.assertEqual(rows[0]["project"]["reviewStatus"], "仅历史来源")
        self.assertTrue(any(p.get("reviewStatus") == "仅历史来源" for p in rows[0]["papers"]))

    def test_publisher_match(self):
        items = run("mentors", "--topic", "10.1021/acsmaterialslett.0c00398")["items"]
        self.assertTrue(items[0]["papers"][0]["title"].startswith("Revealing Structure Properties"))
        erratum = run("mentors", "--topic", "10.1103/ww6w-f94m")["items"][0]["papers"][0]
        self.assertEqual(erratum["erratum"], "https://doi.org/10.1103/8fl3-19j8")
        paired = run("mentors", "--topic", "10.1016/j.biomaterials.2026.124541")["items"][0]["papers"][0]
        self.assertIn("2027", paired["citationNote"])
        self.assertEqual(paired["year"], 2026)

    def test_confirmed_winter_notices(self):
        entries = run("notices", "--type", "冬令营", "--limit", "50")["items"]
        self.assertEqual(len(entries), 7)
        self.assertFalse(any("weixin" in n["url"] for n in entries))
        ciac = next(n for n in entries if "长春应化所" in n["school"])
        self.assertEqual((ciac["deadline"], ciac["deadlineTime"]), ("2027-01-06", "24:00"))
        self.assertIn("日期前", next(n for n in entries if "沈阳自动化" in n["school"])["deadlineLabel"])

    def test_structure(self):
        for f in ("SKILL.md", "agents/openai.yaml", "assets/application-plan.md", "references/evidence.md"):
            self.assertTrue((SKILL / f).is_file(), f)
        totals = run("check")
        self.assertGreaterEqual(totals["有核对日期"], 1400)
        self.assertGreaterEqual(totals["论文去重"], 320)
        self.assertGreaterEqual(totals["学生反馈线索"], 16)

    def test_direction_sources(self):
        totals = run("check")
        self.assertGreaterEqual(totals["附论文"], 1500)
        self.assertGreaterEqual(totals["方向有官网原文"], 2300)
        row = run("mentors", "--school", "江南大学", "--name", "赵凯",
                  "--official-direction", "--topic", "熔池监测")["items"][0]
        self.assertIn("机器人动力学", row["dir"])
        self.assertEqual(row["dirEvidence"], "官网文字匹配")
        opts = ("mentors", "--school", "合肥工业大学", "--name", "王华毕")
        item = run(*opts)["items"][0]
        self.assertEqual(item["dir"], "板料成形")
        self.assertIn("2017", item["dirEvidence"])
        self.assertIn("qikan.cmes.org", item["dirUrl"])
        self.assertEqual(item["papers"][0]["doi"], "10.13801/j.cnki.fhclxb.20250108.002")
        self.assertEqual(run(*opts, "--official-direction")["total"], 0)
        entry = run("mentors", "--name", "张吉亮", "--official-direction")["items"][0]
        self.assertEqual(entry["catalogYear"], 2027)
        self.assertEqual(entry["dirEvidence"], "博士招生目录")

    def test_filters(self):
        items = run("mentors", "--school", "清华大学", "--unit", "材料", "--topic", "光学")["items"]
        self.assertTrue(items)
        self.assertTrue(all(m["school"] == "清华大学" and "材料" in m["unit"] for m in items))
        self.assertEqual(run("mentors", "--name", "未收录的姓名XYZ")["total"], 0)

    def test_papers(self):
        items = run("mentors", "--topic", "焊接", "--since", "2023")["items"]
        self.assertTrue(items)
        self.assertTrue(all(m["papers"] and min(p["year"] for p in m["papers"]) >= 2023 for m in items))

    def test_paper_topics(self):
        self.assertGreaterEqual(run("check")["附论文"], 1000)
        self.assertGreater(run("mentors", "--latest-papers")["total"], 0)
        opts = ("mentors", "--name", "马天宝", "--topic", "异质界面磨损建模")
        item = run(*opts)["items"][0]
        self.assertEqual(len(item["papers"]), 1)
        self.assertEqual(item["papers"][0]["evidence"], "教师主页列载")
        self.assertEqual(item["papers"][0]["doi"], "10.1021/acs.nanolett.4c01290")
        self.assertEqual(run(*opts, "--since", "2025")["total"], 0)

    def test_multi_year(self):
        opts = ("mentors", "--school", "清华大学", "--name", "马天宝", "--multi-year")
        item = run(*opts)["items"][0]
        self.assertEqual({p["year"] for p in item["papers"]}, {2024, 2025})
        self.assertEqual(run(*opts, "--topic", "异质界面磨损建模")["total"], 0)
        self.assertEqual(run(*opts, "--since", "2025")["total"], 0)
        sample = run("mentors", "--latest-papers", "--multi-year", "--limit", "40")
        self.assertTrue(sample["items"])
        for m in sample["items"]:
            self.assertGreaterEqual(len({p["year"] for p in m["papers"]}), 2)

    def test_project_with_cross_year_papers(self):
        item = run("mentors", "--school", "天津大学", "--name", "郝康达", "--multi-year")["items"][0]
        self.assertIn("扫描激光", item["project"]["topic"])
        self.assertEqual({p["year"] for p in item["papers"]}, {2024, 2025})
        self.assertTrue(all(p["topic"] and p.get("doi") for p in item["papers"]))

    def test_history(self):
        self.assertEqual(run("mentors", "--name", "梁嘉杰", "--school", "南开大学")["total"], 0)
        item = run("mentors", "--name", "梁嘉杰", "--include-history")["items"][0]
        self.assertEqual(item["status"], "历史")

    def test_research_and_voices(self):
        item = run("mentors", "--topic", "10.7513/j.issn.1004-7638.2024.06.001",
                   "--reviews", "all", "--since", "2024")["items"][0]
        self.assertEqual(item["name"], "王华明")
        self.assertEqual(item["school"], "北京航空航天大学")
        self.assertTrue(item["papers"])
        self.assertTrue(run("mentors", "--topic", "先进纤维材料全国重点实验室")["total"])
        self.assertTrue(run("mentors", "--topic", "0805", "--name", "卞梦颖")["total"])
        row = run("mentors", "--topic", "纳米层状钨铜", "--name", "韩铁龙", "--papers")["items"][0]
        self.assertEqual(row["project"]["fund"], "国家自然科学基金")
        self.assertLessEqual(row["project"]["start"], row["project"]["end"])
        self.assertTrue(item["voices"])

    def test_degree_level(self):
        data = run("mentors", "--level", "硕士", "--topic", "085510", "--name", "崔晶")
        self.assertEqual(data["total"], 1)
        self.assertEqual(data["items"][0]["programLevel"], "硕士")
        self.assertEqual(run("mentors", "--level", "博士", "--topic", "085510")["total"], 0)

    def test_named(self):
        items = run("mentors", "--reviews", "named", "--include-history", "--limit", "100")["items"]
        self.assertTrue(items)
        for m in items:
            self.assertTrue(m["voices"])
            for v in m["voices"]:
                self.assertTrue(v["named"])
                self.assertNotIn("student", v)
            self.assertNotIn("email", m)

    def test_winter(self):
        items = run("notices", "--type", "冬令营", "--from-date", "2027-01-03")["items"]
        self.assertEqual(items[0]["deadline"], "2027-01-03")
        self.assertTrue(all(n["type"] == "冬令营" and n["deadline"] >= "2027-01-03" for n in items))

    def test_invalid_input(self):
        for args in (["notices", "--from-date", "2026-02-30"], ["mentors", "--limit", "0"]):
            result = subprocess.run([sys.executable, str(SCRIPT), *args], capture_output=True)
            self.assertEqual(result.returncode, 2)


if __name__ == "__main__":
    unittest.main()
