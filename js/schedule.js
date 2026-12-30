// 首页、申请日历和备份共用。官方记录只保存 ID，日期和出处始终从当前公告数据取值。
(() => {
  'use strict';
  const data = window.SITE_DATA;
  const key = 'by_schedule';
  const today = () => new Date(Date.now() + 8 * 3600000).toISOString().slice(0,10);
  const catalog = new Map();
  function validDate(s) {
    if (typeof s !== 'string' || !/^(20\d\d|2100)-\d\d-\d\d$/.test(s)) return false;
    const date = new Date(s + 'T00:00:00Z');
    return Number.isFinite(+date) && date.toISOString().slice(0,10) === s;
  }
  function register(entry) {
    if (validDate(entry.date)) catalog.set(entry.id,entry);
  }
  for (const school of data.policy2028) {
    for (const point of school.deadlines) {
      register({id:'policy-'+point.id, date:point.date, time:'', title:school.school+' · '+point.title,
        detail:school.unit, url:school.url, kind:'校内认定', href:'my.html?policy='+school.id+'#policy'});
    }
  }
  for (const c of data.policy.camps) {
    if (c.kind==='other' || c.tag !== '已发布' || campInfo(c).uncertain || !c.url) continue;
    register({id:'camp-'+c.id, date:c.due, time:c.deadline?.match(/\b\d\d:\d\d\b/)?.[0] || '',
      title:c.unit, before:c.deadlineLabel, detail:[c.name,c.deadlineLabel].filter(Boolean).join(' · '), url:c.url, kind:'冬令营', href:campHref(c), campId:campKey(c)});
  }
  for (const n of data.notices) {
    if (!n.verified || !n.url || cycleState().archived) continue;
    register({id:'notice-'+n.id, date:n.deadline, time:n.deadlineTime || '', title:n.school+' · '+n.title,
      detail:n.college, url:n.url, kind:n.type, href:'admissions.html?id='+encodeURIComponent(n.id)});
  }
  const personal = id => /^task-[\da-z-]{1,60}$/.test(id);
  function validItem(id, item) {
    if (!item || Array.isArray(item) || typeof item.done !== 'boolean') return false;
    if (!personal(id)) return catalog.has(id) && Object.keys(item).length === 1;
    return typeof item.title === 'string' && item.title.trim().length > 0 && item.title.length <= 80 &&
      validDate(item.date) && typeof item.time === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$|^$/.test(item.time) &&
      Object.keys(item).every(k=>['title','time','date','done'].includes(k));
  }
  function list() {
    const saved = Local.read(key);
    const progress = campProgress();
    const result = [];
    for (const id of new Set([...catalog.keys(),...Object.keys(saved)])) {
      const item = saved[id];
      const mine = validItem(id,item);
      const event = catalog.get(id);
      if (!mine && (!event || id.startsWith('policy-') || progress[event.campId] >= 2)) continue;
      const x = event || {title:item.title,date:item.date,time:item.time,id,kind:'个人任务',detail:'个人准备计划'};
      const days = deadlineStatus(x.date,x.time).days;
      if (!mine && days < 0) continue;
      result.push({...x, personal:!event, mine, done:mine && item.done, days});
    }
    return result.sort((a,b)=>a.date.localeCompare(b.date) || (a.time||'24:00').localeCompare(b.time||'24:00') || Number(b.mine)-Number(a.mine));
  }
  const remind = event => event.mine && !event.done && [30,7,3,1,0].includes(event.days);
  function remaining(x) {
    if (x.done) return '已完成';
    if (x.days < 0) return x.personal ? '已逾期' : '已截止';
    if (x.days === 0) return '今天';
    return x.days === 1 ? '明天' : '剩 '+x.days+' 天';
  }
  window.Schedule = {key,catalog,list,remind,remaining,validItem,today};
})();
