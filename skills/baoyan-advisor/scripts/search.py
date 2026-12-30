"""保研公开资料索引。仅访问 Skill 随附的 JSONL，不联网。"""
import argparse
import json
import sys
from datetime import date, time
from pathlib import Path
from urllib.parse import urlsplit

ASSETS = Path(__file__).resolve().parents[1] / "assets"


def load(name):
    with (ASSETS / (name + ".jsonl")).open(encoding="utf-8") as src:
        return [json.loads(line) for line in src if line.strip()]


def require(value, label):
    if not value:
        raise ValueError("索引异常 " + label)


def official(link):
    url = urlsplit(link)
    return (url.scheme in ("http", "https") and not url.username and not url.password
            and (url.hostname or "").endswith((".edu.cn", ".cas.cn", ".ac.cn", ".chsi.com.cn")))


DIRECT = {"官网文字匹配", "博士招生目录"}
PENDING = {"原档待核", "历史资料", "索引待核"}
DIRECTION_TYPES = DIRECT | PENDING | {"个人页归纳", "资料整理", "2017 年作者简介"}


def check(mentors, notices):
    require(mentors and notices, "空索引")
    seen, papers, voices = set(), set(), []
    for m in mentors:
        label = m["school"] + " " + m["name"]
        require(label not in seen and official(m["url"]), label)
        seen.add(label)
        require(m.get("dir", "").strip() not in ("", "暂无更多信息", "待补充", "未知")
                and m.get("dirEvidence") in DIRECTION_TYPES, label)
        require((m["dirEvidence"] == "博士招生目录") == bool(m.get("catalogYear")), label)
        require((m["dirEvidence"] == "2017 年作者简介") == bool(m.get("dirUrl")), label)
        if m.get("sourceIssue"):
            require(m["dirEvidence"] in PENDING, label)
        if m.get("dirUrl"):
            url = urlsplit(m["dirUrl"])
            require(url.scheme == "https" and url.netloc == "qikan.cmes.org"
                    and url.path.startswith("/sxgcxb/CN/10."), label)
        if m.get("sourceUrl"):
            require(official(m["sourceUrl"]), label)
        require(m["status"] in ("已核对", "历史", "索引") and
                (m["status"] == "已核对") == bool(m.get("checkedAt")), label)
        if m.get("checkedAt"):
            date.fromisoformat(m["checkedAt"])
        if "project" in m:
            project = m["project"]
            require(project.get("reviewStatus") in (None, "仅历史来源"), label)
            date.fromisoformat(project["checkedAt"])
            require(project["topic"] and project["fund"] and project["start"] <= project["end"], label)
        if "programs" in m:
            require(m.get("programLevel") in ("硕士", "博士") and m.get("sourceUrl") and m["programs"] and all(m["programs"]), label)
        titles, dois = set(), set()
        for p in m.get("papers", []):
            year = date.fromisoformat(m["researchAt"]).year
            require(p["title"] and p["journal"] and 1900 < p["year"] <= year, label)
            require(p["url"] == ("https://doi.org/" + p["doi"] if p.get("doi") else m["url"]), label)
            require(p.get("topic", "").strip(), label)
            status = p.get("reviewStatus")
            require(status in (None, "仅历史来源", "归属待复核"), label)
            if status:
                require(p.get("citationNote", "").startswith(status), label)
            if p.get("erratum"):
                require(p.get("doi") and p.get("citationNote") and p["erratum"].startswith("https://doi.org/10."), label)
            if "evidence" in p:
                require(p["evidence"] == "教师主页列载" or
                        (p["evidence"] == "期刊署名与院系一致" and p.get("doi")) or
                        (p["evidence"] == "作者全名、单位与公开邮箱一致" and p.get("doi")), label)
            title = "".join(p["title"].lower().split())
            require(title and title not in titles, label)
            titles.add(title)
            if p.get("doi"):
                doi = p["doi"].lower()
                require(doi.startswith("10.") and "/" in doi and doi not in dois, label)
                dois.add(doi)
            papers.add(title)
        for v in m.get("voices", []):
            checked = date.fromisoformat(m["voicesCheckedAt"])
            require(official(v["url"]) and v["source"] and v["role"] and v["topic"]
                    and isinstance(v["named"], bool), label)
            require(not v["date"] or date.fromisoformat(v["date"]) <= checked, label)
            voices.append(v)
    for n in notices:
        require(official(n["url"]) and n["title"] and n["school"] and n["type"], n["title"])
        date.fromisoformat(n["deadline"])
        date.fromisoformat(n["checkedAt"])
        if n.get("deadlineTime") and n["deadlineTime"] != "24:00":
            time.fromisoformat(n["deadlineTime"])
    return {"院校及单位": len({m["school"] for m in mentors}), "导师": len(mentors),
            "方向有官网原文": sum(m["dirEvidence"] in DIRECT for m in mentors),
            "原页本次未确认": sum(bool(m.get("sourceIssue")) for m in mentors),
            "方向待复核": sum(m["dirEvidence"] in PENDING for m in mentors),
            "有核对日期": sum(bool(m.get("checkedAt")) for m in mentors),
            "附论文": sum(bool(m.get("papers")) for m in mentors),
            "附科研项目": sum(bool(m.get("project")) for m in mentors),
            "附硕士专业代码": sum(m.get("programLevel") == "硕士" for m in mentors),
            "附博士专业代码": sum(m.get("programLevel") == "博士" for m in mentors),
            "论文归属待复核": sum(p.get("reviewStatus") == "归属待复核" for m in mentors for p in m.get("papers", [])),
            "论文仅历史来源": sum(p.get("reviewStatus") == "仅历史来源" for m in mentors for p in m.get("papers", [])),
            "项目仅历史来源": sum(bool(m.get("project", {}).get("reviewStatus")) for m in mentors),
            "论文去重": len(papers), "学生反馈线索": len(voices),
            "署名": sum(v["named"] for v in voices), "通知": len(notices)}


def matches(query, *fields):
    return not query or query.casefold() in " ".join(filter(None, fields)).casefold()


def find_mentors(args):
    mentors = load("mentors")
    latest = max((m.get("researchAt", "") for m in mentors), default="")
    first_year = int(latest[:4]) - 2 if latest else None
    for m in mentors:
        if args.official_direction and m["dirEvidence"] not in DIRECT:
            continue
        if args.latest_papers and m.get("researchAt") != latest:
            continue
        if not args.include_history and m["status"] != "已核对":
            continue
        if not (matches(args.school, m["school"]) and matches(args.unit, m.get("unit"))
                and matches(args.name, m["name"])):
            continue
        papers = [p for p in m.get("papers", [])
                  if (not args.since or p["year"] >= args.since)
                  and (not args.multi_year or (first_year and first_year <= p["year"] <= first_year + 2))]
        if (args.papers or args.since) and not papers:
            continue
        if args.level and m.get("programLevel") != args.level:
            continue
        project = m.get("project", {})
        if not matches(args.topic, m.get("dir"), m.get("team"), *m.get("programs", []),
                       project.get("topic"), project.get("fund")):
            matched = [p for p in papers if matches(args.topic, p["title"], p["topic"], p.get("doi"), p["journal"])]
            if matched:
                papers = matched
            elif args.since or args.multi_year or not matches(args.topic, m.get("recent")):
                continue
        if args.multi_year and len({p["year"] for p in papers}) < 2:
            continue
        voices = [v for v in m.get("voices", []) if args.reviews != "named" or v["named"]]
        if args.reviews and not voices:
            continue
        item = dict(m, papers=papers, voices=voices)
        if papers and len(papers) < len(m["papers"]):
            item["recent"] = "、".join(p["topic"] for p in papers)
        yield item


def find_notices(args):
    for n in load("notices"):
        if args.type and n["type"] != args.type:
            continue
        if args.from_date and date.fromisoformat(n["deadline"]) < args.from_date:
            continue
        if matches(args.school, n["school"], n.get("college"), n["title"]):
            yield n


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    cli = argparse.ArgumentParser(description=__doc__)
    commands = cli.add_subparsers(dest="command", required=True)
    commands.add_parser("check", help="校验数据结构和来源域名，统计收录量")
    m = commands.add_parser("mentors", help="按导师或研究主题检索")
    m.add_argument("--unit", help="学院或研究所")
    m.add_argument("--level", choices=("硕士", "博士"), help="仅查明确列出该层次专业代码的导师名录")
    m.add_argument("--name", help="导师姓名")
    m.add_argument("--topic", help="方向、团队、科研项目、专业代码、论文题目、期刊或 DOI")
    m.add_argument("--multi-year", action="store_true", help="最近三年中至少两个年份有匹配题录，按索引核对年份计算")
    m.add_argument("--official-direction", action="store_true", help="仅保留官网文字匹配或博士招生目录所列方向")
    m.add_argument("--latest-papers", action="store_true", help="只看最近一批补充论文的导师")
    m.add_argument("--papers", action="store_true", help="只看附有题录的导师")
    m.add_argument("--since", type=int, help="只保留该年及之后的论文及对应导师")
    m.add_argument("--reviews", choices=("all", "named"), help="筛选有学生反馈或其中署名的条目")
    m.add_argument("--include-history", action="store_true", help="同时检索历史和索引记录")
    n = commands.add_parser("notices", help="按截止日检索官方通知快照")
    n.add_argument("--type", choices=("冬令营", "夏令营", "预推免", "九推"))
    n.add_argument("--from-date", type=date.fromisoformat, help="最早截止日期 YYYY-MM-DD，含当天")
    for sub in (m, n):
        sub.add_argument("--school", help="院校或单位名称")
        sub.add_argument("--limit", type=int, default=5)
        sub.add_argument("--offset", type=int, default=0)
    args = cli.parse_args()
    if args.command == "check":
        result = check(load("mentors"), load("notices"))
    else:
        if not 1 <= args.limit <= 100 or args.offset < 0:
            cli.error("limit 须在 1 至 100 之间，offset 不得为负")
        rows = list(find_mentors(args) if args.command == "mentors" else find_notices(args))
        result = {"提示": "离线快照，须查原文确认现状。未收录不表示不存在。",
                  "total": len(rows), "items": rows[args.offset:args.offset + args.limit]}
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
