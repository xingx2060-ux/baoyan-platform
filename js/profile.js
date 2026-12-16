// 档案由使用者填写。公开资源不包含个人成绩、选校或获奖情况。
(() => {
  const profile = Local.read('by_profile');
  const targets = profile.targets || {};
  const tiers = Local.read('by_tier');
  const defs = [
    {key:'冲',cls:'badge-red',desc:'目标较高，重点准备研究经历'},
    {key:'稳',cls:'badge-orange',desc:'与方向、申请条件较匹配'},
    {key:'保',cls:'badge-green',desc:'愿意就读的备选院校'}
  ];
  const names = [...new Set([...(Local.read('by_favs').schools || []), ...Object.keys(targets)])];
  window.tierSource = name => targets[name]?.tier && !tiers[name] ? '原建议' : '志愿梯度';
  window.schoolTier = name => {
    const tier = tiers[name] || targets[name]?.tier;
    return defs.some(d => d.key === tier) ? tier : '';
  };
  window.MY_PROFILE = {
    ...profile,
    tierDefs:defs,
    tiers:defs.map(d => ({ ...d, tier:d.key, schools:names.filter(n => schoolTier(n) === d.key)
      .map(name => ({name, reason:!tiers[name] && targets[name]?.reason ? '原档案建议 · '+targets[name].reason : '查看院校详情与导师方向'})) })),
    roadmap: (SITE_DATA.timeline || []).map(t => ({title:t.time,stage:t.stage,items:[t.desc]})),
    priority: [
      ['资格','确认本校当届推荐条件','核对学业排名、英语成绩、成果认定时间及名额。'],
      ['选校','确定目标院系和方向','收藏院校，对照研究方向与申请要求设置志愿梯度。'],
      ['申请','逐项核对来源与截止时间','区分当届通知和历史资料。提交前确认接收单位、材料及入口。'],
      ['材料','整理证明和个人陈述','记录推荐信、盖章材料与投递进度，保存回执。']
    ].map(([tag,act,why],i) => ({rank:i+1,tag,act,why,cls:'badge-blue'}))
  };
  const form = document.getElementById('profileForm');
  if (!form) return;
  const keys = ['school','year','major','direction'];
  for (const k of keys) form.elements[k].value = profile[k] || '';
  form.addEventListener('submit', e => {
    e.preventDefault();
    const next = Object.fromEntries(keys.map(k => [k,form.elements[k].value.trim()]));
    for (const k of ['targets','pastRoadmap','pastPriority']) if (profile[k]) next[k] = profile[k];
    if (Local.write('by_profile',next)) {
      document.getElementById('profileStatus').textContent = '档案已保存到本机。';
      window.refreshProfile?.(next);
    }
  });
  document.getElementById('clearProfile').onclick = () => {
    if (!confirm('清除本机档案和导入的推荐列表？收藏、手动梯度和计分方案会保留。')) return;
    if (Local.write('by_profile',null)) location.reload();
  };
})();
