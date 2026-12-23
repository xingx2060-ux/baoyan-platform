// 仅处理本应用已知类别。每次恢复都先验证整份文件，按类别覆盖。
(() => {
  const $ = id => document.getElementById(id);
  const labels = {
    by_profile:'个人档案', by_score:'试算参数', by_a3_v2:'A3', by_a2gate:'资格门槛',
    by_favs:'收藏', by_checklist:'材料清单', by_tier:'志愿梯度', by_quiz:'题库进度',
    by_camp_plan:'冬令营进度', by_magnet:'联系清单', by_lit_check:'文献勾选', by_schedule:'申请日历'
  };
  const record = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const string = x => typeof x === 'string';
  const strings = x => Array.isArray(x) && x.every(v => string(v) && v.length > 0 && !/^[=+\-@\t\r\n]/.test(v));
  const tier = v => ['冲','稳','保'].includes(v);
  const flags = x => Object.values(x).every(v=>typeof v === 'boolean');
  const valid = {
    by_schedule: x => Object.entries(x).every(([id,v])=>Schedule.validItem(id,v)),
    by_favs: x => strings(x.schools) && strings(x.notices),
    by_quiz: x => strings(x.known) && strings(x.wrong) && !x.known.some(k=>x.wrong.includes(k)),
    by_checklist:flags, by_lit_check:flags, by_a2gate:flags,
    by_tier:x => Object.values(x).every(tier),
    by_camp_plan:x => Object.values(x).every(v=>[0,1,2,3].includes(v)),
    by_magnet:x => Object.values(x).every(string),
    by_profile:x => ['school','year','major','direction'].every(k=>x[k]==null || string(x[k])) &&
      ['pastRoadmap','pastPriority'].every(k=>x[k]==null || (Array.isArray(x[k]) && x[k].every(string))) &&
      (!x.targets || (record(x.targets) && Object.values(x.targets).every(t=>record(t) && tier(t.tier) && string(t.reason)))),
    by_score:x => Object.entries(x).every(([k,v]) => {
      const input = [...document.querySelectorAll('#a2Form [data-k],#a2Form input[id]:not(#qA3)')].find(f => (f.dataset.k || f.id) === k);
      if (!input || !(string(v) || Number.isFinite(v))) return false;
      const copy = input.cloneNode(true);
      copy.value = String(v);
      return copy.value === String(v) && copy.validity.valid;
    }),
    by_a3_v2:x => Number.isInteger(x.rank) && x.rank >= 1 && x.rank <= 7 && Number.isInteger(x.level) &&
      (x.comp === 'none' || SITE_DATA.a3Rule.competitions.some(c=>c.key===x.comp && c.levels[x.level]))
  };
  function say(msg,cls='') {
    $('backupStatus').textContent = msg;
    $('backupStatus').className = 'backup-status ' + cls;
  }
  function load() {
    const data = {};
    for (const k of Object.keys(labels)) {
      const raw = localStorage.getItem(k);
      if (raw !== null) data[k] = JSON.parse(raw);
    }
    return data;
  }
  function describe(data) {
    return Object.entries(data).map(([key,v]) => {
      const count = key==='by_favs' ? v.schools.length+v.notices.length :
        key==='by_quiz' ? v.known.length+v.wrong.length :
        ['by_profile','by_score','by_a3_v2'].includes(key) ? 1 : Object.values(v).filter(Boolean).length;
      return labels[key]+' '+count;
    }).join(' · ') || '暂无已保存的数据';
  }
  function refresh() {
    try { say(describe(load())); }
    catch { say('无法读取本机数据，请检查存储权限或备份文件。','err'); }
  }
  refresh();
  $('tab-backup')?.addEventListener('click',refresh);
  window.addEventListener('hashchange',refresh);
  $('btnExportAll').onclick = () => {
    try {
      const data = load();
      if (!Object.keys(data).length) return say('暂无可导出的记录。');
      const dump = {app:'保研直通车',version:2,exportedAt:new Date().toISOString(),data};
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([JSON.stringify(dump,null,2)],{type:'application/json'}));
      link.download = '保研直通车备份-'+dump.exportedAt.slice(0,10)+'.json';
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),1000);
      say('已生成备份，包含 '+describe(data),'ok');
    } catch { say('导出失败，请检查本机存储。','err'); }
  };
  function commit(data) {
    const before = new Map();
    try {
      for (const key of Object.keys(data)) before.set(key,localStorage.getItem(key));
      for (const [k,v] of Object.entries(data)) {
        if (v === null) localStorage.removeItem(k);
        else localStorage.setItem(k,JSON.stringify(v));
      }
    } catch {
      let restored = true;
      for (const [k,v] of [...before].reverse()) {
        try {
          if (localStorage.getItem(k) === v) continue;
          if (v === null) localStorage.removeItem(k);
          else localStorage.setItem(k,v);
        } catch { restored = false; }
      }
      say(restored?'操作失败，原记录已保留。请检查存储权限与容量。':'未能完整恢复，请检查本机数据并使用此前的备份。','err');
      return;
    }
    location.reload();
  }
  $('importFile').onchange = async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dump = JSON.parse(await file.text());
      if (dump?.app !== '保研直通车' || ![1,2].includes(dump.version) || !record(dump.data)) throw Error();
      const entries = Object.entries(dump.data).filter(([k])=>Object.hasOwn(labels,k));
      if (!entries.length || entries.some(([k,x])=>!record(x) || !valid[k](x))) throw Error();
      const data = Object.fromEntries(entries);
      const extra = entries.length !== Object.keys(dump.data).length ? '\n无法识别的类别将跳过。':'';
      if (confirm('导入以下记录，同类别数据将被覆盖，其他记录保留。\n'+describe(data)+extra+'\n确定继续？')) commit(data);
    } catch { say('备份格式、版本或内容不正确，未写入任何记录。','err'); }
  };
  $('btnWipe').onclick = () => {
    if (confirm('清空本机的档案、试算、收藏、进度及其他本站记录？无法撤销，建议先导出备份。')) {
      commit(Object.fromEntries(Object.keys(labels).map(k=>[k,null])));
    }
  };
})();
