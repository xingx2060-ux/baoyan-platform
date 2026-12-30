(() => {
  const D = SITE_DATA, $ = id => document.getElementById(id);
  const {schools,policy,posts,cycle} = D;
  const countMentors = name => D.mentorCounts?.[name] ?? D.schoolExtra?.[name]?.mentors?.length ?? 0;
  const schoolUrl = name => 'database.html?m='+encodeURIComponent(name);
  const counts = D.counts || {schools:schools.length,notices:D.notices.length,posts:posts.length,
    mentors:schools.reduce((n,s)=>n+countMentors(s.name),0),quiz:D.quiz.questions.length};
  for (const [id,k] of Object.entries({statSchools:'schools',statNotices:'notices',mentorCount:'mentors',statQuiz:'quiz',statPosts:'posts'})) {
    $(id).textContent = counts[k];
  }
  $('feedDate').textContent = cycle.updatedAt+' 更新';
  let cohort;

  // 当届活动、历史档案和政策分开。只列出已核对时间的招生记录。
  const official = D.notices.filter(n=>n.verified);
  const camps = policy.camps.filter(c => c.kind !== 'other');
  const byDate = (a,b)=>a.due.localeCompare(b.due);
  const cardName = c => c.unit.replace(/（[^）]+）$/,'');
  const shortUnit = c => {
    if(c.unit.includes('长春光学精密机械')) return '中科院长春光机所';
    const alias = c.unit.match(/（([^）]+)）$/)?.[1];
    if (alias) return alias;
    return cardName(c).replace(/^中国科学院/,'中科院');
  };
  function renderDeadlines() {
    const events = Schedule.list().filter(x=>!x.done && x.days>=0);
    const alerts = events.filter(Schedule.remind);
    $('planAlert').hidden = !alerts.length;
    $('planAlert').textContent = alerts.length+' 项提醒';
    const items = events.map(x=>{
      const c = x.campId && camps.find(c=>campKey(c)===x.campId);
      return {title:c?shortUnit(c):x.title,due:x.date,before:x.before,label:(x.mine?'我的 · ':'')+(c?campInfo(c).label:x.kind),
        href:x.href || 'my.html#countdown'};
    });
    $('openNow').innerHTML = items.slice(0,4).map(({title,due,before,label,href})=>{
      const days = deadlineStatus(due).days;
      const remain = before ? '此日前完成' : days===0?'今日截止':days===1?'明日截止':'剩 '+days+' 天';
      return `<a class="due-item" href="${href}">
        <time datetime="${due}"><b>${due.slice(-2)}</b>${Number(due.slice(5,7))}月</time>
        <span><strong>${esc(title)}</strong><small>${esc(label)}</small></span>
        <em class="${days<=3?'urgent':''}">${remain}</em></a>`;
    }).join('') || '<p class="quiet">暂无未截止的收录项目，可查看往年批次或关注院系公告。</p>';
    $('deadlineLink').innerHTML = '查看冬令营项目清单 '+icon('arrow',16);
  }
  let topic = '综合';
  const policyUrl = 'my.html#policySection';
  const infoRow = (tag,title,href,hint,cls='blue',tail='') =>
    `<div class="feed-row"><a href="${href}"><span class="topic ${cls}">${esc(tag)}</span>
      <span class="headline">${esc(title)}</span><small>${esc(hint)}</small></a>${tail}</div>`;
  function renderFeed() {
    const archive = cycleState().archived;
    const favorites = new Set(Fav.all().notices);
    const notification = n => infoRow(n.type,n.school+' · '+n.title,
      'admissions.html?id='+encodeURIComponent(n.id),noticeInfo(n).text,'slate',favStar('notices',n.id,favorites));
    const current = camps.filter(isCampOpen).sort(byDate);
    const winter = c => infoRow('冬令营',shortUnit(c)+' · '+c.name,campHref(c),
      campInfo(c).uncertain?'来源待核实':campInfo(c).label,'blue');
    const policies = policy.timelineCompare.map(x=>infoRow('政策',cohort+' 届 · '+x.stage+'（'+x.now+'）',policyUrl,'政策解读','purple'));
    const admissions = official.slice().sort((a,b)=>b.deadline.localeCompare(a.deadline));
    let href = 'admissions.html', content = '';
    if (topic==='综合') {
      content = [policies[0],...admissions.filter(n=>noticeInfo(n).active).map(notification),
        ...current.filter(c=>campInfo(c).group==='open').map(winter),policies[1],...current.filter(c=>campInfo(c).group!=='open').map(winter),
        ...policies.slice(2),...admissions.filter(n=>!noticeInfo(n).active).map(notification)].slice(0,5).join('');
    } else if (topic==='招生政策') {
      href = policyUrl;
      content = policies.join('')+infoRow('指南','招生政策原文与历年时间对照表',policyUrl,'查看来源','slate');
    } else if (topic==='冬令营') {
      href = 'camps.html';
      content = current.slice(0,5).map(winter).join('') || '<p class="quiet">暂无未截止的冬令营，可查看历史项目。</p>';
    } else {
      href = 'admissions.html?fType='+encodeURIComponent(topic);
      const matches = admissions.filter(n=>n.type===topic);
      if (archive || !matches.length) content = '<p class="quiet">本站暂未收录 '+cohort+' 届已核实的'+topic+'通知。'+(matches.length?'以下为历年参考。':'')+'</p>';
      content += matches.slice(0,5).map(notification).join('');
      if (topic==='夏令营') content += infoRow('参考','历年夏令营报名条件与考核安排','my.html#summerHistory','查看记录','slate');
    }
    $('latestNotices').innerHTML = content;
    $('allUpdates').href = href;
    $('allUpdates').firstChild.textContent = topic==='综合' ? '招生资料' : '查看全部';
  }
  $('topics').addEventListener('click',e=>{
    const b = e.target.closest('button');
    if (!b) return;
    topic = b.textContent;
    for (const btn of $('topics').children) btn.setAttribute('aria-pressed',String(b===btn));
    renderFeed();
  });
  function refresh() {
    cohort = cycleState().archived ? cycle.next : cycle.published;
    $('season').textContent = cohort+' 届推免指南';
    renderDeadlines(); renderFeed();
  }
  refresh();
  window.addEventListener('campchange',refresh);
  window.addEventListener('pageshow',e=>{ if (e.persisted) renderDeadlines(); });
  window.addEventListener('storage',e=>{if(!e.key || [Schedule.key,'by_camp_plan'].includes(e.key)) renderDeadlines();});

  // 精选用于展示不同专业方向，未使用或模拟点击热度。
  const featured = ['清华大学','哈尔滨工业大学','西北工业大学','北京科技大学'];
  const directions = ['精选','材料科学与工程','焊接/连接','铸造/凝固','塑性成形/模具','增材制造','新能源'];
  const schoolDirections = s => [...s.subjects,...(s.tags || directionLabels(s.subjects))];
  const sets = directions.map((label,i)=>i ? schools.filter(s=>schoolDirections(s).includes(label)) :
    featured.map(n=>schools.find(s=>s.name===n)).filter(Boolean));
  $('directionTabs').innerHTML = directions.map((label,i)=>sets[i].length?
    '<button data-group="'+i+'" aria-pressed="'+(i===0)+'">'+label+'</button>':'').join('');
  function showSchools(i) {
    for (const t of $('directionTabs').children) t.setAttribute('aria-pressed',String(Number(t.dataset.group)===i));
    $('picks').innerHTML = sets[i].slice(0,4).map(s=>`<a class="panel school-link" href="${schoolUrl(s.name)}">
      <div><i>${icon('school',22)}</i><h3>${esc(s.name)}</h3></div>
      <p>${icon('pin',15)}${esc(s.region)}<span>${esc(s.level)}</span></p>
      <small>${esc((i ? [directions[i],...s.subjects.filter(x=>x!==directions[i])] : s.subjects).slice(0,2).join(' · '))}</small>
      <footer>查看院校详情 ${icon('arrow',16)}</footer></a>`).join('');
    const url = i===0 ? '' : (i===1 ? '?fKey=' : '?fDir=')+encodeURIComponent(directions[i]);
    document.querySelector('#explore .more').href='database.html'+url;
  }
  $('directionTabs').onclick=e=>{const b=e.target.closest('button'); if (b) showSchools(Number(b.dataset.group));};
  showSchools(0);

  const P = MY_PROFILE;
  if (P.tiers.some(t=>t.schools.length)) {
    $('profileSection').hidden=false;
    $('tierGrid').innerHTML = P.tiers.map(t=>`<div class="card tier-card">
      <h3><span class="badge ${t.cls}">${t.tier}</span> <small>${esc(t.desc)}</small></h3>
      ${t.schools.map(s=>`<div class="tier-school"><a href="${schoolUrl(s.name)}"><b>${esc(s.name)}</b></a>
      ${countMentors(s.name)?`<a class="mentor-chip" href="mentors.html?school=${encodeURIComponent(s.name)}">${countMentors(s.name)} 位导师 ↗</a>`:''}
      <p>${esc(s.reason)}</p></div>`).join('')}</div>`).join('');
  }
  $('policyBanner').innerHTML = '<dl class="home-policy-grid">'+policy.timelineCompare.map(x=>
    '<div><dt>'+esc(x.stage)+'</dt><dd>'+esc(x.now)+'</dd></div>').join('')+'</dl>';
  $('homeTimeline').innerHTML = D.timeline.map(t=>`<div class="timeline-item${t.now?' now-here':''}">
    <span class="t-stage">${esc(t.stage)}</span><span class="t-time">${esc(t.time)}</span><p>${esc(t.desc)}</p></div>`).join('');
  $('planLink').onclick=()=>{ $('planner').open=true; };
  $('stories').innerHTML = posts.slice(0,3).map(p=>`<a class="panel story" href="community.html?id=${encodeURIComponent(p.id)}">
    <span>${icon('book',17)} ${esc(p.tags.join(' · '))}</span><h3>${esc(p.title)}</h3>
    <p>${esc(p.summary)}</p><footer>阅读案例 ${icon('arrow',16)}</footer></a>`).join('');

  // 输入的是教务系统给出的课程绩点，无需猜测百分制换算表。
  const modal = $('gpaModal'), courses = $('courses');
  function addCourse() {
    const row = document.createElement('div');
    row.className = 'course-fields';
    row.innerHTML = '<input maxlength="40" placeholder="课程名称" aria-label="课程名称">'+
      '<input type="number" min="0" step="any" inputmode="decimal" aria-label="学分">'+
      '<input type="number" min="0" step="any" inputmode="decimal" aria-label="课程绩点">'+
      '<button aria-label="移除课程">×</button>';
    courses.append(row);
    return row;
  }
  function calculate() {
    let total=0, sum=0;
    for (const row of courses.children) {
      const [name,credit,point] = row.querySelectorAll('input');
      if (![name,credit,point].some(f=>f.value || !f.validity.valid)) continue;
      const c=credit.valueAsNumber, v=point.valueAsNumber;
      if (!(c>0 && v>=0 && Number.isFinite(sum+c*v) && Number.isFinite(total+c))) {
        $('gpaResult').textContent = '请补齐每门课的学分和绩点，学分必须大于 0，绩点不能为负。';
        return;
      }
      total+=c; sum+=c*v;
    }
    $('gpaResult').textContent = total?'总学分 '+Number(total.toFixed(3))+'　加权 GPA '+(sum/total).toFixed(3):'输入学分与绩点后自动计算';
  }
  function reset() { courses.replaceChildren(); addCourse(); addCourse(); calculate(); }
  reset();
  courses.oninput=calculate;
  courses.onclick=e=>{
    if (!e.target.closest('button')) return;
    e.target.closest('.course-fields').remove();
    if (!courses.children.length) addCourse();
    calculate();
  };
  $('addCourse').onclick=()=>addCourse().querySelector('input').focus();
  $('clearCourse').onclick=()=>{ if (![...courses.querySelectorAll('input')].some(el=>el.value) || confirm('清空本页的课程记录？')) reset(); };
  $('gpa').onclick=()=>modal.showModal();
  $('gpaClose').onclick=()=>modal.close();
  function fromHash(){
    if (location.hash==='#gpa' && !modal.open) modal.showModal();
    if (location.hash==='#planner') $('planner').open=true;
  }
  modal.onclose=()=>{if(location.hash==='#gpa') history.replaceState(null,'',location.href.split('#')[0]);};
  window.addEventListener('hashchange',fromHash); fromHash();
})();
