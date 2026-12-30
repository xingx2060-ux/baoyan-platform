// node build.cjs <新的输出目录> [站点根网址]。原目录仍支持直接预览和更新数据。
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const [destination,origin] = process.argv.slice(2);
assert(destination, '请指定新的发布目录');
const dest = path.resolve(destination);
assert(!fs.existsSync(dest), '为保留旧版本，请指定尚不存在的目录');
const root = origin && new URL(origin);
if (root) assert(['http:','https:'].includes(root.protocol) && !root.search && !root.hash && !root.username && !root.password && root.pathname.endsWith('/'), '站点根网址需以 / 结束，不含凭证、查询参数或片段');
global.window = {};
require('./js/data.js');
require('./js/policy2028.js');
require('./js/faculty.js');
require('./js/research.js');
require('./js/voices.js');
const d = window.SITE_DATA;
// 保留维护文件中的原始线索，未核实的时间和未经核实的提交链接不进入公开包。
for (const n of d.notices) {
  if (!n.verified) {
    delete n.deadline;
    delete n.deadlineTime;
    if (!n.sourceLabel) {
      n.title = n.school+' '+n.type+'线索';
      delete n.summary;
    }
  }
}
for (const c of d.policy.camps) {
  if (c.sourcePending || c.fit !== '可报') {
    delete c.applyUrl;
    delete c.applyText;
  }
}
const load = f => fs.readFileSync(path.join(__dirname,f),'utf8');
const htmlEsc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pick = (x,keys) => Object.fromEntries(keys.map(k=>[k,x[k]]));
const rows = (xs,...fields) => xs.map(x=>pick(x,fields));
const extra = fn => Object.fromEntries(Object.entries(d.schoolExtra).map(([n,v])=>[n,fn(v)]));
const camps = d.policy.camps;
assert(!d.policy.summerCamp.history.some(c => 'tier' in c), '历史活动禁止预设个人志愿');
assert(!d.notices.some(n=>n.verified && (!n.deadline || !n.url)), '已核对的通知须有截止日和来源');
for (const [name,items] of Object.entries({camps,plans:d.campPlan.items,notices:d.notices,posts:d.posts,groups:d.mentorGroups,quiz:d.quiz.questions,schools:d.schools.map(s=>({id:s.name}))})) {
  const ids = items.map(x=>x.id);
  assert(ids.every(Boolean) && new Set(ids).size===ids.length, name+' 存在空白或重复 ID');
}
for (const c of camps.filter(c=>c.kind!=='other')) {
  assert(d.campPlan.items.some(i=>i.id===c.id && i.unit===c.unit), '缺少配套材料记录 '+c.id);
}
const citationsByDoi = new Map();
for (const [school,detail] of Object.entries(d.schoolExtra)) {
  const names = new Set();
  for (const person of detail.mentors || []) {
    const label = school + ' ' + person.name;
    assert(person.name && !names.has(person.name),'导师缺名或重复 ' + label);
    names.add(person.name);
    assert(person.dir?.trim() && !/暂无更多信息|^待补充$|^未知$/.test(person.dir) && person.url,
      '缺少方向或研究出处 ' + label);
    assert(['官网文字匹配','资料整理','个人页归纳','2017 年作者简介','博士招生目录','原档待核','历史资料','索引待核']
      .includes(person.dirEvidence), '方向未标注依据 ' + label);
    assert((person.dirEvidence === '博士招生目录') === !!person.catalogYear, '目录方向缺少年份 ' + label);
    assert((person.dirEvidence === '2017 年作者简介') === !!person.dirUrl, '历史方向缺少独立出处 ' + label);
    if (person.dirUrl) assert(/^https:\/\/qikan\.cmes\.org\/sxgcxb\/CN\/10\.[\d.]+\/[\w.\-]+$/.test(person.dirUrl),'请检查方向出处 ' + label);
    if (person.sourceIssue) {
      assert(['历史资料','原档待核','索引待核'].includes(person.dirEvidence), '来源待复核，不得作为方向原文 ' + label);
    }
    if (person.facultyAddedAt) {
      assert(person.dir && person.title && (person.checkedAt || person.snapshot) && person.unit !== '-', '档案不完整 ' + label);
      for (const link of person.sourceUrl ? [person.url,person.sourceUrl] : [person.url]) {
        const url = new URL(link);
        assert(/^https?:$/.test(url.protocol) && /\.(edu|cas|ac)\.cn$/.test(url.hostname), '请检查导师来源 ' + label);
      }
      if (person.email) assert(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(person.email) && !/^Image/i.test(person.email), '邮箱格式错误 ' + label);
      if (person.snapshot) assert(person.note && !person.checkedAt && !person.email && !person.papers, '索引条目不能标为已核对或附未复核邮箱、论文 ' + label);
      if (person.catalogYear) assert(Number.isInteger(person.catalogYear) && person.unit && person.note,'名录条目需注明资料范围 ' + label);
    }
    if (person.voices) {
      const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) &&
        Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
      const seen = new Set();
      assert(person.voices.length && validDate(person.voicesCheckedAt), '缺少学生评价核对记录 ' + label);
      for (const v of person.voices) {
        const url = new URL(v.url);
        const id = v.url + '|' + v.student;
        assert(url.protocol === 'https:' && /\.(edu|cas|ac)\.cn$/.test(url.hostname) && !url.username && !url.password, '请检查学生评价原文 ' + label);
        assert(!seen.has(id) && typeof v.student === 'string' &&
          [v.role,v.source,v.topic,v.summary].every(s => typeof s === 'string' && s.trim()), '评价缺失或重复 ' + label);
        assert(v.date === null || (validDate(v.date) && v.date <= person.voicesCheckedAt), '评价日期错误 ' + label);
        assert(!('quote' in v) || (typeof v.quote === 'string' && v.quote.trim()), '引文为空 ' + label);
        seen.add(id);
      }
    }
    if (person.project) {
      const {topic,fund,start,end,checkedAt} = person.project;
      assert(person.checkedAt && topic?.trim() && fund?.trim() && person.url && !person.snapshot &&
        /^(?:https?:)\/\//.test(person.url) && /\.(edu|ac|cas)\.cn$/.test(new URL(person.url).hostname) &&
        Number.isInteger(start) && Number.isInteger(end) && start <= end && start >= 1900 &&
        /^\d{4}-\d{2}-\d{2}$/.test(checkedAt) && new Date(checkedAt).toISOString().startsWith(checkedAt),
        '项目缺少题名、年份或出处 ' + label);
    }
    if (person.programs) {
      assert(['硕士','博士'].includes(person.programLevel) && person.sourceUrl && person.programs.length && new Set(person.programs).size===person.programs.length &&
        person.programs.every(s=>typeof s==='string' && /\d{4}/.test(s)), '专业代码或名录来源错误 ' + label);
    }
    if (person.team) assert(person.checkedAt && person.url && person.team.trim(), '团队缺少核对来源 ' + label);
    if (!person.papers) continue;
    assert(person.recent && person.researchAt && person.papers.length, '研究近况不完整 ' + label);
    assert(/^https?:/.test(person.url) && /\.(edu\.cn|cas\.cn|ac\.cn)$/.test(new URL(person.url).hostname),'请检查官网来源 ' + label);
    const titles = new Set();
    const dois = new Set();
    for (const p of person.papers) {
      assert(p.topic?.trim(), '缺少论文主题 ' + label);
      if (p.erratum) assert(p.doi && p.citationNote && /^https:\/\/doi\.org\/10\.\d+\/[\w./-]+$/.test(p.erratum), '勘误缺少原文 ' + label);
      if (p.evidence !== undefined) {
        assert(p.evidence === '教师主页列载' || (p.evidence === '期刊署名与院系一致' && p.doi) ||
          (p.evidence === '作者全名、单位与公开邮箱一致' && p.doi && person.email),
          '论文核对依据缺失 ' + label);
      }
      const normalizedTitle = p.title?.toLowerCase().replace(/\s/g,'');
      assert(normalizedTitle && !titles.has(normalizedTitle) && p.journal && Number.isInteger(p.year) && p.year <= Number(person.researchAt.slice(0,4)), '题录缺失、年份错误或重复 ' + label);
      assert(p.doi ? /^10\.\d+\/.+/.test(p.doi) && p.url==='https://doi.org/'+p.doi : p.url===person.url,'论文出处不匹配 ' + label);
      if (p.doi) {
        const key = p.doi.toLowerCase();
        assert(!dois.has(key), '同一教师重复收录 DOI ' + label);
        dois.add(key);
        const citation = p.year + ' ' + normalizedTitle;
        assert(!citationsByDoi.has(key) || citationsByDoi.get(key) === citation,
          '合著论文的题名或年份不一致 ' + label + ' ' + key);
        citationsByDoi.set(key,citation);
      }
      titles.add(normalizedTitle);
    }
  }
}
const counts = {notices:d.notices.length,schools:d.schools.length,posts:d.posts.length,
  quiz:d.quiz.questions.length,mentors:Object.values(d.schoolExtra).reduce((n,s)=>n+(s.mentors?.length||0),0)};
const compactCamps = rows(camps,'id','unit','name','due','deadline','deadlineLabel','fit','url','kind','tag','sourcePending');
// 检索与院校抽屉只需要可搜索字段，全文链接与核对说明在导师页加载。
const directory = extra(s=>({...pick(s,['mentorScope','mentorNote']),mentors:s.mentors?.map(m=>({
  ...m,papers:m.papers && rows(m.papers,'title','journal','year','doi','topic','citationNote')
}))}));
const search = {
  policy2028:d.policy2028,
  schools:rows(d.schools,'name','level','region','subjects'),
  notices:rows(d.notices,'id','title','school','college','subject','type','verified','deadline','deadlineTime'),
  posts:rows(d.posts,'id','title','summary','author','from','to'),
  mentorGroups:rows(d.mentorGroups,'id','school','platform','keywords'),
  schoolExtra:Object.fromEntries(Object.entries(directory).map(([name,s])=>[name,{
    mentors:rows(s.mentors||[],'name','dir','dirEvidence','sourceIssue','title','unit','email','tags','recent','papers','catalogYear','voiceTopics','team','programs','programLevel','project')
  }])),
  campPlan:{items:d.campPlan.items.map(i=>({id:i.id,docs:{list:i.docs?.list}}))},
  policy:{camps:rows(camps,'id','unit','name','due','deadline','deadlineLabel','fit','url','kind','tag','sourcePending','target','fitNote','event')},
  quiz:{questions:rows(d.quiz.questions,'id','course','level','q')}
};
const pages = {
  index:{counts,schools:rows(d.schools,'name','subjects','region','level','tags'),posts:rows(d.posts.slice(0,3),'id','title','tags','summary'),mentorCounts:extra(s=>s.mentors?.length||0),notices:d.notices.filter(n=>n.verified),
    timeline:d.timeline,links:d.links,policy:{...pick(d.policy,['timelineCompare','campCheckedAt']),camps:compactCamps}},
  admissions:{notices:d.notices},
  database:{schools:rows(d.schools,'name','level','region','city','subjects','tags'),schoolExtra:directory,
    schoolReviews:Object.fromEntries(Object.entries(d.schoolReviews).map(([k,v])=>[k,rows(v,'source','tag')]))},
  community:{posts:d.posts},
  camps:{policy:pick(d.policy,['camps','campSkip','campCheckedAt']),campPlan:{items:d.campPlan.items}},
  guide:{timeline:d.timeline},
  prep:{prep:d.prep},
  quiz:{quiz:d.quiz},
  mentors:{...pick(d,['contactMail','contactTimeline','mentorGroups','mentorUpdatedAt','emailTemplates']),schoolExtra:extra(s=>({mentors:s.mentors}))},
  my:{...pick(d,['timeline','competitions','notices','a2Rule','a3Rule']),mentorGroups:rows(d.mentorGroups,'id','platform'),policy:{...d.policy,camps:rows(camps,'id','unit','name','due','deadline','deadlineLabel','fit','url','kind','tag','target','sourcePending')},
    schools:rows(d.schools,'name','level','region','subjects'),
    schoolExtra:extra(s=>({coverage:{total:s.mentors?.length||0,paper:s.mentors?.filter(m=>m.papers?.length).length||0}}))}
};
const files = new Map();
function asset(name,text) {
  const hash = createHash('sha256').update(text).digest('hex').slice(0,10);
  const file = name.replace(/(\.[a-z]+)$/,'.'+hash+'$1');
  files.set(file,text);
  return file;
}
const searchSrc = asset('js/search.js','window.SEARCH_DATA='+JSON.stringify(search)+';');
const assets = Object.fromEntries(['css/style.css','css/portal.css','js/main.js','js/home.js','js/core.js','js/mentors.js','js/backup.js','js/profile.js'].map(f=>[f,asset(f,load(f))]));
files.set('favicon.svg',load('favicon.svg'));
files.set('css/campus.svg',load('css/campus.svg'));
for (const file of ['css/mentors.css','css/faculty.svg']) assets[file] = asset(file,load(file));
for (const file of ['css/plan.css','js/schedule.js','js/plan-calendar.js','js/planner.js']) assets[file] = asset(file,load(file));
const policyIds = new Set();
for (const s of d.policy2028) {
  const url = new URL(s.url);
  assert(url.protocol==='https:' && url.hostname.endsWith('.edu.cn') && !url.username && !url.password && s.school && s.unit && s.source, '政策来源不完整');
  for (const item of [s,...s.deadlines]) {
    assert(/^[a-z0-9-]+$/.test(item.id) && !policyIds.has(item.id), '政策 ID 无效或重复');
    policyIds.add(item.id);
    const day = item===s ? item.checkedAt : item.date;
    assert(/^\d{4}-\d{2}-\d{2}$/.test(day) && new Date(day).toISOString().slice(0,10)===day, '政策日期无效');
  }
}
pages.my.policy2028 = d.policy2028;
pages.index.policy2028 = d.policy2028;
const fallback = {
  index: d.notices.filter(n=>n.verified).map(n=>[n.school+' · '+n.title,n.url]),
  admissions:d.notices.filter(n=>n.verified).map(n=>[n.school+' · '+n.title,n.url]),
  camps:camps.filter(c=>c.kind!=='other').map(c=>[c.unit+' · '+c.name+'（请核对当届公告）',c.url]),
  database:d.schools.map(s=>[s.name+' · '+s.subjects.join('、'),null]),
  mentors:[
    ...Object.entries(d.schoolExtra).flatMap(([school,s])=>(s.mentors || []).filter(m=>m.recent)
      .map(m=>[school + ' · ' + m.name + ' · ' + m.recent,m.url])),
    ...d.mentorGroups.map(g=>[g.school+' · '+g.platform,g.url])
  ],
  community:d.posts.map(p=>[p.title+' · '+p.summary,null]),
  quiz:d.quiz.questions.map(q=>[q.course+' · '+q.q,null]),
  prep:d.prep.qa.map(q=>[q.q+' · '+q.frame,null])
};
const urls = [];
for (const [name,data] of Object.entries(pages)) {
  const file = name+'.html';
  let html = load(file);
  assert.equal((html.match(/<main(?:\s|>)/g)||[]).length,1,file+' 主内容区域数量异常');
  const payload = {cycle:d.cycle,links:d.links,policy:{camps:compactCamps},searchSrc,...data};
  const dataSrc = asset('js/'+name+'-data.js','window.SITE_DATA='+JSON.stringify(payload)+';');
  html = html.replace(/<script src="js\/(?:faculty|research|voices|policy2028)\.js"><\/script>/g, '');
  html = html.replace('src="js/data.js"','src="'+dataSrc+'"');
  for (const [old,hashed] of Object.entries(assets)) html=html.replaceAll('"'+old+'"','"'+hashed+'"');
  if (fallback[name]) {
    const list = fallback[name].map(([text,url])=>'<li>'+(url && /^https?:\/\//.test(url)
      ? '<a href="'+htmlEsc(url)+'">'+htmlEsc(text)+'</a>' : htmlEsc(text))+'</li>').join('');
    html=html.replace('</main>','<noscript><section class="container"><h2>资料索引</h2><ul>'+list+'</ul></section></noscript></main>');
  }
  if (root && name!=='my') {
    const url = new URL(name==='index'?'':file,root).href;
    urls.push(url);
    html=html.replace('</head>','<link rel="canonical" href="'+htmlEsc(url)+'">\n  <meta property="og:url" content="'+htmlEsc(url)+'">\n</head>');
  }
  files.set(file,html);
}
if (root) {
  files.set('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+htmlEsc(u)+'</loc></url>').join('')+'</urlset>');
  files.set('robots.txt','User-agent: *\nAllow: /\nSitemap: '+new URL('sitemap.xml',root).href+'\n');
}
for (const [name,text] of files) {
  assert(!/sharecode=|github_pat_|gh[pousr]_[a-z0-9]{32,}|-----BEGIN [A-Z ]*PRIVATE KEY-----/i.test(text), '检测到私人配置痕迹 '+name);
}
fs.mkdirSync(dest,{recursive:true});
for (const [f,text] of files) {
  const out = path.join(dest,f);
  fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.writeFileSync(out,text,{flag:'wx'});
}
console.log('静态目录',dest,counts);
