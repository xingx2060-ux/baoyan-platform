// 全站共用的资料状态、本机存储及无框架交互。
(() => {
  const D = window.SITE_DATA;
  const paths = {
    search:'M20.5 20.5 16 16 M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0Z',
    user:'M4.5 21v-2a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6v2 M16 6.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
    down:'m6 9 6 6 6-6', menu:'M3 6h18M3 12h18M3 18h18',
    arrow:'M4 12h16m-6-6 6 6-6 6', next:'m9 6 6 6-6 6', up:'M12 20V4M5 11l7-7 7 7',
    school:'m2 8 10-5 10 5v1H2zM5 12v6m5-6v6m4-6v6m5-6v6M3 21h18',
    news:'M4 21h14a3 3 0 0 0 3-3V4H7v14a2 2 0 0 1-4 0V8h4 M11 8h6m-6 4h6m-6 4h4',
    cap:'M1 9 12 4l11 5-11 5zM5 11v6q7 5 14 0v-6m3-1v6',
    book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
    calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M7 3v4m10-4v4M3 10h18M8 14h1m4 0h2m-7 3h3',
    calc:'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M8 6h8v3H8zM8 13h.2m3.8 0h.2m3.8 0h.2M8 17h.2m3.8 0h.2m3.8 0h.2',
    edit:'M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7M10 14l1-4 8-8 3 3-8 8-4 1Z',
    file:'M14 2H5v20h14V7zM14 2v5h5M9 12h6m-6 4h4',
    list:'M9 5h12M9 12h12M9 19h12M2 5l1.5 1.5L6 3M2 12l1.5 1.5L6 10M2 19l1.5 1.5L6 17',
    message:'M9 11h.1M13 11h.1M17 11h.1M21 11a9 9 0 0 1-13 8l-5 1 1-5a9 9 0 1 1 17-4Z',
    pin:'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
    bell:'M4 17q2-2 2-6V9a6 6 0 1 1 12 0v2q0 4 2 6H4zM10 20q2 3 4 0',
    target:'M20 11v1a9 9 0 1 1-8-9h1M16 12a4 4 0 1 1-4-4M12 12l6-6m0-4v4h4l-3 3h-4V5z',
    refresh:'M20 4v6h-6M4 20v-6h6M20 10a8 8 0 0 0-15-2m-1 6a8 8 0 0 0 15 2',
    layers:'m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
    snow:'M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3m-6 16 3-3 3 3M4 11l4-1-1-4M17 18l-1-4 4-1M4 13l4 1-1 4M17 6l-1 4 4 1',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5'
  };
  window.icon = (key,size=20) => '<svg class="ui-icon" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>';
  for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = icon(el.dataset.icon,el.dataset.size || 20);

  const toast = document.createElement('div');
  toast.className = 'save-toast';
  toast.setAttribute('role','status');
  toast.hidden = true;
  document.body.append(toast);
  let timer;
  window.notifyUser = message => {
    clearTimeout(timer);
    toast.hidden = false;
    toast.textContent = message;
    timer = setTimeout(() => { toast.hidden = true; }, 3800);
  };

  window.Local = {
    read(key, fallback = {}) {
      try {
        const data = JSON.parse(localStorage.getItem(key));
        return data && typeof data === 'object' && !Array.isArray(data) ? data : fallback;
      } catch { return fallback; }
    },
    write(key, value) {
      try {
        if (value == null) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        notifyUser('未能保存，请检查浏览器存储权限和剩余空间。');
        return false;
      }
    }
  };

  // 院校与导师共用一级方向。明确标注的标签优先于文本推断。
  window.directionRules = [
    ['塑性成形/模具', /塑性|模具|挤压|轧制|冲压|板料|锻造|锻压|拉深|板管成形|热成形|金属成形|^材料成[形型]$/],
    ['铸造/凝固', /铸|凝固|熔炼|定向生长/],
    ['焊接/连接', /焊|连接/],
    ['增材制造', /增材|3\s*D\s*打印|激光快速成形|激光熔覆|选区熔化/i],
    ['新能源', /电池|电极|储能|新能源|储氢|电解质|电催化|光伏|能源材料/],
    ['粉末冶金', /粉末|粉体|烧结/],
    ['热处理', /热处理|退火|淬火|相变/],
    ['复合材料', /复合|复材|增强体/],
    ['高分子材料', /聚合|高分子|树脂|橡胶|纤维/],
    ['表面工程', /涂层|涂镀|表面|腐蚀|再制造/],
    ['无机非金属', /无机非|陶瓷|玻璃|耐火|水泥/],
    ['半导体材料', /半导体|外延|超晶格|硅材料|芯片/],
    ['激光加工', /激光加工|激光焊|激光熔覆/],
    ['材料物理', /材料物理/],
    ['生物材料', /生物材料|生物医用/],
    ['膜材料', /膜材料/],
    ['电子材料', /电子材料|电子封装|光电/],
    ['磁性材料', /磁性|磁材/],
    ['金属材料', /合金|钢铁|钛|(?:^|[^非])金属|铝镁/]
  ];
  window.directionLabels = topics => {
    const matches = directionRules.filter(([,pattern])=>topics.some(topic=>pattern.test(topic)));
    return matches.length ? matches.map(([name])=>name) : ['其他材料方向'];
  };

  window.noticeInfo = n => {
    const archived = cycleState().archived;
    if (!n.verified) return {text:'时间待核实', date:'', days:null, active:false, cls:'badge-gray'};
    const st = deadlineStatus(n.deadline,n.deadlineTime);
    const date = [n.deadline,n.deadlineTime].filter(Boolean).join(' ');
    const active = !archived && st.days >= 0;
    return { ...st, date, active, text:archived ? '历史档案' : st.text,
      cls:archived ? 'badge-gray' : st.cls };
  };

  const campLabels = {open:'可按要求申请', check:'投前需确认', closed:'已截止', later:'往年参考', unknown:'时间待核实'};
  window.campInfo = c => {
    const st = deadlineStatus(c.due, c.deadline);
    const uncertain = c.sourcePending || !/^https:\/\/[^/]+\.(edu|cas|ac)\.cn\//i.test(c.url || '') || /ihep\.cas\.cn\/edu\/bks\/xly\/|gs\.imr\.ac\.cn\/zs\/kysj\//.test(c.url || '');
    let group = 'unknown';
    if (c.tag === '往年参考') group = 'later';
    else if (c.tag === '已截止' || st.text === '已截止') group = 'closed';
    else if (c.tag === '已发布' && st.days >= 0) group = c.fit === '可报' && !uncertain && !(c.deadlineLabel && st.days === 0) ? 'open' : 'check';
    const summary = campLabels[group]+' · '+(uncertain ? '时间待核实' : (c.deadline || '时间待核实'));
    return {group, label:campLabels[group], summary, live:group === 'open' || group === 'check', uncertain,
      apply:group === 'open' && /^https?:\/\//i.test(c.applyUrl || ''), st};
  };
  window.campKey = c => c.id || [c.unit,c.name,c.due || c.deadline].join('|');
  window.campHref = c => 'camps.html?id=' + encodeURIComponent(campKey(c));
  window.campProgress = () => {
    const state = Local.read('by_camp_plan');
    const camps = (D.policy?.camps || []).filter(c => c.kind !== 'other');
    // 旧版以单位为键。仅在唯一匹配时映射，不覆盖已保存的项目进度。
    for (const c of camps) {
      if (Object.hasOwn(state,c.unit) && camps.filter(x => x.unit === c.unit).length === 1) {
        state[campKey(c)] ??= state[c.unit];
        delete state[c.unit];
      }
    }
    return state;
  };
  window.setQuery = patch => {
    const url = new URL(location.href);
    for (const [key,value] of Object.entries(patch)) {
      if (value === '' || value == null) url.searchParams.delete(key);
      else url.searchParams.set(key,value);
    }
    if (url.href !== location.href) {
      try { history.replaceState(history.state, '', url); } catch { /* 本地文件预览 */ }
    }
  };
  window.showTarget = el => {
    if (!el) { notifyUser('未找到这条资料，请重新搜索。'); return; }
    el.classList.add('target-record');
    requestAnimationFrame(() => el.scrollIntoView({block:'center',behavior:'instant'}));
  };

  // 筛选条件随链接保留，页码变化不会重置其他条件。
  window.listView = (root, fields, onChange, size = 20) => {
    const params = new URLSearchParams(location.search);
    const bar = document.createElement('nav');
    bar.className = 'list-pages';
    bar.setAttribute('aria-label','列表翻页');
    root.after(bar);
    let page = Math.max(1,parseInt(params.get('page'),10) || 1);
    const controls = fields.map(id => document.getElementById(id));
    function sync() {
      const state = Object.fromEntries(controls.map(el => [el.id,el.value === el.options?.[0]?.value ? '' : el.value]));
      setQuery({...state,page:page > 1 ? page : '', id:''});
    }
    function reset() { page = 1; sync(); onChange(); }
    for (const el of controls) {
      if (params.has(el.id) && (!el.options || [...el.options].some(o => o.value === params.get(el.id)))) el.value = params.get(el.id);
      el.addEventListener(el.options ? 'change' : 'input', e => { if (!e.isComposing) reset(); });
    }
    bar.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      page += Number(b.dataset.step);
      sync(); onChange();
      root.scrollIntoView({block:'start',behavior:'instant'});
      root.tabIndex = -1;
      root.focus({preventScroll:true});
    });
    return { reset, slice(items, target = -1) {
      const total = Math.max(1,Math.ceil(items.length / size));
      if (target >= 0) page = Math.floor(target / size) + 1;
      page = Math.min(page,total);
      bar.hidden = total === 1;
      bar.innerHTML = `<button class="btn btn-ghost btn-sm" data-step="-1" ${page<=1?'disabled':''}>上一页</button>
        <span role="status">第 ${page} / ${total} 页</span>
        <button class="btn btn-ghost btn-sm" data-step="1" ${page>=total?'disabled':''}>下一页</button>`;
      return items.slice((page-1)*size,page*size);
    }};
  };

  window.copyContent = async (button,source) => {
    let ok = false;
    try { await navigator.clipboard.writeText(source.textContent); ok = true; }
    catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const sel = window.getSelection();
      sel.removeAllRanges(); sel.addRange(range);
      try { ok = document.execCommand('copy'); } catch {}
      if (ok) sel.removeAllRanges();
    }
    button.dataset.normal ||= button.textContent;
    button.textContent = ok ? '已复制' : '请手动复制';
    if (!ok) notifyUser('自动复制失败，已选中文本，请手动复制。');
    clearTimeout(button.copyTimer);
    button.copyTimer = setTimeout(() => { button.textContent = button.dataset.normal; },1800);
  };

  // 每个对话框只保存自己的触发点，关闭后恢复键盘焦点。
  for (const mask of document.querySelectorAll('.modal-mask, .drawer-mask')) {
    const dialog = mask.firstElementChild;
    dialog.setAttribute('role','dialog');
    dialog.setAttribute('aria-modal','true');
    dialog.setAttribute('aria-label',({drawerMask:'院校详情',cmpMask:'院校对比',modalMask:'经验全文'})[mask.id] || '详情');
    let trigger;
    new MutationObserver(() => {
      if (mask.classList.contains('show')) {
        trigger = document.activeElement;
        mask.scrollTop = dialog.scrollTop = 0;
        dialog.querySelector('button')?.focus({preventScroll:true});
      } else trigger?.focus({preventScroll:true});
    }).observe(mask,{attributes:true,attributeFilter:['class']});
    mask.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const els = [...dialog.querySelectorAll('button:not(:disabled),a[href],input,select,summary')].filter(el => el.offsetWidth);
      const start = els[0], end = els.at(-1);
      if (document.activeElement === (e.shiftKey ? start : end)) {
        e.preventDefault(); (e.shiftKey ? end : start)?.focus();
      }
    });
  }
})();
