(() => {
  'use strict';
  const data = window.SITE_DATA;
  const byId = id => document.getElementById(id);
  const esc = window.esc;
  const query = new URLSearchParams(location.search);
  const pageSize = 8;
  const mentors = [];
  for (const [school, detail] of Object.entries(data.schoolExtra)) {
    for (const person of detail.mentors || []) {
      const tags = mentorTags(person);
      const searchable = mentorText(school,person,false) + ' ' + voiceText(person);
      mentors.push({...person, school, tags, searchable, papers:person.papers || [], id: 't:' + school + '|' + person.name});
    }
  }
  // 首屏兼顾不同研究方向和单位，随后优先展示已收录论文及已核对的档案。
  const featured = ['林鑫','韩先洪','刘少武','李小强','黄成鹏','孙刚','张会良','周成双'];
  function order(person) {
    if (!person.checkedAt) return featured.length + 2;
    const position = featured.indexOf(person.name);
    return position < 0 ? featured.length + (person.papers.length ? 0 : 1) : position;
  }
  mentors.sort((a,b) => order(a) - order(b));
  const peopleById = new Map(mentors.map(person => [person.id, person]));
  const groupById = new Map(data.mentorGroups.map(group => [group.id, group]));
  const papers = mentors.flatMap(m => m.papers);
  const distinct = items => new Set(items.map(p => p.title.toLowerCase().replace(/\s/g,''))).size;
  const latestBatch = mentors.reduce((date,m) => m.facultyAddedAt > date ? m.facultyAddedAt : date, '');
  const latestResearch = mentors.reduce((date,m) => m.researchAt > date ? m.researchAt : date, '');
  const additions = mentors.filter(m => m.researchAt === latestResearch);
  const reviewed = mentors.filter(m => m.papers.length);
  const withVoices = mentors.filter(m => m.voices?.length);
  const voiceCount = withVoices.reduce((count,m) => count + m.voices.length,0);
  byId('mVoices').options[1].text = '有学生评价（' + withVoices.length + ' 位）';
  byId('mVoices').options[2].text = '仅看具名评价（' + withVoices.filter(m=>m.voices.some(v=>v.student)).length + ' 位）';
  byId('voiceScope').textContent = `全库收录 ${withVoices.length} 位导师的 ${voiceCount} 条学生评价。资料来自校方公开报道和校友文章，可能偏向正面案例。日期为网页发布日期，个人经历不代表全组或当前情况。`;
  const schools = [...new Set(mentors.map(m => m.school))].sort((a,b) => a.localeCompare(b,'zh-CN'));
  byId('mLibTotal').innerHTML = [
    [mentors.length,'份师资档案'],[schools.length,'所院校及研究所'],[distinct(papers),'篇论文']
  ].map(([n,label]) => `<span><b>${n.toLocaleString('zh-CN')}</b> ${label}</span>`).join('');
  byId('reviewSummary').textContent = `${latestResearch} 为 ${additions.length} 位补充论文 · ${reviewed.length} 位附论文 · ${mentors.filter(m => m.project).length} 位附项目 · ${mentors.filter(m => m.email).length} 个邮箱`;

  function addOptions(select, options) {
    for (const value of options) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    }
  }
  function refreshUnits(selected = '') {
    const school = byId('mSchool').value;
    const people = school ? mentors.filter(m => m.school === school) : mentors;
    const select = byId('mUnit');
    select.replaceChildren(new Option('全部院系及机构',''));
    for (const [unit,count] of mentorUnits(people)) {
      select.add(new Option(unit + '（' + count + '）',unit,false,unit === selected));
    }
  }
  const schoolCounts = new Map();
  for (const m of mentors) schoolCounts.set(m.school, (schoolCounts.get(m.school) || 0) + 1);
  for (const school of schools) byId('mSchool').add(new Option(school + '（' + schoolCounts.get(school) + '）',school));
  byId('mSchool').addEventListener('change', () => refreshUnits());
  const lastYear = Number(data.mentorUpdatedAt.slice(0,4));
  byId('mYear').add(new Option(`近三年（${lastYear-2}–${lastYear}）`,'recent'));
  byId('mYear').add(new Option('跨年论文（近三年）','multi'));
  function matchesYear(year, paper) {
    if (!year || year === '1') return true;
    if (year === 'recent' || year === 'multi') return paper.year >= lastYear-2 && paper.year <= lastYear;
    return String(paper.year) === year;
  }
  addOptions(byId('mYear'), [...new Set(papers.map(p=>p.year))].sort((a,b)=>b-a));
  const tags = new Set(mentors.flatMap(person => person.tags));
  const directions = directionRules.map(([label]) => label).filter(label => tags.has(label));
  addOptions(byId('mDir'), [...new Set([...directions,...tags])]);
  addOptions(byId('fDir'), new Set(data.mentorGroups.flatMap(group => group.direction)));

  const statusOptions = ['待联系','已发信','已回复','已约面试','已婉拒'];
  let contacts = Local.read('by_magnet');
  let litChecks = Local.read('by_lit_check');
  function updateContact(id,status) {
    const next = {...contacts};
    if (status) next[id] = status;
    else delete next[id];
    if (!Local.write('by_magnet',next)) return false;
    contacts = next;
    return true;
  }
  const saveButton = id => `<button class="btn btn-ghost btn-sm add-magnet" type="button" data-gid="${esc(id)}" aria-pressed="${!!contacts[id]}">${contacts[id] ? '✓ 已在清单' : '＋ 加入清单'}</button>`;
  const useButton = id => `<button class="btn btn-primary btn-sm use-mentor" type="button" data-mid="${esc(id)}">带入套磁信</button>`;
  const badges = labels => labels.map(label => `<span class="badge badge-blue">${esc(label)}</span>`).join('');

  function projectHTML(person) {
    const p = person.project;
    if (!p) return '暂未收录';
    return `<b>${esc(p.fund)} · ${p.start}–${p.end}</b><br>${esc(p.topic)}
      <br><a href="${esc(person.url)}" target="_blank" rel="noopener noreferrer">查看项目出处 ↗</a>
      <small> · ${esc(p.checkedAt)} 核对${p.reviewStatus ? ' · ' + esc(p.reviewStatus) + '，请重新确认项目出处' : ''}</small>`;
  }
  function researchHTML(person) {
    if (!person.papers.length) return '';
    const years = person.papers.map(p => p.year);
    const range = [...new Set(years)].sort((a,b)=>b-a).join('、');
    const needsCheck = person.papers.some(p=>p.reviewStatus);
    const compact = person.recent === person.papers.map(p=>p.topic).join('、');
    const articles = person.papers.map(p => {
      const home = p.evidence === '教师主页列载';
      const evidence = home || p.reviewStatus || !p.evidence ? '' : '<small class="paper-evidence">核对依据 · ' + esc(p.evidence) + '</small>';
      const source = (url,label) => '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + label + ' ↗</a>';
      return '<li' + (selectedWork === p.title ? ' class="selected-work"' : '') + '>' +
        (p.topic ? '<div class="paper-topic"><time datetime="' + p.year + '">' + p.year + '</time><span>' + esc(p.topic) + '</span></div>' : '') +
        '<p class="paper-citation"><strong>' + esc(p.title) + '</strong> <span>' + esc(p.journal) + ' · ' + p.year +
        (p.doi ? ' · DOI ' + esc(p.doi) : '') + '</span>' +
        (p.citationNote ? '<small class="paper-evidence"> · ' + esc(p.citationNote) + '</small>' : '') + '</p>' + evidence +
        '<div class="paper-actions">' + (p.doi ? source(p.url,'打开 DOI') : '') +
        (p.erratum ? source(p.erratum,'查看期刊勘误') : '') +
        (home ? source(person.url,'查看教师主页') : !p.doi ? source(p.url,'查看官网出处') : '') +
        '<button type="button" class="copy-paper">复制题录</button></div></li>';
    }).join('');
    const expand = byId('mState').value === 'studies' || byId('mYear').value || byId('mKey').value.trim();
    return '<section class="mentor-research">' +
      (needsCheck ? '<p class="paper-evidence">含待核论文，引用前请核对作者、单位和题录出处。</p>' : '') + '<p' + (compact ? ' class="paper-overview"' : '') + '><b>论文主题</b>' + esc(person.recent) + '</p>' +
      '<details' + (expand ? ' open' : '') + '><summary>相关论文 · ' + person.papers.length + ' 篇 <span>' +
      range + '</span></summary><ul>' + articles + '</ul><small>题录核对于 ' +
      esc(person.researchAt) + '，仅列部分成果。主题按当前题录归纳，不代表招生方向。</small></details></section>';
  }
  byId('mentorGrid').addEventListener('click', e => {
    const button = e.target.closest('.copy-paper');
    if (button) copyContent(button,button.closest('li').querySelector('.paper-citation'));
  });

  function studentVoices(person) {
    if (!person.voices?.length) return '<p class="voice-missing">学生评价 · 暂未收录可核对的公开资料</p>';
    const mode = byId('mVoices').value;
    const entries = person.voices.filter(v => mode !== 'named' || v.student);
    const expanded = mode || exactId || byId('mKey').value.trim();
    const items = entries.map(v => `<li>
      <div class="voice-byline"><strong>${esc(v.student || '原文未署名')}</strong><span>${esc(v.role)}</span><span>${esc(v.topic)}</span></div>
      ${v.quote ? `<blockquote cite="${esc(v.url)}">“${esc(v.quote)}”</blockquote>` : ''}
      <p><span>本站整理</span>${esc(v.summary)}</p>
      <div class="voice-origin"><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.source)} · 查看原文 ↗</a>
        ${v.date ? `<time datetime="${esc(v.date)}">${esc(v.date)}</time>` : '<span>原页未标日期</span>'}</div>
    </li>`).join('');
    return `<details class="student-voices"${expanded ? ' open' : ''}>
      <summary>学生评价 · ${entries.length} 条 <span>${esc(entries[0].topic)}${entries.length > 1 ? ' 等' : ''}</span></summary>
      <ul>${items}</ul><small>${entries.some(v=>v.quote) ? '引号内为原文摘录。' : ''}来源核对于 ${esc(person.voicesCheckedAt)}。</small>
    </details>`;
  }
  // 同名导师以院校和姓名区分。只在当前标签页保留选择，不写入联系人或分享链接。
  const compared = new Set();
  const compareKey = 'by_mentor_compare';
  try {
    const ids = JSON.parse(sessionStorage.getItem(compareKey));
    if (Array.isArray(ids)) ids.filter(id => peopleById.has(id)).slice(0,3).forEach(id => compared.add(id));
  } catch { /* 受限的存储环境仍可在当前页面使用 */ }
  function compareButton(person) {
    const label = esc(person.school + ' ' + person.name);
    const selected = compared.has(person.id);
    return `<button type="button" class="compare-pick" data-compare="${esc(person.id)}"
      aria-pressed="${selected}" aria-label="对比 ${label}">${selected ? '✓ 已选' : '＋ 对比'}</button>`;
  }
  function updateComparison(save = false) {
    const size = compared.size;
    if (save) for (const button of document.querySelectorAll('#mentorGrid [data-compare]')) {
      const selected = compared.has(button.dataset.compare);
      button.setAttribute('aria-pressed',String(selected));
      button.textContent = selected ? '✓ 已选' : '＋ 对比';
    }
    byId('compareBar').hidden = !size;
    byId('compareNames').innerHTML = [...compared].map(id => {
      const m = peopleById.get(id);
      const title = esc(m.school + ' ' + m.name);
      return `<button type="button" data-compare="${esc(id)}" title="${title}" aria-label="移除 ${title}"><span>${esc(m.name)}</span> ×</button>`;
    }).join('');
    byId('compareStart').disabled = size < 2;
    byId('compareStart').textContent = size < 2 ? '再选 1 位' : '对比 ' + size + ' 位';
    if (!save) return;
    try {
      if (size) sessionStorage.setItem(compareKey,JSON.stringify([...compared]));
      else sessionStorage.removeItem(compareKey);
    } catch { /* 使用内存中的选择 */ }
  }
  byId('mentorLib').addEventListener('click',e => {
    const pick = e.target.closest('[data-compare]');
    if (pick) {
      const id = pick.dataset.compare;
      if (compared.has(id)) compared.delete(id);
      else if (compared.size < 3) compared.add(id);
      else return notifyUser('最多同时对比 3 位导师，请先移除一位。');
    } else if (e.target.id === 'compareClear') compared.clear();
    else return;
    updateComparison(true);
  });
  const compareDialog = byId('mentorCompare');
  byId('compareClose').onclick = () => compareDialog.close();
  byId('compareStart').onclick = () => {
    const people = [...compared].map(id => peopleById.get(id));
    const rows = [
      ['单位与职称', m => [m.school,m.unit,m.title].filter(Boolean).map(esc).join('<br>')],
      ['研究方向与出处', m => window.directionHTML(m)],
      ...(people.some(m=>m.team) ? [['团队与机构', m => esc(m.team || '待补充')]] : []),
      ...(people.some(m=>m.programs) ? [['名录专业', m => m.programs ? esc(m.programLevel) + '<br>' + m.programs.map(esc).join('<br>') : '待补充']] : []),
      ...(people.some(m=>m.project) ? [['主页所列项目', projectHTML]] : []),
      ['分年论文主题', m => m.papers.length && m.papers.every(p=>p.topic)
        ? m.papers.map(p=>p.year + ' · ' + esc(p.topic)).join('<br>')
        : esc(m.recent || '暂无已核对的题录')],
      ['收录论文', m => m.papers.map(p => `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${p.year} · ${esc(p.title)} ↗</a><small>${esc([p.journal,p.citationNote].filter(Boolean).join(' · '))}</small>`).join('') || '暂未收录'],
      ['学生反馈', m => m.voices?.map(v => `<a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.topic)} ↗</a><small>${esc(v.role)} · ${v.student ? '具名' : '未署名'} · ${esc(v.date || '日期未标明')}</small>`).join('') || '暂无可核对的公开资料'],
      ['资料来源', m => esc(mentorReview(m)) + mentorSources(m)]
    ];
    byId('compareBody').innerHTML = `<p>展示完整档案，不限当前筛选条件。个人经历仅供参考，招生情况请向院系确认。</p>
      ${people.length === 3 ? '<p class="compare-hint">左右滑动查看全部 3 位导师 →</p>' : ''}
      <div class="compare-scroll" tabindex="0" role="region" aria-label="对比表，可横向滚动">
      <table><thead><tr><th scope="col">导师</th>${people.map(m=>`<th scope="col">${esc(m.name)}<small>${esc(m.school)}</small></th>`).join('')}</tr></thead>
      <tbody>${rows.map(([label,html])=>`<tr><th scope="row">${label}</th>${people.map(m=>'<td>'+html(m)+'</td>').join('')}</tr>`).join('')}</tbody></table></div>`;
    compareDialog.showModal();
  };
  function mentorCard(person) {
    const date = esc(mentorReview(person));
    return `<article class="card mentor-card">
      <div class="mentor-head">
        <div class="faculty-identity">
          <span class="faculty-monogram" aria-hidden="true">${esc([...person.name][0])}</span>
          <div><h3>${esc(person.name)} <small>${esc(person.title)}</small></h3>
          <span class="mentor-date${person.checkedAt && !person.sourceIssue ? ' checked' : ''}">${date}</span></div>
        </div>
        ${compareButton(person)}
      </div>
      <div class="mentor-platform">${esc(person.school)}${person.unit ? ' · <a href="mentors.html?school=' + encodeURIComponent(person.school) + '&amp;unit=' + encodeURIComponent(mentorUnit(person)) + '#mentorLib" title="查看同院系导师">' + esc(person.unit) + '</a>' : ''}</div>
      ${person.tags.length ? '<div class="badges"><span class="category-caption">检索分类</span>' + badges(person.tags) + '</div>' : ''}
      ${window.directionHTML(person)}
      ${person.team ? `<p class="mentor-note"><b>团队与机构</b>　${esc(person.team)}</p>` : ''}
      ${person.programs ? `<p class="mentor-note"><b>${esc(person.programLevel)}名录专业</b>　${person.programs.map(esc).join('、')}。推免名额请查当届简章。</p>` : ''}
      ${person.project ? `<div class="mentor-note">${projectHTML(person)}</div>` : ''}
      ${researchHTML(person)}
      ${studentVoices(person)}
      ${person.question ? `<div class="tip"><b>阅读提示</b>　${esc(person.question)}</div>` : ''}
      ${person.note ? `<p class="mentor-note">${esc(person.note)}</p>` : ''}
      ${window.mentorSources(person)}
      ${data.schoolExtra[person.school].mentors.length > 1
        ? '<a class="same-school" href="mentors.html?school=' + encodeURIComponent(person.school) + '#mentorLib">查看同单位导师 →</a>'
        : '<a class="same-school" href="database.html?m=' + encodeURIComponent(person.school) + '">查看院校资料 →</a>'}
      <div class="mentor-foot">${saveButton(person.id)}${useButton(person.id)}</div>
    </article>`;
  }
  const originalTitle = document.title;
  let exactId = null;
  let selectedWork = query.get('work');
  let page = Math.max(1,parseInt(query.get('page'),10) || 1);
  const schoolOrder = new Map(schools.map((s,i) => [s,i]));
  const newest = person => Math.max(0,...person.papers.map(p => p.year));
  const applied = byId('mApplied');
  function renderApplied() {
    const items = [];
    for (const id of ['mKey','mSchool','mUnit','mDir','mYear','mState','mVoices']) {
      const field = byId(id);
      if (!field.value.trim()) continue;
      const label = field.selectedOptions ? field.selectedOptions[0].text : field.value.trim();
      items.push('<button type="button" data-clear="' + id + '" aria-label="移除条件 ' + esc(label) +
        '"><span>' + esc(label) + '</span> ×</button>');
    }
    applied.hidden = !items.length;
    applied.innerHTML = items.join('');
    byId('mentorLib').classList.toggle('is-filtered', !!items.length || byId('mEmail').checked);
  }
  applied.addEventListener('click',e => {
    const id = e.target.closest('button')?.dataset.clear;
    if (!id) return;
    byId(id).value = '';
    if (id === 'mSchool') refreshUnits();
    filterMentors();
    byId(id).focus({preventScroll:true});
  });
  function renderMentors() {
    const school = byId('mSchool').value;
    const unit = byId('mUnit').value;
    const direction = byId('mDir').value;
    const state = byId('mState').value;
    const key = byId('mKey').value;
    const year = byId('mYear').value;
    const requireEmail = byId('mEmail').checked;
    const voices = byId('mVoices').value;
    const orderBy = byId('mOrder').value;
    const results = mentors.filter(person => {
      if (exactId && exactId !== person.id) return false;
      if (school && school !== person.school) return false;
      if (unit && unit !== mentorUnit(person)) return false;
      if (state === 'expanded' && person.facultyAddedAt !== latestBatch) return false;
      if (state === 'studies' && person.researchAt !== latestResearch) return false;
      if (state === 'official' && !window.directDirection(person)) return false;
      if (state === 'unconfirmed' && !window.pendingDirection(person)) return false;
      if (state === 'project' && !person.project) return false;
      if (state === 'team' && !person.team) return false;
      if (state === 'programs' && person.programLevel !== '博士') return false;
      if (state === 'masters' && person.programLevel !== '硕士') return false;
      if (direction && !person.tags.includes(direction)) return false;
      if (state === 'saved' && !contacts[person.id]) return false;
      if (requireEmail && !person.email) return false;
      if (voices && !person.voices?.length) return false;
      if (voices === 'named' && !person.voices.some(v=>v.student)) return false;
      if (state === 'reviewed' && (!person.checkedAt || person.sourceIssue)) return false;
      return true;
    }).map(person => {
      if ((!key && (!year || year === '1')) || !person.papers.length) return person;
      const papers = person.papers.filter(p => matchesYear(year,p)
        && matchesMentorQuery(key, [person.searchable,'论文',paperText(p)].join(' ')));
      // 无年份限制时保留对原有综合介绍的检索；指定年份后只匹配对应题录。
      if (!papers.length && (!year || year === '1') &&
          matchesMentorQuery(key,[person.searchable,person.recent].join(' '))) return person;
      if (papers.length === person.papers.length) return person;
      return {...person,papers,recent:papers.map(p=>p.topic).join('、')};
    }).filter(person => {
      if (year === 'multi') return new Set(person.papers.map(p=>p.year)).size >= 2;
      return person.papers.length || (!year && matchesMentorQuery(key,person.searchable));
    });
    if (orderBy === 'year') results.sort((a,b) => newest(b) - newest(a));
    if (orderBy === 'school') results.sort((a,b) => schoolOrder.get(a.school) - schoolOrder.get(b.school));
    renderApplied();
    const scope = byId('paperScope');
    scope.hidden = year !== 'multi';
    if (!scope.hidden) scope.textContent = `仅看 ${lastYear-2}–${lastYear} 年间至少两个年份有符合条件论文的导师。按已收录题录统计，缺失年份不能说明没有发表。`;
    for (const tab of document.querySelectorAll('[data-view]')) {
      const active = tab.dataset.view === 'all' ? !year && !voices && state !== 'studies'
        : tab.dataset.view === 'papers' ? !!year || state === 'studies' : !!voices;
      tab.setAttribute('aria-pressed',String(active));
    }
    const pages = Math.ceil(results.length / pageSize);
    page = Math.max(1, Math.min(pages,page));
    const start = (page-1) * pageSize;
    const shown = results.slice(start,start+pageSize);
    const totalPapers = distinct(results.flatMap(m => m.papers));
    const feedbackMode = voices || /学生评价|学生反馈|指导风格/.test(key);
    const totalVoices = feedbackMode ? results.reduce((sum,m) =>
      sum + (m.voices || []).filter(v => voices !== 'named' || v.student).length,0) : 0;
    const detail = [feedbackMode && totalVoices + ' 条学生评价', totalPapers && totalPapers + ' 篇论文'].filter(Boolean).join(' · ') || '暂未收录论文';
    byId('mCount').innerHTML = results.length
      ? `共 ${results.length} 位 · ${detail}${pages > 1 ? '<span class="result-range">，显示第 ' + (start+1) + '–' + (start+shown.length) + ' 位</span>' : ''}` : '共 0 位';
    byId('mEmpty').hidden = !!results.length;
    byId('mEmpty').textContent = feedbackMode
      ? '当前条件下没有收录符合要求的学生评价。可放宽筛选条件，缺少公开资料不代表评价好坏。'
      : '没有符合全部条件的导师。可移除一个筛选条件，或使用更短的关键词。';
    if (!results.length && key.trim()) {
      const matches = mentors.filter(m => matchesMentorQuery(key, [m.searchable,m.recent].join(' '))
        || m.papers.some(p=>matchesMentorQuery(key, [m.searchable,'论文',paperText(p)].join(' '))));
      if (matches.length) {
        const retry = document.createElement('button');
        retry.className = 'btn btn-ghost btn-sm';
        retry.type = 'button';
        retry.textContent = '仅保留关键词，查看 ' + matches.length + ' 位导师';
        retry.onclick = () => {
          resetFilters();
          byId('mKey').value = key;
          filterMentors();
          jump('mentorLib');
        };
        byId('mEmpty').append(retry);
      }
    }
    byId('voiceScope').hidden = !voices && !shown.some(m=>m.voices?.length);
    byId('mentorGrid').innerHTML = shown.map(mentorCard).join('');
    byId('mentorPager').hidden = pages < 2;
    byId('mPrev').disabled = page === 1;
    byId('mNext').disabled = page >= pages;
    const pager = byId('pageNumber');
    if (pager.options.length !== pages) {
      pager.replaceChildren(...Array.from({length:pages},(_,i) => new Option(`第 ${i+1} / ${pages} 页`,i+1)));
    }
    pager.value = String(page);
  }
  function syncFilters() {
    setQuery({mentor:'',work:'',school:byId('mSchool').value,unit:byId('mUnit').value,dir:byId('mDir').value,state:byId('mState').value,
      q:byId('mKey').value.trim(),paper:byId('mYear').value,page:page > 1 ? page : '',
      email:byId('mEmail').checked ? '1' : '',sort:byId('mOrder').value,voices:byId('mVoices').value});
  }
  function filterMentors() {
    exactId = null;
    selectedWork = null;
    document.title = originalTitle;
    page = 1;
    renderMentors();
    syncFilters();
  }
  function resetFilters() {
    for (const id of ['mSchool','mDir','mYear','mState','mKey','mOrder','mVoices']) byId(id).value = '';
    byId('mEmail').checked = false;
    refreshUnits();
  }
  function jump(id) {
    byId(id).scrollIntoView({block:'start'});
  }
  byId('mKey').addEventListener('input',e => { if (!e.isComposing) filterMentors(); });
  byId('mentorSearch').addEventListener('submit',e => {
    e.preventDefault();
    filterMentors();
    byId('mKey').blur();
    jump('mentorLib');
  });
  document.querySelector('.faculty-views').addEventListener('click',e => {
    const view = e.target.closest('button')?.dataset.view;
    if (!view) return;
    if (view === 'all' && byId('mState').value === 'studies') byId('mState').value = '';
    byId('mYear').value = view === 'papers' ? byId('mYear').value || '1' : '';
    byId('mVoices').value = view === 'voices' ? byId('mVoices').value || 'all' : '';
    filterMentors();
  });
  const tools = byId('facultyTools');
  document.addEventListener('click',e => {
    if (!tools.contains(e.target) || e.target.closest('a')) tools.open = false;
  });
  tools.onkeydown = e => {
    if (e.key === 'Escape') {
      tools.open = false;
      tools.querySelector('summary').focus();
    }
  };
  document.querySelector('.research-quick').addEventListener('click', e => {
    if (!e.target.matches('button')) return;
    resetFilters();
    byId('mKey').value = e.target.textContent;
    filterMentors();
  });
  for (const id of ['mSchool','mUnit','mDir','mYear','mState','mEmail','mVoices']) byId(id).addEventListener('change',filterMentors);
  byId('mOrder').addEventListener('change',() => {
    page = 1;
    renderMentors();
    setQuery({sort:byId('mOrder').value,page:''});
  });
  byId('mClear').addEventListener('click',() => { resetFilters(); filterMentors(); });
  function changePage(offset) {
    page += offset;
    renderMentors();
    syncFilters();
    document.querySelector('.mentor-summary').scrollIntoView({block:'start'});
  }
  byId('mPrev').addEventListener('click',() => changePage(-1));
  byId('mNext').addEventListener('click',() => changePage(1));
  byId('pageNumber').addEventListener('change',e => changePage(Number(e.target.value) - page));

  let expanded = false;
  function renderGroups() {
    const direction = byId('fDir').value;
    const key = byId('fKey').value;
    const results = data.mentorGroups.filter(g =>
      (!direction || g.direction.includes(direction)) &&
      window.matchesMentorQuery(key,[g.school,g.platform,...g.keywords,...g.direction,g.note,g.findTip].join(' ')));
    byId('fCount').textContent = `共 ${results.length} 项`;
    byId('emptyTip').hidden = results.length > 0;
    byId('showGroups').hidden = results.length <= 4;
    byId('showGroups').textContent = expanded ? '收起方向' : `展开全部 ${results.length} 项`;
    byId('showGroups').setAttribute('aria-expanded',String(expanded));
    byId('groupGrid').innerHTML = (expanded ? results : results.slice(0,4)).map(group => `
      <article class="card mentor-card">
        <div class="mentor-head"><h3>${esc(group.school)}</h3><div class="badges">${badges(group.direction)}</div></div>
        <div class="mentor-platform">${esc(group.platform)}</div>
        <div class="mentor-keywords">${group.keywords.map(k=>`<span class="badge badge-gray">${esc(k)}</span>`).join('')}</div>
        <p>${esc(group.note)}</p>
        <div class="tip">${esc(group.findTip)}</div>
        <div class="mentor-sources">
          <a href="${esc(group.url)}" target="_blank" rel="noopener">官网资料 ↗</a>
          ${group.school.split(' / ').map(s => `<a href="mentors.html?school=${encodeURIComponent(s)}">${group.school.includes(' / ') ? esc(s) : '本校'}导师 →</a>`).join('')}
        </div>
        <div class="mentor-foot">${saveButton(group.id)}</div>
      </article>`).join('');
  }
  function filterGroups() { expanded = false; renderGroups(); }
  byId('fDir').addEventListener('change',filterGroups);
  byId('fKey').addEventListener('input',filterGroups);
  byId('fReset').addEventListener('click',() => {
    byId('fDir').value = '';
    byId('fKey').value = '';
    filterGroups();
  });
  byId('showGroups').addEventListener('click',() => {
    expanded = !expanded;
    renderGroups();
    if (!expanded) jump('groupLib');
  });

  function renderContacts() {
    const ids = Object.keys(contacts).filter(id => peopleById.has(id) || groupById.has(id));
    byId('savedTotal').textContent = ids.length;
    byId('magnetList').innerHTML = ids.map(id => {
      const person = peopleById.get(id);
      const group = groupById.get(id);
      const title = person ? person.school + ' · ' + person.name : group.school + ' · ' + group.platform;
      const link = person ? window.mentorUrl(person.school,person.name) : 'mentors.html?group=' + encodeURIComponent(id);
      const detail = person ? person.dirEvidence + ' · ' + person.dir : group.keywords.join('、');
      return `<div class="notice-item"><div class="notice-top">
        <div><a class="notice-title" href="${link}">${esc(title)}</a>
          <div class="notice-school">${esc(detail)}</div>
          ${person ? window.mentorSources(person) : ''}
        </div>
        <div class="badges">
          <select class="magnet-status" data-gid="${esc(id)}" aria-label="${esc(title)}的联系状态">
            ${statusOptions.map(s => `<option${s === contacts[id] ? ' selected' : ''}>${s}</option>`).join('')}
          </select>
          ${person ? useButton(id) : ''}
            <a class="btn btn-ghost btn-sm" href="my.html?follow=${encodeURIComponent(id)}#countdown">安排跟进</a>
          <button class="btn btn-ghost btn-sm magnet-remove" type="button" data-gid="${esc(id)}">移出</button>
        </div>
      </div></div>`;
    }).join('') || '<div class="empty-tip">在导师或团队卡片中选择“加入清单”，就能在这里记录进度。</div>';
  }
  document.addEventListener('click',event => {
    const add = event.target.closest('.add-magnet');
    if (add) {
      const id = add.dataset.gid;
      if (contacts[id]) { jump('myContacts'); return; }
      if (!updateContact(id,'待联系')) return;
      renderContacts();
      add.textContent = '✓ 已在清单';
      add.setAttribute('aria-pressed','true');
    }
    const remove = event.target.closest('.magnet-remove');
    if (remove) {
      if (!updateContact(remove.dataset.gid,null)) return;
      renderContacts();
      renderMentors();
      renderGroups();
    }
    const use = event.target.closest('.use-mentor');
    if (use) choosePerson(peopleById.get(use.dataset.mid));
  });
  byId('magnetList').addEventListener('change',event => {
    const select = event.target.closest('.magnet-status');
    if (!select) return;
    if (!updateContact(select.dataset.gid,select.value)) select.value = contacts[select.dataset.gid];
  });

  for (const template of data.emailTemplates) {
    const option = document.createElement('option');
    option.value = template.id;
    option.textContent = template.name;
    byId('genTpl').appendChild(option);
  }
  const selectedTemplate = () => data.emailTemplates.find(t=>t.id===byId('genTpl').value);
  function showScenario() { byId('genScenario').textContent = selectedTemplate().scenario; }
  byId('genTpl').addEventListener('change',showScenario);
  showScenario();
  function invalidateDraft() {
    byId('copyBtn').disabled = true;
    byId('genOutput').textContent = '请核对表单内容，再生成草稿。';
  }
  function choosePerson(person) {
    const surname = person.name.match(/^(欧阳|司马|上官|诸葛|夏侯|皇甫|慕容|尉迟|长孙)/)?.[0] || person.name[0];
    const changedRecipient = byId('genRecipient').dataset.id !== person.id;
    byId('genRecipient').dataset.id = person.id;
    byId('genProf').value = surname;
    byId('genSchool').value = person.school;
    const needsReview = !window.directDirection(person);
    byId('genPlatform').value = needsReview ? '' : person.dir.split('；')[0];
    byId('genRecipient').hidden = false;
    byId('genRecipient').innerHTML = `<b>${esc(person.name)} · ${esc(person.school)}</b>
      ${person.unit ? `<div>${esc(person.unit)}</div>` : ''}
      ${needsReview ? '<div>方向资料需核实，请查原文后手动填写。</div>' : ''}
      ${window.directionHTML(person)}${window.mentorSources(person)}
      ${person.question ? `<div>阅读提示　${esc(person.question)}</div>` : ''}`;
    invalidateDraft();
    if (changedRecipient && byId('genMatch').value.trim()) {
      byId('genOutput').textContent = '你已更换导师。请重新核对经历段中的研究方向、论文和称呼。';
    }
    jump('generator');
    byId('genMatch').focus({preventScroll:true});
  }
  const form = document.querySelector('.gen-form');
  const profile = Local.read('by_profile');
  byId('genMajor').value = profile.major || '';
  byId('genFrom').value = profile.school || '';
  if (profile.year) byId('genYear').value = profile.year;
  form.addEventListener('input',event => {
    if (['genProf','genSchool'].includes(event.target.id)) byId('genRecipient').hidden = true;
    invalidateDraft();
  });
  byId('genTpl').addEventListener('change',invalidateDraft);
  byId('genBtn').addEventListener('click',() => {
    const value = id => byId(id).value.trim();
    const rank = value('genRank');
    const fields = {
      prof: value('genProf').replace(/(老师|教授)+$/,'').trim(),
      school: value('genSchool'), platform: value('genPlatform'),
      major:value('genMajor'), name: value('genName'), from: value('genFrom'), year: value('genYear'),
      rank: rank ? '，专业排名为' + rank : '', match: value('genMatch')
    };
    const required = {major:'本科专业',prof:'导师姓氏或姓名',school:'目标单位',platform:'研究方向',name:'姓名',from:'本科院校',match:'个人经历与研究方向的联系'};
    const missing = Object.keys(required).filter(key => !fields[key]).map(key=>required[key]);
    if (!/^\d{4}$/.test(fields.year)) missing.push('四位入学年份');
    if (missing.length) {
      byId('copyBtn').disabled = true;
      byId('genOutput').textContent = '还需填写' + missing.join('、') + '。';
      return;
    }
    const template = selectedTemplate();
    const fill = text => text.replace(/\{\{(\w+)\}\}/g,(_,field) => fields[field]);
    byId('genOutput').textContent = '主题：' + fill(template.subject) + '\n\n' + fill(template.body);
    byId('copyBtn').disabled = false;
  });
  byId('copyBtn').addEventListener('click', () => copyContent(byId('copyBtn'),byId('genOutput')));

  for (const [key,items] of Object.entries(data.contactMail)) {
    const id = 'mail' + key[0].toUpperCase() + key.slice(1);
    byId(id).innerHTML = items.map(item=>`<li><span class="mail-txt"><b>${esc(item.t)}</b><span>${esc(item.d)}</span></span></li>`).join('');
  }
  document.querySelectorAll('[data-lit]').forEach(box => {
    const item = box.closest('.check-item');
    box.checked = !!litChecks[box.dataset.lit];
    item.classList.toggle('done',box.checked);
    box.addEventListener('change',() => {
      const next = {...litChecks,[box.dataset.lit]:box.checked};
      if (Local.write('by_lit_check',next)) litChecks = next;
      else box.checked = !!litChecks[box.dataset.lit];
      item.classList.toggle('done',box.checked);
    });
  });
  const month = new Date().getMonth()+1;
  byId('contactTimeline').innerHTML = data.contactTimeline.map(item => {
    const [start,end=start] = item.stage.match(/\d+/g).map(Number);
    const current = start <= end ? month >= start && month <= end : month >= start || month <= end;
    return `<div class="ct-item${current ? ' current' : ''}">
      <div class="ct-dot"></div><div class="ct-body">
        <div class="ct-head"><span class="ct-stage">${esc(item.stage)}</span>
          ${current ? '<span class="badge badge-green">当前时段</span>' : ''}
        </div><h3>${esc(item.title)}</h3>
        <div class="ct-row"><b>准备</b><p>${esc(item.mail)}</p></div>
        <div class="ct-row"><b>目标</b><p>${esc(item.goal)}</p></div>
        <div class="ct-row warn"><b>提醒</b><p>${esc(item.note)}</p></div>
      </div></div>`;
  }).join('');

  byId('mEmail').checked = query.get('email') === '1' || query.get('state') === 'email';
  for (const [name,id] of [['dir','mDir'],['state','mState'],['paper','mYear'],['sort','mOrder'],['voices','mVoices']]) {
    if ([...byId(id).options].some(o=>o.value===query.get(name))) byId(id).value = query.get(name);
  }
  byId('mKey').value = query.get('q') || '';
  const requested = query.get('mentor')?.replace(/^t:/,'');
  const institution = query.get('school');
  const group = groupById.get(query.get('group'));
  const match = requested && peopleById.get('t:' + requested);
  if (match) {
    document.title = match.name + ' · ' + match.school + ' · 研究方向与论文 | 保研直通车';
    exactId = match.id;
    byId('mSchool').value = match.school;
    byId('mKey').value = match.name;
  } else if (requested) {
    // 兼容原来的姓名链接及培养单位调整前的链接。
    byId('mKey').value = requested.split('|').pop();
  } else if (schools.includes(institution)) byId('mSchool').value = institution;
  refreshUnits(match ? '' : query.get('unit'));
  if (group) byId('fKey').value = group.platform;
  renderContacts();
  renderMentors();
  updateComparison();
  renderGroups();
  if (selectedWork && document.querySelector('.selected-work')) showTarget(document.querySelector('.selected-work'));
  else if (group) jump('groupLib');
  else if (requested || institution || ['unit','state','paper','q','page','email','sort','dir','voices'].some(key=>query.has(key))) jump('mentorLib');
})();
