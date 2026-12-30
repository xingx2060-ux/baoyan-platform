# 保研直通车 · Baoyan Advisor

为准备推免的本科生提供院校查询、导师检索、冬夏令营和预推免通知、材料准备与申请进度管理。收录方向以材料科学、成形、焊接和增材制造为主。

本仓库包含可独立安装的 [Codex Skill](skills/baoyan-advisor/SKILL.md) 和可本地运行的静态网站。二者使用同一批公开资料，均可离线检索。查询当届招生状态和引用学生评价时需要联网复核原文。

## 安装 Skill

在 Codex 中发送以下请求。

```text
请用 $skill-installer 从 https://github.com/xingx2060-ux/baoyan-platform/tree/main/skills/baoyan-advisor 安装 baoyan-advisor
```

也可以手动将 [baoyan-advisor](skills/baoyan-advisor) 整个目录复制到个人的 `~/.codex/skills/` 下。安装后重新启动 Codex，确保 `skills/baoyan-advisor/SKILL.md` 可读。离线检索需要 Python 3.9 或更新版本，无第三方 Python 依赖。

可以这样提问。

> 用 $baoyan-advisor 帮我找焊接方向的导师，列出 2023 年以来的论文及原始来源。单独列出能查到学生访谈的导师。
>
> 用 $baoyan-advisor 比较冬季科研训练营的报名条件，标明核对日期和官方截止时间，帮我做申请计划。

在仓库根目录也可以直接运行以下命令。

```sh
python skills/baoyan-advisor/scripts/search.py check
python skills/baoyan-advisor/scripts/search.py mentors --school 清华大学 --unit 材料 --topic 光学
python skills/baoyan-advisor/scripts/search.py mentors --official-direction --papers --since 2024 --topic 增材制造
python skills/baoyan-advisor/scripts/search.py mentors --latest-papers --multi-year --school 天津大学
python skills/baoyan-advisor/scripts/search.py mentors --reviews named --include-history
python skills/baoyan-advisor/scripts/search.py notices --type 冬令营
```

更多用法见 [检索说明](skills/baoyan-advisor/SKILL.md)、[证据核对规则](skills/baoyan-advisor/references/evidence.md) 和 [申请对比表](skills/baoyan-advisor/assets/application-plan.md)。

## 数据范围与局限

导师库于 2026 年 12 月 29 日更新。各条目的核对日期不同。[查看分校覆盖清单](导师覆盖清单.md)。

| 资料 | 当前收录 | 使用范围 |
| --- | --- | --- |
| 院校及研究单位 | 102 家 | 部分院系，专业覆盖不均 |
| 导师及院系师资 | 3,188 条 | 默认检索 3,036 条有核对日期的资料。另含 147 条历史记录和 5 条索引 |
| 科研项目 | 197 位 | 按个人主页记录项目主题和起止年 |
| 专业代码 | 硕导名录 115 位，博导名录 76 位 | 北京工业大学，可按名录层次与代码检索，推免资格和名额需另查当届通知 |
| 研究方向 | 2,334 份官网文字匹配或博士目录方向，525 份整理归纳，1 份早期作者简介，328 份待复核 | 来源按人标注，需另查当前招生范围 |
| 论文 | 1,533 位导师，按题名去重 2,043 篇 | 每篇均有中文主题与原始出处，收录范围有限 |
| 学生评价 | 11 位导师，16 条公开反馈，其中 14 条署名 | 个人经历和校方报道有样本偏差。Skill 仅提供出处索引，引用前需打开原文 |
| 通知 | Skill 收录 6 条有核对标记的推免相关通知和 7 条冬季活动通知 | 含已截止项目。网站另有待核实线索，不用于预测截止时间 |

本轮抽取每份档案对应的来源检查研究方向，并按题录逐条核对。119 份原页本次无法确认，已标明原因，包含在 328 份待复核方向中。核对日期保留上次查阅记录。院校横向比较按实际收录人数统计，未核实的名额和成绩门槛不作为推荐依据。

导师主页无法证明当年招生名额。学校、学院及[研招网推免服务系统](https://yz.chsi.com.cn/tm/)发布的当届通知具有优先参考价值。请向具体招生单位核实资格、材料、时间与提交渠道。网站经验区的示例仅供练习参考。

## 运行网站

使用 Python 启动本地预览后，在浏览器访问 [本机首页](http://127.0.0.1:8080/)。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

- 首页提供全局搜索、通知速览、院校入口和 GPA 计算。院校库和导师库支持筛选和比较。
- 在导师库选择“方向有官网原文”可对照教师资料或招生目录，选择“方向待复核”可查看原档、历史及索引线索。原文链接位于每张导师卡片的方向旁。
- 导师库的“本次补充论文”可查看最近一批核对的档案。“跨年论文（近三年）”筛选近三年内至少两个年份有匹配论文的导师。可以和“附科研项目”、院校、院系一起使用。论文可按中文主题或 DOI 搜索。
- 招生信息和冬令营页面可查项目来源和截止日期。攻略、经验、面试文书和自测用于准备申请。
- 在「我的保研」管理档案、志愿和进度。浏览器本地存储以站点地址区分，换设备或清空数据前请先导出备份。不要将个人备份提交到仓库。

## 构建与测试

使用 Node.js 18 或更新版本。静态构建不需要 npm 依赖。每次指定一个尚不存在的输出目录。

```sh
node build.cjs ../baoyan-public
python -B -m unittest discover -s tests -v
```

只部署生成目录。正式发布时可给构建命令追加以斜线结尾的完整站点根网址，以生成规范链接和站点地图。构建不会自动部署。可选的浏览器测试需要本机 Chrome 和 Playwright。

```sh
npm install --no-save --package-lock=false playwright
node smoke.cjs ../baoyan-public
```

## 维护数据

1. 先读 [证据核对规则](skills/baoyan-advisor/references/evidence.md)。更新 `js/data.js`、`js/faculty.js`、`js/research.js` 或 `js/voices.js` 时记录出处、核对日期和适用范围。没有证据的评价保持空缺。
2. 运行 `node scripts/export-skill.cjs`，用白名单字段更新 Skill 的两个 JSONL 索引。不要手改生成结果。
3. 重新执行索引校验、单元测试、静态构建和浏览器测试。结构检查不验证外部链接是否仍可访问。
4. 提交前检查变更，排除私人配置、令牌、浏览器导出和未脱敏材料。有误的资料可在仓库 Issues 中附上官方更正链接，请勿上传个人证件或申请材料。
