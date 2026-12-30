// 仅输出可公开查阅的索引字段。没有邮箱、个人档案、邮件、报名表或学生姓名。
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const input = path.resolve(process.argv[2] || root);
global.window = {};
for (const id of ['data','faculty','research','voices']) require(path.join(input,'js',id+'.js'));
const data = window.SITE_DATA;
const pick = (item,keys) => Object.fromEntries(keys.split(' ').map(k=>[k,item[k]]));
const mentors = [];
for (const {name:school} of data.schools) {
  for (const m of data.schoolExtra[school].mentors || []) {
    const record = {school,...pick(m,'unit name title dir dirEvidence sourceIssue dirUrl url sourceUrl checkedAt catalogYear recent researchAt voicesCheckedAt team programs programLevel project'),
      status:m.checkedAt?'已核对':m.snapshot?'索引':'历史'};
    if (m.papers) record.papers = m.papers.map(p=>pick(p,'title journal year doi url topic evidence reviewStatus citationNote erratum'));
    if (m.voices) record.voices = m.voices.map(v=>({
      ...pick(v,'role topic source date url'), named:Boolean(v.student)
    }));
    mentors.push(record);
  }
}
const notices = data.notices.filter(n=>n.verified).map(n=>({
  ...pick(n,'school college title type deadline deadlineTime deadlineLabel url'),
  checkedAt:data.cycle.updatedAt
}));
for (const c of data.policy.camps) {
  if (c.sourcePending || c.kind==='other' || !c.due || !/^https:\/\/[^/]+\.(edu|cas|ac)\.cn\//.test(c.url)) continue;
  if (!/冬季|冬令营/.test(c.name)) throw Error('请确认新增活动的分类 '+c.name);
  notices.push({school:c.unit,title:c.name,type:'冬令营',deadline:c.due,deadlineLabel:c.deadlineLabel,
    deadlineTime:c.deadline.match(/\b\d\d:\d\d\b/)?.[0],url:c.url,checkedAt:data.policy.campCheckedAt});
}
notices.sort((a,b)=>a.deadline.localeCompare(b.deadline));
for (const [name,items] of Object.entries({mentors,notices})) {
  const filename = path.join(root,'skills','baoyan-advisor','assets',name+'.jsonl');
  fs.mkdirSync(path.dirname(filename),{recursive:true});
  fs.writeFileSync(filename, items.map(item=>JSON.stringify(item)).join('\n')+'\n');
  console.log(name, items.length);
}
