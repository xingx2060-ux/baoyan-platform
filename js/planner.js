(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const {key,list,remaining,remind,today,validItem,catalog} = Schedule;
  const schools = SITE_DATA.policy2028;
  const pad = n => String(n).padStart(2,'0');
  const dateLabel = d => Number(d.slice(5,7))+' 月 '+Number(d.slice(8))+' 日';
  const params = new URLSearchParams(location.search);
  let month = today().slice(0,7);
  let day = '';
  let scope = 'upcoming';
  let editing = '';
  let policy = params.get('policy') || schools.find(s=>s.school===MY_PROFILE.school)?.id || schools[0]?.id;
  const original = (url,label) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
  const action = (act,text) => `<button type="button" data-action="${act}">${text}</button>`;

  function save(id, value) {
    const items = Local.read(key);
    if (value === null) delete items[id];
    else {
      if (!validItem(id,value)) return false;
      items[id] = value;
    }
    if (!Local.write(key,Object.keys(items).length ? items : null)) return false;
    render();
    showPolicy();
    return true;
  }

  function showPolicy() {
    const keyword = $('policyQuery').value.trim();
    const matches = schools.filter(s=>matchesMentorQuery(keyword,policySearchText(s)));
    const entry = matches.find(s=>s.id===policy) || matches[0];
    $('policyCount').textContent = matches.length + ' 条校院通知 · 点击切换';
    $('policySchools').innerHTML = matches.map(s=>`<button type="button" data-school="${s.id}" aria-pressed="${s===entry}">${esc(s.school)}${icon('next',15)}</button>`).join('');
    const selected = $('policySchools').querySelector('[aria-pressed="true"]');
    if (selected) {
      const parent = $('policySchools');
      const box = selected.getBoundingClientRect(), panel = parent.getBoundingClientRect();
      if (box.left < panel.left || box.right > panel.right) parent.scrollLeft += box.left - panel.left;
      if (box.top < panel.top || box.bottom > panel.bottom) parent.scrollTop += box.top - panel.top;
    }
    const box = $('policyDetails');
    if (!entry) {
      box.innerHTML = '<h3>暂未收录匹配的校院通知</h3><p>请向本科院校教务处和所在学院核实认定日期。未收录不代表没有调整。</p>'+action('reset','查看全部通知')+action('review','安排一次核对');
      return;
    }
    const saved = Local.read(key);
    const fields = [['time','校内安排',entry.timing],['book','外语成绩',entry.english],['file','科研与竞赛',entry.merit],['list','课程与体测',entry.other]];
    box.innerHTML = `<div class="policy-title"><h3>${esc(entry.school)}</h3>${original(entry.url,'查看原文')}</div>
      <p class="policy-unit">${esc(entry.unit)}</p>
      <dl>${fields.map(([symbol,label,text])=>`<div><dt>${icon(symbol,17)}${label}</dt><dd>${esc(text || '本条通知未说明，请查当届实施细则。')}</dd></div>`).join('')}</dl>
      ${entry.deadlines.map(d=>{
        const id = 'policy-'+d.id;
        const added = !!saved[id];
        const expired = deadlineStatus(d.date).days<0;
        return `<div class="policy-point"><strong>${esc(d.title)} · ${esc(d.date)}</strong>
          ${added ? '<a href="#countdown" data-show="'+id+'">已添加 · 查看日历 →</a>' : expired ? '已截止' : '<button type="button" data-save="'+id+'">＋ 加入日历</button>'}</div>`;
      }).join('')}
      <footer><span>${esc(entry.source)} · ${esc(entry.checkedAt)} 核对</span>
        <button type="button" data-review="${entry.id}">设置核对提醒</button></footer>`;
  }
  $('policyQuery').oninput = () => {
    showPolicy();
    const active = $('policySchools').querySelector('[aria-pressed="true"]');
    if (active) {
      policy = active.dataset.school;
      setQuery({policy});
    }
  };
  $('policySchools').onclick = e => {
    const id = e.target.closest('[data-school]')?.dataset.school;
    if (!id) return;
    policy = id;
    setQuery({policy:id});
    showPolicy();
    $('policySchools').querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  };
  $('policyDetails').onclick = e => {
    const button = e.target.closest('button,a');
    if (!button) return;
    const {save:id,review,action,show} = button.dataset;
    if (show) locate(show);
    if (id && catalog.has(id) && save(id,{done:false})) {
      locate(id);
      notifyUser('校院认定日期已加入我的日程。');
    }
    if (review || action==='review') {
      const s = schools.find(x=>x.id===review);
      openForm('核对'+(s?.school || '本校')+'推免英语及成果认定要求');
    }
    if (action==='reset') {
      $('policyQuery').value = '';
      showPolicy();
      $('policyQuery').focus();
    }
  };

  function calendar(events) {
    const [year,number] = month.split('-').map(Number);
    const start = (new Date(Date.UTC(year,number-1,1)).getUTCDay()+6)%7;
    const length = new Date(Date.UTC(year,number,0)).getUTCDate();
    const marks = new Map();
    for (const x of events) {
      if (x.done || !x.date.startsWith(month)) continue;
      if (!marks.has(x.date)) marks.set(x.date,[]);
      marks.get(x.date).push(x);
    }
    $('planMonth').textContent = year+' 年 '+number+' 月';
    const current = today();
    let html = [...'一二三四五六日'].map(s=>'<span>'+s+'</span>').join('')+'<span></span>'.repeat(start);
    for (let i=1;i<=length;i++) {
      const d = month+'-'+pad(i);
      const items = marks.get(d) || [];
      html += `<button type="button" data-day="${d}" aria-label="${d}，${items.length} 项" aria-pressed="${day===d}"
        ${d===current ? 'aria-current="date"' : ''}>${i}
        <i>${items.some(x=>x.mine)?'<b></b>':''}${items.some(x=>!x.mine)?'<b class="project"></b>':''}</i></button>`;
    }
    $('monthGrid').innerHTML = html;
    document.querySelector('[data-step="-1"]').disabled = month==='2000-01';
    document.querySelector('[data-step="1"]').disabled = month==='2100-12';
  }
  $('monthGrid').onclick = e => {
    const d = e.target.closest('[data-day]')?.dataset.day;
    if (!d) return;
    day = day===d ? '' : d;
    render();
    $('monthGrid').querySelector('[data-day="'+d+'"]').focus({preventScroll:true});
  };
  document.querySelector('.month-nav').onclick = e => {
    const move = e.target.closest('button')?.dataset.step;
    if (move===undefined) return;
    const [y,m] = month.split('-').map(Number);
    day = move==='0' ? today() : '';
    month = day ? day.slice(0,7) : new Date(Date.UTC(y,m-1+Number(move),1)).toISOString().slice(0,7);
    render();
  };
  document.querySelector('.plan-views').onclick = e => {
    if (!e.target.dataset.scope) return;
    scope = e.target.dataset.scope;
    day = '';
    render();
  };
  $('planDay').onclick = () => { day=''; render(); };

  function entryHTML(x) {
    const urgent = x.days<=3 && !x.done;
    const note = x.before ? ' 前' : x.time ? ' · '+x.time : '';
    const title = x.href ? '<a href="'+esc(x.href)+'">'+esc(x.title)+'</a>' : esc(x.title);
    return `<article data-event="${esc(x.id)}" class="plan-entry${x.done?' completed':''}">
      <button type="button" data-action="locate" aria-label="定位到 ${x.date}"><b>${x.date.slice(-2)}</b>${Number(x.date.slice(5,7))}月</button>
      <div class="event-info"><div><span>${esc(x.kind)}</span> ${x.date}${note} ${x.url ? original(x.url,'原文') : ''}</div>
        <h3>${title}</h3>${x.id.startsWith('policy-')?'<small>'+esc(x.detail)+'</small>':''}</div>
      <div class="event-actions"><strong class="${urgent?'urgent':remind(x)?'reminder':''}">${remind(x)?icon('bell',14):''}${remaining(x)}</strong>
        <div>${x.mine ? action('toggle',x.done?'撤销完成':'完成')+(x.personal ? action('edit','编辑') : '')+action('remove',x.personal?'删除':'移除') : action('track','＋ 加入日历')}</div></div>
      </article>`;
  }
  function render() {
    const all = list();
    calendar(all);
    const mine = all.filter(x=>x.mine && !x.done);
    const active = mine.filter(x=>x.days>=0);
    const upcoming = all.filter(x=>!x.done && x.days>=0);
    const done = all.filter(x=>x.done);
    const filtered = day ? all.filter(x=>x.date===day) : {upcoming,mine,done}[scope];
    for (const b of document.querySelectorAll('[data-scope]')) {
      b.setAttribute('aria-pressed',String(!day && scope===b.dataset.scope));
    }
    $('planDay').hidden = !day;
    $('planDay').innerHTML = day ? action('all',dateLabel(day)+' · 查看全部 ×') : '';
    const grid = $('countdownGrid');
    grid.innerHTML = filtered.map(entryHTML).join('') ||
      `<div class="empty-plan">${icon('calendar',32)}<p>${day?'当天没有日程':scope==='done'?'暂无已完成的任务':scope==='mine'?'还没有待办，添加个人任务或关注项目截止日期。':'暂无待到期的日程'}</p>
        ${scope==='done'&&!day?'':action('add','＋ 添加任务')}</div>`;
    $('planExport').disabled = !active.length;
    $('planExport').title = active.length ? '导出 '+active.length+' 项未到期的个人日程' : '请先添加任务或将项目加入日历';
    const late = mine.length-active.length;
    const due = active.filter(remind).length;
    $('planHint').innerHTML = `<span>我的待办 <b>${mine.length}</b> 项 · ${due} 项提醒${late?' · '+late+' 项已过期':''}</span>`+
      (active.length ? '可导出 '+active.length+' 项' : '加入日历后可导出');
  }
  function locate(id) {
    const x = list().find(item=>item.id===id);
    if (!x) return;
    month = x.date.slice(0,7);
    day = x.date;
    render();
    $('countdownGrid').scrollTop = 0;
  }
  function openForm(title='',item=null) {
    editing = item?.id || '';
    $('planTitle').textContent = editing?'编辑个人任务':'添加个人任务';
    $('planName').value = title.slice(0,80);
    $('planDate').value = item?.date || day || '';
    $('planTime').value = item?.time || '';
    $('planError').textContent = '';
    $('planDialog').showModal();
    $(title?'planDate':'planName').focus();
  }
  $('countdownGrid').onclick = e => {
    const act = e.target.closest('[data-action]')?.dataset.action;
    if (!act) return;
    if (act==='add') return openForm();
    const id = e.target.closest('[data-event]').dataset.event;
    const x = list().find(entry=>entry.id===id);
    if (!x) return render();
    if (act==='edit') return openForm(x.title,x);
    if (act==='locate') return locate(id);
    if (act==='track' && save(id,{done:false})) notifyUser('已加入我的日程，可导出到系统日历。');
    if (act==='remove' && confirm('从我的日程移除“'+x.title+'”？')) save(id,null);
    if (act==='toggle') {
      const prior = Local.read(key)[id];
      if (prior && save(id,{...prior,done:!prior.done})) notifyUser(prior.done?'已恢复待办。':'已完成，可在「已完成」中撤销。');
    }
  };
  $('planCancel').onclick = () => $('planDialog').close();
  $('planAdd').onclick = () => openForm();
  $('planForm').onsubmit = e => {
    e.preventDefault();
    const id = editing || 'task-'+crypto.getRandomValues(new Uint32Array(3)).join('-');
    const task = {title:$('planName').value.trim(),date:$('planDate').value,time:$('planTime').value,done:Local.read(key)[id]?.done || false};
    if (!task.title) return $('planError').textContent = '请输入任务名称。';
    if (!validItem(id,task)) return $('planError').textContent = '请检查日期和时间。';
    if (deadlineStatus(task.date,task.time).days<0 && !task.done) return $('planError').textContent = '该时间已过，请选择未来的日期或时刻。';
    if (!save(id,task)) return $('planError').textContent = '未保存，请检查浏览器存储权限。';
    $('planDialog').close();
    scope = task.done ? 'done' : 'mine';
    locate(id);
    location.hash = 'countdown';
    notifyUser('已保存至申请日历。');
  };
  $('planExport').onclick = () => {
    const events = list().filter(x=>x.mine && !x.done && x.days>=0);
    if (!events.length) return render();
    const download = document.createElement('a');
    download.href = URL.createObjectURL(new Blob([planCalendar(events)],{type:'text/calendar;charset=utf-8'}));
    download.download = '推免申请日程-'+today()+'.ics';
    download.click();
    setTimeout(()=>URL.revokeObjectURL(download.href),2000);
    notifyUser('已导出 '+events.length+' 项日程，请导入系统日历并检查提醒。');
  };
  function contacts() {
    const saved = Local.read('by_magnet');
    const states = Object.values(saved);
    $('followSummary').innerHTML = `<span>${icon('message',19)}<b>导师与团队</b></span>
      <span>${states.filter(x=>x==='待联系').length} 待联系</span><span>${states.filter(x=>x==='已发信').length} 已发信</span>
      <span>${states.filter(x=>['已回复','已约面试'].includes(x)).length} 已回复或约面试</span>
      <a href="mentors.html#myContacts">管理跟进 ${icon('next',15)}</a>`;
    return saved;
  }
  render();
  showPolicy();
  const saved = contacts();
  const follow = params.get('follow');
  if (follow) {
    setQuery({follow:''});
    if (Object.hasOwn(saved,follow)) {
      const label = follow.startsWith('t:') ? follow.slice(2).replace('|',' · ') : SITE_DATA.mentorGroups.find(g=>g.id===follow)?.platform;
      if (label) openForm('跟进联系 · '+label);
    }
  }
  function refresh() { render(); showPolicy(); contacts(); }
  window.addEventListener('storage',e=>{ if (!e.key || [key,'by_magnet','by_camp_plan'].includes(e.key)) refresh(); });
  window.addEventListener('pageshow',e=>{ if (e.persisted) refresh(); });
  window.addEventListener('campchange',refresh);
  window.addEventListener('hashchange',()=>{ if (location.hash.startsWith('#policy')) showPolicy(); });
  $('tab-policy').addEventListener('click',showPolicy);
})();
