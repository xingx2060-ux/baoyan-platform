/* ============================================================
 * 公共逻辑：导航/页脚注入、工具函数
 * ============================================================ */

(function () {
  const NAV = [
    { key: 'home',       label: '首页',     href: 'index.html' },
    { key: 'admissions', label: '招生信息', href: 'admissions.html' },
    { key: 'camps',      label: '冬令营',   href: 'camps.html' },
    { key: 'database',   label: '院校数据库', href: 'database.html' },
    { key: 'mentors',    label: '导师套磁', href: 'mentors.html' },
    { key: 'prep',       label: '面试文书', href: 'prep.html' },
    { key: 'quiz',       label: '专业课自测', href: 'quiz.html' },
    { key: 'guide',      label: '保研攻略', href: 'guide.html' },
    { key: 'community',  label: '经验分享', href: 'community.html' },
    { key: 'my',         label: '我的保研', href: 'my.html' }
  ];

  const page = document.body.dataset.page || 'home';


  const type = new URLSearchParams(location.search).get('fType');
  const home = page === 'home';
  const logo = '<a class="logo" href="index.html"><img src="favicon.svg" width="42" height="42" alt="">保研直通车</a>';
  const navLink = (url,label,on=false) => '<a href="'+url+'"'+(on?' class="active" aria-current="page"':'')+'>'+label+'</a>';
  const header = document.getElementById('site-header');
  if (header) {
    const resources = ['guide','prep','quiz','admissions'];
    const active = resources.includes(page) && !(page==='admissions' && ['夏令营','预推免'].includes(type));
    header.innerHTML =
      '<div class="header-inner">'+logo+
        '<nav class="main-nav" id="mainNav" aria-label="主导航">'+
          '<div class="nav-search"><input type="search" id="navSearch" aria-label="全站搜索" placeholder="院校、导师、论文、通知…" autocomplete="off"><div class="gs-results nav-results" id="navResults"></div></div>'+
          navLink('index.html','首页',home)+navLink('database.html','院校查询',page==='database')+
          navLink('mentors.html','导师库',page==='mentors')+
          navLink('camps.html','冬令营',page==='camps')+
          navLink('admissions.html?fType=夏令营','夏令营',page==='admissions' && type==='夏令营')+
          navLink('admissions.html?fType=预推免','预推免',page==='admissions' && type==='预推免')+
          navLink('community.html','保研经验',page==='community')+
          '<div class="nav-group"><button type="button" class="nav-parent'+(active?' active':'')+'" aria-expanded="false" aria-controls="resourceMenu">资料中心'+icon('down',15)+'</button>'+
          '<div class="nav-pop" id="resourceMenu" hidden>'+resources.map((key,i)=>{
            const n = NAV.find(item=>item.key===key);
            return navLink(n.href,icon(['book','file','edit','news'][i],18)+n.label,page===key && active);
          }).join('')+navLink('index.html#gpa',icon('calc',18)+'GPA 计算器')+'</div></div>'+
        '</nav><div class="header-actions">'+
        '<a class="mobile-winter" href="camps.html"'+(page==='camps'?' aria-current="page"':'')+'>冬令营</a>'+
        (home ? '' : '<div class="global-search">'+icon('search',18)+'<input type="search" id="globalSearch" aria-label="全站搜索" placeholder="搜索" autocomplete="off"><div class="gs-results" id="gsResults"></div></div>')+
        '<a class="account-link" href="my.html"'+(page==='my'?' aria-current="page"':'')+'>'+icon('user',18)+'个人中心</a>'+
        '<button class="nav-toggle" id="navToggle" type="button" aria-label="打开菜单" aria-expanded="false" aria-controls="mainNav">'+icon('menu',22)+'</button>'+
        '</div></div>';
    const toggle = document.getElementById('navToggle');
    const nav = document.getElementById('mainNav');
    function setMenu(open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    }
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    header.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    nav.addEventListener('click',e=>{
      if (!e.target.closest('a')) return;
      closeGroups();
      setMenu(false);
    });
    const groups = [...nav.querySelectorAll('.nav-parent')];
    function closeGroups() {
      groups.forEach(b => {b.setAttribute('aria-expanded','false'); b.nextElementSibling.hidden = true;});
    }
    for (const b of groups) b.addEventListener('click', () => {
      const open = b.nextElementSibling.hidden;
      closeGroups();
      b.setAttribute('aria-expanded',String(open));
      b.nextElementSibling.hidden = !open;
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('.nav-group')) closeGroups();
      if (!header.contains(e.target)) setMenu(false);
    });
    header.addEventListener('focusout', e => {
      if (e.relatedTarget && !e.relatedTarget.closest('.nav-group')) closeGroups();
    });
    header.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const parent = e.target.closest('.nav-group')?.querySelector('button');
        closeGroups();
        if (parent && toggle.offsetWidth === 0) parent.focus();
      }
    });
    initGlobalSearch();
  }

  /* ---------- 全局搜索（跨板块） ---------- */
  // 中文机构简称与全称互认：搜「哈工大」「长春光机」「金属所」不该一无所获
  const ALIAS = {
    '北理工':'北京理工大学', '北师大':'北京师范大学', '天大':'天津大学', '吉大':'吉林大学',
    '复旦':'复旦大学', '华东师大':'华东师范大学', '东南':'东南大学', '武大':'武汉大学',
    '湖大':'湖南大学', '成电':'电子科技大学', '云大':'云南大学', '西农':'西北农林科技大学',
    '兰大':'兰州大学', '国防科大':'国防科技大学', '中农':'中国农业大学', '中央民大':'中央民族大学',
    '海大':'中国海洋大学', '北化':'北京化工大学', '郑大':'郑州大学', '河工大':'河北工业大学',
    '哈工程':'哈尔滨工程大学', '北工大':'北京工业大学', '华理':'华东理工大学', '苏大':'苏州大学',
    '南理工':'南京理工大学', '南航':'南京航空航天大学', '太理':'太原理工大学', '西南交大':'西南交通大学',
    '矿大':'中国矿业大学', '地大':'中国地质大学', '暨大':'暨南大学', '贵大':'贵州大学',
    '上大':'上海大学', '西北大':'西北大学', '福大':'福州大学', '安大':'安徽大学',
    '北林':'北京林业大学', '南工大':'南京工业大学', '昆工':'昆明理工大学', '西建大':'西安建筑科技大学',
    '上科大':'上海科技大学', '天工大':'天津工业大学', '湘大':'湘潭大学', '东林':'东北林业大学',
    '青科大':'青岛科技大学', '哈理工':'哈尔滨理工大学', '大连交大':'大连交通大学',
    '河科大':'河南科技大学', '西理工':'西安理工大学', '半导体所':'半导体研究所', '苏州纳米所':'苏州纳米技术',
    '深先进':'深圳先进技术研究院', '深圳先进院':'深圳先进技术研究院', '先进院':'深圳先进技术研究院',
    '长光所':'长春光学精密机械', '西光所':'西安光学精密机械', '上光所':'上海光学精密机械',
    '中科院':'中国科学院', '武理工':'武汉理工大学', '华科大':'华中科技大学',
    '浙工大':'浙江工业大学', '深大':'深圳大学', '广工':'广东工业大学', '广工大':'广东工业大学',
    '兰理工':'兰州理工大学', '武科大':'武汉科技大学', '长春应化所':'长春应用化学研究所',
    '清华':'清华大学', '北大':'北京大学', '浙大':'浙江大学', '同济':'同济大学', '东大':'东北大学',
    '南大':'南京大学', '川大':'四川大学', '华南理工':'华南理工大学', '华工':'华南理工大学',
    '哈工大': '哈尔滨工业大学', '西工大': '西北工业大学', '北航': '北京航空航天大学',
    '北科': '北京科技大学', '北科大': '北京科技大学', '华科': '华中科技大学',
    '上交': '上海交通大学', '西交': '西安交通大学', '大工': '大连理工大学',
    '重大': '重庆大学', '中南': '中南大学', '东北大学': '东北大学',
    '国科大': '中国科学院大学', '中科大': '中国科学技术大学',
    '高能所': '高能物理', '金属所': '金属研究所',
    '长春光机': '长春光学精密机械', '光机所': '长春光学精密机械',
    '沈自所': '沈阳自动化', '应化所': '应用化学', '长春应化': '应用化学',
    '硅酸盐所': '上海硅酸盐', '宁波材料': '宁波材料',
    '应物所': '上海应用物理', '科学岛': '合肥物质', '脑所': '脑科学与类脑',
    '华中大': '华中科技大学', '武理': '武汉理工大学', '合工大': '合肥工业大学',
    '山大': '山东大学', '厦大': '厦门大学', '南科大': '南方科技大学',
    '燕大': '燕山大学', '宁波材料所': '宁波材料技术与工程研究所', '上硅所': '上海硅酸盐研究所',
    '华农':'华南农业大学', '西电':'西安电子科技大学', '长理':'长沙理工大学', '广药':'广东药科大学'
  };

  // 保留原词命中。简称后可直接接姓名或方向，例如“浙工大氢脆”。
  const aliases = Object.keys(ALIAS).sort((a,b)=>b.length-a.length);
  const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[‐‑–—]/g,'-');
  let lastQuery, terms;
  window.matchesMentorQuery = function (query, text) {
    if (!query) return true;
    if (query !== lastQuery) {
      lastQuery = query;
      terms = normalize(query).trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//,'')
      .replace(/(大学|学院|研究所|研究院)(?=[\u4e00-\u9fa5])/g,'$1 ')
      .split(/[\s,、]+/).map(word => {
        const alias = aliases.find(a => word.startsWith(a));
        return {word,alias,rest:alias ? word.slice(alias.length) : ''};
      });
    }
    const haystack = normalize(text);
    return terms.every(({word,alias,rest}) => {
      if (alias && haystack.includes(ALIAS[alias]) && haystack.includes(rest)) return true;
      // “北大”可以出现在简称中，但“湖北大学”中的“北大”不是简称。
      if (word === alias && word.endsWith('大')) return haystack.replaceAll(word+'学','').includes(word);
      return haystack.includes(word);
    });
  };
  window.paperText = paper => [paper.title, paper.year, paper.journal, paper.doi, paper.topic].join(' ');
  // 在通用专业方向之外，按导师公开的研究内容补充具体主题。
  const mentorTopics = [
    ['纳米与低维材料', /纳米|低维|二维材料|量子点|团簇/],
    ['催化与能源转化', /催化|制氢|氢能|能[量源]转[化换]|光解水/],
    ['光学与发光材料', /荧光|发光|光学|光子|光功能|光电|非线性光|光谱/],
    ['多孔与分离材料', /多孔|介孔|分子筛|纳米孔|吸附|分离材料|有机框架/],
    ['计算材料学', /第一性原理|材料计算|计算材料|材料基因组|分子动力学|计算化学|材料.{0,6}模拟/],
    ['模拟与仿真', /模拟|仿真/],
    ['胶凝材料与建材', /胶凝材料|混凝土|水泥|建材/],
    ['木材与生物质', /木材|生物质|森林生物|木质/],
    ['功能材料', /功能材料|功能化|智能材料|铁电|压电|热电|超材料/],
    ['先进制造', /精密|微纳制造|特种加工|智能制造|成[形型]|增[减]?材制造|先进制造|高性能制造/],
    ['材料表征', /表征|显微|原位测|结构解析/],
    ['表面工程', /摩擦|磨损|润滑|耐磨/],
    ['膜材料', /薄膜|功能膜|膜法|筛膜|分离膜/],
    ['生物材料', /医用|医学|仿生|生物安全|诊疗|生物功能/],
    ['磁性材料', /磁性|铁磁|永磁|自旋|磁制冷/],
    ['测量与传感', /传感|传感器|测控|无损检测|精密测量|智能检测/],
    ['数学与计算', /偏微分方程|随机动力系统|密码理论|密码学/],
    ['量子材料与器件', /量子材料|量子结构|量子系统|量子器件|量子功能材料/],
    ['金属材料', /性能钢|特钢|有色冶金|湿法冶金|炼钢/],
    ['轨道交通与车辆', /轨道|列车|车辆|交通|车体/],
    ['机械与自动化', /机器人|数控|机电|机械|设备|结构设计|装备|自动化|智能控制|仪器|工业互联网/]
  ];
  window.mentorTags = m => {
    if (m.tags?.length) return m.tags;
    const topics = mentorTopics.filter(([,pattern])=>pattern.test(m.dir)).map(([label])=>label);
    const labels = directionLabels([m.dir]);
    const relevant = labels.filter(label => label !== '其他材料方向');
    if (!topics.length && !relevant.length) return m.catalogYear ? [] : labels;
    return [...new Set([...relevant, ...topics])];
  };
  // 院系筛选只取档案中的一级单位，实验室和团队名称仍可用关键词搜索。
  window.mentorUnit = m => m.unit?.split(' · ')[0] || '未细分院系';
  window.mentorUnits = people => {
    const counts = new Map();
    for (const person of people) {
      const unit = mentorUnit(person);
      counts.set(unit, (counts.get(unit) || 0) + 1);
    }
    return [...counts].sort(([a],[b]) => Number(a === '未细分院系') - Number(b === '未细分院系') || a.localeCompare(b,'zh-CN'));
  };
  window.mentorText = (school,m,includeRecent = true) => ['导师', school, m.name, m.unit, (m.unit || '') + m.name, m.title, m.dir, includeRecent ? m.recent : '', m.email, m.team, m.project?.fund, m.project?.topic, m.programLevel, ...(m.programs || []), ...mentorTags(m)].join(' ');
  window.voiceText = m => m.voiceTopics?.length ? '学生评价 学生反馈 指导风格 ' + m.voiceTopics.join(' ') : '';
  window.campText = (c,docs) => {
    const info = campInfo(c);
    const materials = info.live || info.group === 'later' ? docs || [] : [];
    return ['冬令营', c.unit,c.name,c.target,c.fitNote,c.tag,c.event,info.summary,...materials].join(' ');
  };
  window.mentorUrl = (school, name) => 'mentors.html?mentor=' + encodeURIComponent(school + '|' + name);
  // 方向的依据与档案、论文的核对状态分别记录。
  window.mentorReview = m => {
    if (m.sourceIssue) return m.sourceIssue + ' · 待复核';
    if (m.snapshot) return '官网索引 · 待复核';
    return m.checkedAt ? '档案查阅 ' + m.checkedAt : '历史资料 · 待复核';
  };
  window.directDirection = m => !m.sourceIssue && ['官网文字匹配','博士招生目录'].includes(m.dirEvidence);
  window.schoolCoverage = (extra = {}) => {
    if (extra.coverage) return extra.coverage;
    const people = extra.mentors || [];
    const count = test => people.filter(test).length;
    return {total:people.length, direct:count(window.directDirection), paper:count(m=>m.papers?.length),
      project:count(m=>m.project), program:count(m=>m.programs?.length), voice:count(m=>m.voices?.length)};
  };
  window.pendingDirection = m => ['历史资料','原档待核','索引待核'].includes(m.dirEvidence);
  window.directionHTML = function (m) {
    const status = m.dirEvidence || '原档待核';
    const source = {
      '官网文字匹配':'对照学校原文', '博士招生目录':m.catalogYear + ' 博士目录',
      '资料整理':'查阅原页核实', '个人页归纳':'个人页归纳',
      '2017 年作者简介':'2017 年作者简介', '原档待核':'原档待复核',
      '索引待核':'索引待复核', '历史资料':'历史资料待复核'
    }[status];
    const label = window.pendingDirection(m) ? '方向线索' : m.dirUrl ? '历史研究方向'
      : window.directDirection(m) ? '研究方向' : '方向归纳';
    return '<div class="mentor-focus' + (window.directDirection(m) ? '' : ' is-summary') + '">' +
      '<div class="focus-heading"><b>' + label + '</b><a target="_blank" rel="noopener noreferrer" href="' +
      window.esc(m.dirUrl || m.url) + '">' + window.esc(source) + ' ↗</a></div>' +
      '<p class="mentor-dir">' + window.esc(m.dir) + '</p></div>';
  };
  window.mentorSources = function (m) {
    const link = (url, label) => url
      ? '<a href="' + window.esc(url) + '" target="_blank" rel="noopener">' + window.esc(label) + ' ↗</a>' : '';
    return '<div class="mentor-sources">' +
      link(m.url, m.catalogYear ? m.catalogYear + ' 博士招生目录' : m.snapshot || m.sourceIssue ? '官网原页（待复核）' : m.checkedAt ? '官网资料' : '原资料') +
      link(m.sourceUrl, m.sourceLabel || '补充来源') + link(m.routeUrl, '2026 研学营通知') +
      (m.email ? '<a href="mailto:' + window.esc(m.email) + '">' + window.esc(m.email) + '</a>' : '') +
      '</div>';
  };

  window.policySearchText = s => ['2028届 推免提前 保研政策 校内推荐',s.school,s.unit,s.timing,
    s.english && '英语 外语 六级 四级 四六级',s.english,s.merit && '竞赛 加分 科研 成果认定',s.merit,
    s.other,...s.deadlines.map(d=>d.title+' '+d.date)].join(' ');

  function initGlobalSearch() {
    // 桌面端在顶栏，窄屏收进汉堡菜单——两处共用同一套检索逻辑
    bindSearch(document.getElementById('globalSearch'), document.getElementById('gsResults'), '.global-search');
    bindSearch(document.getElementById('navSearch'), document.getElementById('navResults'), '.nav-search');
  }

  // 直接打开源码时使用全量数据。静态发布包只在检索时加载索引。
  let loading;
  function searchData() {
    if (!SITE_DATA.searchSrc || window.SEARCH_DATA) return Promise.resolve(window.SEARCH_DATA || SITE_DATA);
    if (!loading) loading = new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src = SITE_DATA.searchSrc;
      script.onload = () => resolve(window.SEARCH_DATA);
      script.onerror = () => { loading = null; reject(new Error('检索索引加载失败')); };
      document.head.append(script);
    });
    return loading;
  }

  function bindSearch(input, box, wrapSelector) {
    if (!input || !box) return;
    function search(kw,D) {
      const k = kw.toLowerCase();
      const hit = t => window.matchesMentorQuery(k,String(t || ''));
      const out = [];
      if (hit('申请日历 个人任务 截止提醒 提醒 导师跟进')) {
        out.push({type:'工具',title:'申请日历',sub:'个人任务、导师跟进和截止提醒',href:'my.html#countdown'});
      }
      if (hit('2028届 推免提前 保研政策 时间线 成果认定 六级 英语')){
        out.push({type:'政策',title:'2028 届推免时间调整',sub:'逐校查阅院系原文',href:'my.html#policy'});
      }
      for (const s of D.policy2028 || []) {
        if (hit(policySearchText(s))) out.push({type:'政策',title:s.school+' · 2028 届推免',sub:s.unit,href:'my.html?policy='+s.id+'#policy'});
      }
      (D.schools || []).forEach(s => {
        if (hit(s.name + s.subjects.join('')))
          out.push({ type: '院校', title: s.name, sub: `${s.level} · ${s.region} · ${s.subjects.slice(0, 2).join('/')}`, href: 'database.html?m=' + encodeURIComponent(s.name) });
      });
      (D.notices || []).forEach(n => {
        if (hit(['通知',n.type,n.school,n.title,n.college,n.subject].join(' '))) {
          const st = noticeInfo(n);
          out.push({ type:'通知', title:n.school + ' · ' + (n.verified ? n.title : n.type + '线索'), sub:[n.type, st.text, st.date].filter(Boolean).join(' · '), href:'admissions.html?id=' + encodeURIComponent(n.id) });
        }
      });
      (D.posts || []).forEach(p => {
        if (hit(p.title + p.summary + p.author))
          out.push({ type: '经验', title: p.title, sub: `${p.author} · ${p.from} → ${p.to}`, href: 'community.html?id=' + encodeURIComponent(p.id) });
      });
      (D.mentorGroups || []).forEach(g => {
        if (hit(g.school + g.platform + g.keywords.join('')))
          out.push({ type: '课题组', title: `${g.school} · ${g.platform}`, sub: g.keywords.slice(0, 3).join('、'), href: 'mentors.html?group=' + encodeURIComponent(g.id) });
      });
      // 院校与姓名共同定位，避免同名教师打开同一条记录。
      Object.keys(D.schoolExtra || {}).forEach(school => {
        ((D.schoolExtra[school] || {}).mentors || []).forEach(m => {
          const profile = window.mentorText(school, m);
          const href = window.mentorUrl(school,m.name);
          const profileHit = hit(profile);
          const voiceHit = !!m.voiceTopics?.length && !profileHit && hit(profile + ' ' + voiceText(m));
          if (voiceHit || profileHit) out.push({
            type:'导师', title:school + ' · ' + m.name,
            sub:voiceHit ? '学生评价 · ' + m.voiceTopics.join('、') : [m.sourceIssue && '来源待复核', m.unit, m.title,
              m.project && !hit(profile.replace(m.project.topic,'').replace(m.project.fund,'')) ? (m.project.reviewStatus ? '历史项目 · ' : '') + m.project.topic : m.recent ? (m.papers?.some(p=>p.reviewStatus) ? '含待核论文 · ' : '论文主题 · ') + m.recent : (window.pendingDirection(m) ? '待核方向 · ' : window.directDirection(m) ? '' : m.dirEvidence + ' · ') + m.dir].filter(Boolean).join(' · '),
            href:voiceHit ? href + '&voices=all' : href
          });
          const workProfile = m.papers?.length ? window.mentorText(school,m,false) : '';
          for (const paper of m.papers || []) {
            const work = [workProfile,'论文',window.paperText(paper)].join(' ');
            const direct = hit(work);
            const combined = !direct && m.voiceTopics?.length && hit(work + ' ' + voiceText(m));
            if (direct || combined) out.push({
              type:'论文', title:paper.title, sub:[paper.year,m.name,school,paper.journal,paper.citationNote].filter(Boolean).join(' · '),
              href:href + '&paper=' + paper.year + '&work=' + encodeURIComponent(paper.title) + (combined ? '&voices=all' : '')
            });
          }
        });
      });
      // 保留已截止项目，随结果标明状态。
      const documents = new Map((D.campPlan?.items || []).map(i=>[i.id,i.docs?.list]));
      ((D.policy && D.policy.camps) || []).forEach(c => {
        if (c.kind !== 'other' && hit(window.campText(c,documents.get(c.id)))) {
          const info = campInfo(c);
          out.push({ priority:info.live ? (info.uncertain ? 1 : 0) : 2, due:c.due, type:'冬令营',title:c.unit + ' · ' + c.name,sub:info.live ? info.summary : info.label,href:campHref(c) });
        }
      });
      (D.quiz ? D.quiz.questions : []).forEach(q => {
        if (hit(q.q + q.course))
          // 带上题目 id，点进去直接展开那道题
          out.push({ type: '题库', title: q.q.length > 34 ? q.q.slice(0, 34) + '…' : q.q, sub: `${q.course} · ${q.level}`, href: `quiz.html#q-${q.id}` });
      });
      const groups = new Map();
      for (const r of out) {
        if (!groups.has(r.type)) groups.set(r.type, []);
        const group = groups.get(r.type);
        if (r.title.toLowerCase().startsWith(ALIAS[k] || k)) group.unshift(r);
        else group.push(r);
      }
      groups.get('冬令营')?.sort((a,b) => a.priority-b.priority || (a.due || '9').localeCompare(b.due || '9'));
      const ranked = [];
      while (ranked.length < out.length) {
        for (const group of groups.values()) if (group.length) ranked.push(group.shift());
      }
      return ranked;
    }

    let timer;
    input.setAttribute('aria-controls',box.id);
    input.setAttribute('aria-expanded','false');
    const hide = () => { requestId++; clearTimeout(timer); box.classList.remove('show'); input.setAttribute('aria-expanded','false'); };
    function results(res, scope = '', limit = 12) {
      box.replaceChildren();
      const filtered = scope ? res.filter(r => r.type === scope) : res;
      const shown = filtered.slice(0,limit);
      const types = new Set(res.map(r => r.type));
      if (types.size > 1) {
        const filters = document.createElement('div');
        filters.className = 'gs-scopes';
        filters.setAttribute('role','group');
        filters.setAttribute('aria-label','按结果类型筛选');
        for (const type of ['',...types]) {
          const button = document.createElement('button');
          button.type = 'button';
          button.setAttribute('aria-pressed',String(type === scope));
          button.textContent = (type || '全部') + ' ' + (type ? res.filter(r => r.type === type).length : res.length);
          button.onclick = () => {
            results(res,type);
            box.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
          };
          filters.append(button);
        }
        box.append(filters);
      }
      const category = scope || (types.size === 1 ? shown[0].type : '');
      if (['导师','论文','冬令营'].includes(category)) {
        const next = document.createElement('a');
        next.className = 'gs-refine';
        next.href = (category==='冬令营' ? 'camps.html?' : 'mentors.html?' + (category==='论文'?'paper=1&':''))
          + 'q=' + encodeURIComponent(input.value.trim());
        next.textContent = category==='冬令营' ? '按项目状态继续筛选 →' : '按院校、方向和论文年份继续筛选 →';
        box.append(next);
      }
      for (const r of shown) {
        const link = document.createElement('a');
        link.className = 'gs-item' + (r.type === '论文' ? ' gs-paper' : r.type === '冬令营' ? ' gs-winter' : '');
        link.title = r.title + ' · ' + r.sub;
        link.href = r.href;
        link.innerHTML = '<span class="gs-type">'+r.type+'</span><span class="gs-text"><b>'+esc(r.title)+'</b><small>'+esc(r.sub)+'</small></span>';
        box.append(link);
      }
      if (!res.length) box.innerHTML = '<div class="gs-empty">没有匹配内容，请更换关键词。</div>';
      if (shown.length < filtered.length) {
        const more = document.createElement('button');
        more.className = 'gs-more'; more.type = 'button';
        more.textContent = '继续查看 · 还剩 ' + (filtered.length - shown.length) + ' 条';
        more.onclick = () => {
          results(res,scope,limit + 12);
          box.querySelectorAll('a')[limit].focus();
        };
        box.append(more);
      }
      box.scrollTop = 0;
      box.classList.add('show');
      input.setAttribute('aria-expanded','true');
    }
    let requestId = 0;
    async function lookup(openFirst=false) {
      const kw = input.value.trim(), id = ++requestId;
      if (!kw) {hide(); return;}
      try {
        const data = await searchData();
        if (id !== requestId || input.value.trim() !== kw || document.activeElement !== input) return;
        results(search(kw,data));
        if (openFirst) box.querySelector('.gs-item')?.click();
      } catch {
        notifyUser('搜索暂不可用，请从导航进入栏目。');
      }
    }
    input.closest('form')?.addEventListener('submit', e => {
      e.preventDefault();
      input.focus();
      clearTimeout(timer);
      if (input.value.trim()) lookup();
      else notifyUser('请输入院校、专业方向、导师或项目名称。');
    });
    input.closest(wrapSelector).addEventListener('focusout', e => {
      if (e.relatedTarget && !input.closest(wrapSelector).contains(e.relatedTarget)) hide();
    });
    input.addEventListener('input', e => {
      clearTimeout(timer);
      hide();
      if (!e.isComposing) timer = setTimeout(lookup,140);
    });
    document.addEventListener('click', e => {
      if (!e.composedPath().includes(input.closest(wrapSelector))) hide();
    });
    input.addEventListener('focus', () => { if (input.value.trim() && !box.classList.contains('show')) lookup(); });
    input.closest(wrapSelector).addEventListener('keydown', e => {
      if (e.key === 'Escape' && box.classList.contains('show')) {
        e.stopPropagation(); input.focus(); hide(); return;
      }
      if (e.key === 'Enter' && e.target === input && !e.isComposing && input.value.trim()) {
        e.preventDefault(); clearTimeout(timer); lookup(true); return;
      }
      if (!['ArrowUp','ArrowDown'].includes(e.key) || !box.classList.contains('show')) return;
      const items = [input,...box.querySelectorAll('.gs-item,.gs-more')];
      e.preventDefault();
      items[(items.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus();
    });
  }

  window.deadlineStatus = deadlineStatus;

  /* ---------- 页脚 ---------- */
  const footer = document.getElementById('site-footer');
  if (footer) {
    const links = SITE_DATA.links || [];
    footer.innerHTML = '<div class="footer-inner">'+
      '<div class="about">'+logo+'<p>为材料相关专业的本科生整理推免信息，提供院校查询、申请规划和面试准备工具。</p></div>'+
      '<div><h4>常用入口</h4>'+navLink('database.html','院校查询')+navLink('admissions.html','招生信息')+navLink('my.html#check','材料清单')+'</div>'+
      '<div><h4>联系招生单位</h4>'+navLink('camps.html#contacts','项目咨询电话与邮箱')+navLink('mentors.html','导师公开联系方式')+navLink('my.html#unicheck','院校招生渠道')+'</div>'+
      '<div><h4>官方渠道</h4>'+links.filter(l=>l.url).map(l=>'<a href="'+l.url+'" target="_blank" rel="noopener">'+l.name+' ↗</a>').join('')+'</div>'+
      '</div><div class="footer-bottom"><div class="inner"><p>来源与声明　资料整理自院校公告及公开信息，经验案例仅供参考。报名条件与时间请以招生单位当届公告为准。</p><span>资料更新于 '+SITE_DATA.cycle.updatedAt+'</span></div></div>';
  }

  function deadlineStatus(deadline, detail) {
    const raw = String(deadline || '');
    const date = raw.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
    const dayStart = date ? Date.parse(date + 'T00:00:00+08:00') : NaN;
    if (!Number.isFinite(dayStart)) return { cls: 'badge-gray', text: '截止待核实', days: -1 };
    const now = Date.now();
    const today = Math.floor((now + 8 * 3600000) / 86400000);
    const days = Math.round((dayStart + 8 * 3600000) / 86400000) - today;
    const time = String(detail || raw).match(/(?:^|[^\d])([01]?\d|2[0-3])[:：]([0-5]\d)(?!\d)/);
    const cutoff = time ? dayStart + (Number(time[1]) * 60 + Number(time[2])) * 60000 : dayStart + 86400000;
    if (now >= cutoff) return { cls: 'badge-gray', text: '已截止', days: -1 };
    if (days === 0) return { cls: 'badge-red', text: '今天截止', days };
    if (days === 1) return { cls: 'badge-red', text: '明天截止', days };
    if (days <= 3) return { cls: 'badge-red', text: `仅剩 ${days} 天`, days };
    if (days <= 10) return { cls: 'badge-orange', text: `剩 ${days} 天`, days };
    return { cls: 'badge-green', text: '未到截止日', days };
  }

  function isCampOpen(camp) {
    return campInfo(camp).live;
  }

  window.isCampOpen = isCampOpen;
  window.campNoticeSource = function (camp) {
    if ((camp.url || '').includes('mp.weixin.qq.com/')) return camp.sourcePending ? '公众号线索 · 待核实' : '官方公众号通知';
    if ((camp.url || '').includes('gs.imr.ac.cn/zs/kysj/')) return '常设项目页';
    if (camp.tag === '往年参考') return '机构官网／往年参考';
    return camp.sourcePending ? '官方网站 · 待核实' : '官网通知';
  };

  /* ---------- 招生周期 ----------
   * 时间轴一过，全站的通知就都变成「历史」了。这里统一判断当前属于哪一届、
   * 该届是否已结束、下一届还有多久开始，避免各页面各写一套。
   */
  window.CYCLE = (function () {
    const c = (window.SITE_DATA && window.SITE_DATA.cycle) || {};
    return {
      published: c.published || 2026,
      next: c.next || 2027,
      end: c.end || '2026-10-20',
      nextSeasonStart: c.nextSeasonStart || '2027-05-01'
    };
  })();

  window.cycleState = function () {
    const now = new Date();
    const end = new Date(window.CYCLE.end + 'T23:59:59+08:00');
    const nextStart = new Date(window.CYCLE.nextSeasonStart + 'T00:00:00+08:00');
    return {
      archived: now > end,
      daysToNextSeason: Math.max(0, Math.ceil((nextStart - now) / 86400000)),
      nextSeasonStart: window.CYCLE.nextSeasonStart
    };
  };

  // 周期提示条：归档状态下才返回内容
  window.cycleBanner = function (opts) {
    opts = opts || {};
    const st = window.cycleState();
    if (!st.archived) return '';
    const c = window.CYCLE;
    return `
      <div class="cycle-banner">
        <span class="cb-icon">${icon('layers',22)}</span>
        <div class="cb-text">
          <b>${c.published} 届招生周期已结束，本站通知转为历史档案</b>
          <span>可按历史记录关注 ${c.next} 届目标院系。正式申请时间请查当届公告，冬季项目见<a href="camps.html">冬令营清单</a>。</span>
        </div>
        ${opts.toggle ? `<button class="btn btn-ghost btn-sm" id="cycleToggle">查看 ${c.next} 届关注清单 →</button>` : ''}
      </div>`;
  };

  // 页面里放 <div id="cycleBanner"></div> 就会自动填上
  const cbSlot = document.getElementById('cycleBanner');
  if (cbSlot) cbSlot.innerHTML = window.cycleBanner({ toggle: document.body.dataset.page === 'admissions' });

  // 防止注入的简单转义
  window.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  // 富文本：先全转义，再只还原白名单标签（数据由本站维护，不含用户输入）
  window.richText = function (s) {
    return window.esc(s)
      .replace(/&lt;br\s*\/?&gt;/g, '<br>')
      .replace(/&lt;(\/?)(b|strong|u|em)&gt;/g, '<$1$2>');
  };

  // 类型徽章颜色映射
  window.typeBadge = function (type) {
    return { '夏令营': 'badge-purple', '预推免': 'badge-blue', '九推': 'badge-orange' }[type] || 'badge-gray';
  };

  /* ---------- 收藏（localStorage，跨页面共享） ----------
   * 数据结构：{ notices: [noticeId...], schools: [schoolName...] }
   */
  const FAV_KEY = 'by_favs';
  window.Fav = {
    _read() {
      let d;
      try { d = JSON.parse(localStorage.getItem(FAV_KEY)); }
      catch (e) { d = null; }
      if (!d || typeof d !== 'object') d = {};
      return {
        notices: Array.isArray(d.notices) ? d.notices : [],
        schools: Array.isArray(d.schools) ? d.schools : []
      };
    },
    _write(d) { return Local.write(FAV_KEY,d); },
    ensure(type,id) { return this.has(type,id) || this.toggle(type,id) === true; },
    all() { return this._read(); },
    has(type, id) { return this._read()[type].includes(id); },
    toggle(type, id) {
      const d = this._read();
      if (!Array.isArray(d[type])) d[type] = [];
      const arr = d[type];
      const i = arr.indexOf(id);
      if (i >= 0) arr.splice(i, 1); else arr.push(id);
      if (!this._write(d)) return null;
      return i < 0; // 返回是否为「新收藏」
    }
  };

  // 收藏星标按钮的 HTML（供各列表页使用）
  window.favStar = function (type, id, snapshot) {
    const on = snapshot ? snapshot.has(id) : window.Fav.has(type, id);
    return `<button class="star-btn${on ? ' on' : ''}" data-fav-type="${type}" data-fav-id="${window.esc(id)}"
      title="${on ? '取消收藏' : '收藏到我的保研'}" aria-label="收藏" aria-pressed="${on}">${on ? '★' : '☆'}</button>`;
  };

  // 全局委托：任何 .star-btn 点击都切换收藏并刷新星标
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.star-btn');
    if (!btn) return;
    e.preventDefault(); e.stopPropagation();
    const on = window.Fav.toggle(btn.dataset.favType, btn.dataset.favId);
    if (on === null) return;
    updateFavoriteStars(btn.dataset.favType,btn.dataset.favId,on);
    notifyUser(on ? '已收藏到我的保研' : '已取消收藏');
  });

  function updateFavoriteStars(type,id,selected,snapshot) {
    for (const star of document.querySelectorAll('.star-btn')) {
      if (type && (star.dataset.favType !== type || star.dataset.favId !== id)) continue;
      const on = selected ?? snapshot[star.dataset.favType].includes(star.dataset.favId);
      star.classList.toggle('on', on);
      star.textContent = on ? '★' : '☆';
      star.title = on ? '取消收藏' : '收藏到我的保研';
      star.setAttribute('aria-pressed',String(on));
    }
  }
  function syncStars() { updateFavoriteStars(null,null,null,Fav.all()); }
  window.addEventListener('storage',e=>{if (!e.key || e.key===FAV_KEY) syncStars();});
  window.addEventListener('pageshow',e=>{if (e.persisted) syncStars();});

  // 每个北京时间整分钟核对一次，仅在日期或项目状态改变时重绘。
  const timedNotices = (SITE_DATA.notices || []).filter(n=>n.verified);
  const campSignature = () => [Math.floor((Date.now()+28800000)/86400000),
    window.Schedule?.list().filter(x=>x.mine && !x.done && x.time).map(x=>x.days).join(','),
    ...timedNotices.map(n => deadlineStatus(n.deadline,n.deadlineTime).text),
    ...(SITE_DATA.policy?.camps || []).map(c => campInfo(c).group)].join('|');
  let last = campSignature();
  function refreshDates() {
    const current = campSignature();
    if (last === current) return;
    last = current;
    const counter = document.getElementById('openCampCount');
    if (counter) {
      const count = SITE_DATA.policy.camps.filter(c=>c.kind!=='other' && isCampOpen(c)).length;
      counter.textContent = count+' 个冬季项目未到所列截止日';
    }
    window.dispatchEvent(new Event('campchange'));
  }
  function onMinute() {
    refreshDates();
    setTimeout(onMinute,60000 - Date.now()%60000 + 40);
  }
  onMinute();
  document.addEventListener('visibilitychange',()=>{ if (!document.hidden) refreshDates(); });
  window.addEventListener('pageshow',refreshDates);

  /* ---------- 返回顶部 ---------- */
  const topBtn = document.createElement('button');
  topBtn.className = 'back-top';
  topBtn.innerHTML = icon('up',20);
  topBtn.title = '返回顶部';
  topBtn.setAttribute('aria-label', '返回顶部');
  document.body.appendChild(topBtn);
  window.addEventListener('scroll', function () {
    topBtn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
