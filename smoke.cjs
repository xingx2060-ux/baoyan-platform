// 可选回归测试。node smoke.cjs [发布目录]。使用新的 Chrome 上下文，不打开外部链接。
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const root = path.resolve(process.argv[2] || __dirname);
const pages = ['index','admissions','camps','database','mentors','guide','quiz','prep','community','my'].map(p=>p+'.html');
const types = {html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml'};
const server = http.createServer((req,res)=>{
  const file = req.url.slice(1).split('?')[0] || 'index.html';
  if (!pages.includes(file) && !/^(?:favicon\.svg|css\/(?:campus|faculty)(?:\.[a-f0-9]+)?\.svg|(?:js|css)\/[a-z0-9-]+(?:\.[a-f0-9]+)?\.(?:js|css))$/.test(file)) {
    return res.writeHead(404).end();
  }
  fs.readFile(path.join(root,file),(e,data)=>{
    if (e) return res.writeHead(404).end();
    res.setHeader('Content-Type',types[file.split('.').pop()]+'; charset=utf-8');
    res.end(data);
  });
});
async function run() {
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try {
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    const base = 'http://127.0.0.1:'+server.address().port+'/';
    const ctx = await browser.newContext({timezoneId:'Asia/Shanghai',locale:'zh-CN',reducedMotion:'reduce'});
    const page = await ctx.newPage();
    const errors = [];
    const open = name=>page.goto(base+name);
    const click = sel=>page.locator(sel).first().click();
    page.setDefaultTimeout(5000);
    page.on('pageerror',err=>errors.push(err.message));
    page.on('response',r=>{if (r.status()>=400) errors.push(r.url())});
    for (const file of pages) {
      await open(file);
      assert.equal(await page.locator('main').count(),1,file);
      assert.equal(await page.locator('main h1').count(),1,file);
      const invalid = await page.evaluate(pages=>Array.from(document.links).filter(a=>
        a.origin===location.origin && (!pages.includes(a.pathname.slice(1)) || !a.getAttribute('href') ||
        a.getAttribute('href')==='#')).map(a=>a.href),pages);
      assert.deepEqual(invalid,[],file);
      for (const width of [1440,1081,1024,901,768,390,360,320]) {
        await page.setViewportSize({width,height:width<500?844:900});
        const overflow = await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
        assert.equal(overflow,0,file+' at '+width);
      }
    }
    const noScript = await browser.newContext({javaScriptEnabled:false});
    const fallback = await noScript.newPage();
    for (const file of pages) {
      await fallback.goto(base+file);
      assert.equal(await fallback.locator('main').count(),1,file);
      assert.equal(await fallback.locator('header a').count(),pages.length,file);
    }
    await noScript.close();
    await open('index.html');
    for (const group of ['#topics','#directionTabs']) {
      for (const b of await page.locator(group+' button').all()) {
        await b.click();
        assert.equal(await b.getAttribute('aria-pressed'),'true');
      }
    }
    await click('#gpa');
    const fields = page.locator('.course-fields input[type=number]');
    for (const [i,v] of ['3','4','2','2.5'].entries()) await fields.nth(i).fill(v);
    assert.match(await page.innerText('#gpaResult'),/3\.400/);
    await fields.first().fill('-1');
    assert.match(await page.innerText('#gpaResult'),/大于/);
    await page.keyboard.press('Escape');
    await page.fill('#globalSearch','哈工大');
    await click('.hero-search button');
    await click('#gsResults .gs-item');
    await page.waitForSelector('#drawerBody #joinTier');
    assert.match(await page.innerText('.drawer-head'),/哈尔滨工业大学/);
    await click('#joinTier');
    await page.waitForSelector('.mini-tier');
    await click('.mini-tier');
    await page.reload();
    await page.waitForSelector('.tier-clear');
    // 手机端冬令营直达、组合检索、筛选恢复与清空。
    await open('index.html');
    await click('.mobile-winter');
    await page.waitForSelector('#planRows .plan-row');
    await page.fill('#campQuery','光机所 成绩单');
    await page.waitForURL(url=>url.searchParams.get('q')==='光机所 成绩单');
    assert.equal(new URL(page.url()).searchParams.get('q'),'光机所 成绩单');
    assert.ok(await page.locator('.plan-row').count() >= 1);
    await page.reload();
    assert.equal(await page.inputValue('#campQuery'),'光机所 成绩单');
    await page.fill('#campQuery','无匹配的项目名称');
    assert.ok(await page.isVisible('#planEmpty'));
    await click('#campReset');
    assert.equal(await page.locator('.plan-row').count(),await page.evaluate(()=>SITE_DATA.policy.camps.filter(c=>c.kind!=='other').length));

    // 桌面全站检索、院校反查、选中论文、年份筛选、联系人与套磁草稿。
    await page.setViewportSize({width:1280,height:900});
    await open('index.html');
    assert.ok(await page.isVisible('#mainNav>a[href="camps.html"]'));
    assert.ok(await page.isVisible('#mainNav>a[href="mentors.html"]'));
    await page.fill('#globalSearch','光机所 成绩单');
    await click('#gsResults .gs-winter');
    await page.waitForSelector('.plan-row.target-record');
    assert.match(await page.innerText('.plan-row.target-record'),/成绩单/);
    await open('index.html');
    await page.fill('#globalSearch','浙工大');
    await click('#gsResults .gs-scopes button:has-text("论文")');
    assert.ok(await page.locator('#gsResults .gs-paper').count() >= 1);
    assert.equal(await page.locator('#gsResults .gs-item:not(.gs-paper)').count(),0);
    await click('#gsResults .gs-more');
    assert.ok(await page.locator('#gsResults .gs-item').count()>12);
    await page.fill('#globalSearch','浙工大氢脆');
    await page.waitForSelector('#gsResults .gs-paper');
    const article = await page.locator('#gsResults .gs-paper b').last().textContent();
    await page.locator('#gsResults .gs-paper').last().click();
    await page.waitForSelector('#mentorGrid .selected-work');
    assert.equal(await page.textContent('.selected-work strong'),article);
    assert.equal(await page.inputValue('#mKey'),'周成双');
    await click('.selected-work .copy-paper');
    await page.waitForSelector('.selected-work button:has-text("已复制")');
    await click('#mClear');
    await page.fill('#mKey','https://doi.org/10.1016/j.addma.2026.105339');
    assert.match(await page.innerText('#mentorGrid h3'),/林鑫/);
    assert.equal(await page.locator('#mentorGrid .paper-citation').count(),1);
    await click('#mClear');
    await page.selectOption('#mYear','2025');
    assert.ok(await page.locator('.paper-citation').count()>0);
    assert.ok((await page.locator('.paper-citation span').allTextContents()).every(t=>t.includes('2025')));
    await click('#mNext');
    const firstCard = await page.innerText('#mentorGrid h3');
    await page.reload();
    assert.equal(await page.inputValue('#mYear'),'2025');
    assert.equal(await page.innerText('#mentorGrid h3'),firstCard);
    await click('.research-quick button:has-text("深大")');
    assert.match(await page.innerText('#mentorGrid'),/孙刚/);
    await click('#mentorGrid .add-magnet');
    await page.reload();
    assert.equal(await page.innerText('#savedTotal'),'1');
    await click('#mentorGrid .use-mentor');
    assert.equal(await page.inputValue('#genSchool'),'深圳大学');
    await open('database.html');
    await page.fill('#fKey','周成双');
    await click('#schoolBody .s-name-link');
    await page.waitForSelector('#drawerBody .mentor-mini');
    assert.match(await page.innerText('#drawerBody .mentor-mini'),/周成双/);
    await click('#drawerBody .mentor-mini a:has-text("篇论文")');
    await page.waitForSelector('#mentorGrid .paper-citation');
    assert.match(await page.innerText('#mentorGrid'),/氢脆/);

    await click('#mentorGrid .same-school');
    await page.waitForURL(url => url.searchParams.get('school') === '浙江工业大学');
    await page.waitForSelector('#mentorGrid article');
    assert.equal(await page.inputValue('#mSchool'),'浙江工业大学');
    assert.equal(await page.inputValue('#mKey'),'');
    assert.ok(await page.locator('#mentorGrid article').count()>1);
    // 选校后同步院系，逐校检查人数与院系选项；旧档案保留独立入口。
    await click('#mClear');
    const coverage = await page.evaluate(() => {
      const school = document.getElementById('mSchool');
      const unit = document.getElementById('mUnit');
      const check = (field,value,expected) => {
        field.value = value;
        field.dispatchEvent(new Event('change',{bubbles:true}));
        const count = Number(document.getElementById('mCount').textContent.match(/\d+/)[0]);
        if (count !== expected || field.value !== value) throw Error('筛选人数错误 ' + school.value + ' ' + unit.value);
      };
      let options = 0, total = 0;
      for (const [name,record] of Object.entries(SITE_DATA.schoolExtra)) {
        const people = record.mentors || [];
        if (!people.length) continue;
        check(school,name,people.length);
        const counts = new Map();
        const additions = new Set(people.filter(m=>m.facultyAddedAt && m.unit).map(m=>m.unit.split(' · ')[0]));
        if (!people.some(m=>m.facultyAddedAt)) throw Error('本次未增补 ' + name);
        for (const m of people) {
          const label = m.unit?.split(' · ')[0] || '未细分院系';
          if (m.unit && !additions.has(label)) throw Error('未覆盖原院系 ' + name + ' ' + label);
          counts.set(label,1 + (counts.get(label) || 0));
        }
        if (unit.value || unit.options.length !== counts.size+1) throw Error('院系选项不匹配 ' + name);
        for (const [label,count] of counts) check(unit,label,count);
        total += people.length;
        options += counts.size;
      }
      return {total,options,schools:school.options.length - 1};
    });
    console.log('导师筛选校验',coverage);
    assert.ok(coverage.total>=3000);
    const withPapers = await page.evaluate(()=>Object.values(SITE_DATA.schoolExtra)
      .filter(s=>s.mentors?.some(m=>m.papers?.length)).length);
    assert.equal(withPapers,coverage.schools);
    await open('mentors.html?state=studies');
    const latestCount = await page.evaluate(() => {
      const rows = Object.values(SITE_DATA.schoolExtra).flatMap(s=>s.mentors || []);
      return rows.filter(m=>m.researchAt===SITE_DATA.mentorUpdatedAt).length;
    });
    assert.ok(latestCount > 0);
    assert.ok((await page.innerText('#mCount')).startsWith('共 ' + latestCount + ' 位'));
    await page.fill('#mKey','王华毕');
    await page.reload();
    assert.equal(await page.inputValue('#mState'),'studies');
    assert.match(await page.innerText('#mentorGrid .mentor-dir'), /板料成形/);
    assert.match(await page.locator('#mentorGrid .focus-heading a').getAttribute('href'), /qikan\.cmes\.org/);
    assert.match(await page.innerText('#mentorGrid .paper-evidence'), /期刊署名与院系一致/);
    await page.selectOption('#mState','official');
    assert.ok(await page.isVisible('#mEmpty'));
    await page.fill('#mKey','江南 赵凯 熔池监测');
    assert.match(await page.innerText('#mentorGrid .mentor-dir'), /机器人动力学/);
    assert.doesNotMatch(await page.innerText('#mentorGrid .badges'), /计算材料学/);
    assert.match(await page.locator('#mentorGrid .focus-heading a').getAttribute('href'), /sme\.jiangnan\.edu\.cn/);
    await page.fill('#mKey','');
    await page.selectOption('#mState','unconfirmed');
    assert.ok(await page.locator('#mentorGrid .mentor-focus').count() > 0);
    assert.ok((await page.locator('#mentorGrid .focus-heading').allTextContents()).every(s=>s.includes('待复核')));
    await page.selectOption('#mState','');
    await page.fill('#mKey','清华 马天宝 异质界面磨损建模');
    assert.equal(await page.locator('#mentorGrid .paper-citation').count(),1);
    assert.match(await page.innerText('#mentorGrid .paper-actions'),/查看教师主页/);
    assert.match(await page.innerText('#mentorGrid .paper-topic'),/异质界面磨损建模/);
    assert.match(await page.innerText('#mentorGrid .paper-citation'),/10\.1021\/acs\.nanolett\.4c01290/);
    await page.selectOption('#mYear','2025');
    assert.ok(await page.isVisible('#mEmpty'));
    await page.selectOption('#mYear','2024');
    await page.reload();
    assert.equal(await page.inputValue('#mState'),'');
    assert.equal(await page.locator('#mentorGrid .paper-citation').count(),1);
    await page.selectOption('#mYear','multi');
    assert.ok(await page.isVisible('#mEmpty'));
    await page.fill('#mKey','清华 马天宝');
    await page.reload();
    assert.equal(await page.inputValue('#mYear'),'multi');
    assert.ok(await page.isVisible('#paperScope'));
    assert.deepEqual(await page.locator('#mentorGrid .paper-topic time').allTextContents(),['2025','2024']);
    const teacherLink = page.locator('#mentorGrid .paper-actions a:has-text("查看教师主页")').first();
    assert.match(await teacherLink.getAttribute('href'), /\.tsinghua\.edu\.cn\//);
    for (const width of [320,390,768,1440]) {
      await page.setViewportSize({width,height:844});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
        [...document.querySelectorAll('.paper-actions,.paper-topic,.paper-citation')].every(el=>el.scrollWidth<=el.clientWidth+1)));
    }
    await click('#mApplied [data-clear="mYear"]');
    assert.ok(await page.isHidden('#paperScope'));
    await click('[data-view="all"]');
    assert.equal(await page.inputValue('#mState'),'');
    await open('mentors.html?state=email');
    assert.ok(await page.isChecked('#mEmail'));
    await page.selectOption('#mState','expanded');
    await page.selectOption('#mOrder','year');
    const count = await page.evaluate(() => {
      const all = Object.values(SITE_DATA.schoolExtra).flatMap(s=>s.mentors || []);
      const newest = all.map(m=>m.facultyAddedAt || '').sort().pop();
      return all.filter(m=>m.facultyAddedAt===newest && m.email).length;
    });
    assert.ok((await page.innerText('#mCount')).startsWith('共 ' + count + ' 位'));
    const years = await page.locator('.mentor-research summary span').allTextContents();
    assert.ok(years.length && years[0].startsWith('2026'));
    await page.selectOption('#pageNumber','3');
    await page.reload();
    assert.equal(await page.inputValue('#pageNumber'),'3');
    assert.equal(await page.inputValue('#mOrder'),'year');
    assert.ok(await page.isChecked('#mEmail'));
    await page.fill('#mKey','没有匹配的关键词');
    assert.ok(await page.isVisible('#mEmpty'));
    await click('#mApplied [data-clear="mKey"]');
    assert.equal(await page.inputValue('#pageNumber'),'1');
    assert.equal(await page.inputValue('#mState'),'expanded');
    await click('#mApplied [data-clear="mState"]');
    await page.fill('#mKey','王晓东 120986');
    assert.match(await page.innerText('#mentorGrid'),/Dual-tube/);
    await click('#mentorGrid .mentor-platform a');
    await page.waitForSelector('#mentorGrid article:nth-child(2)');
    assert.equal(await page.inputValue('#mUnit'),'材料科学与光电技术学院');
    assert.equal(await page.inputValue('#mSchool'),'中国科学院大学');
    assert.ok(!await page.isChecked('#mEmail'));
    await page.setViewportSize({width:320,height:740});
    assert.ok(!await page.isVisible('.research-quick'));
    await click('#mClear');
    assert.ok(await page.isVisible('.research-quick'));
    await page.selectOption('#mState','expanded');
    await page.check('#mEmail');
    await page.selectOption('#mOrder','school');
    await page.selectOption('#pageNumber','2');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),320);
    assert.ok(await page.evaluate(()=>document.querySelector('#mentorGrid').getBoundingClientRect().top < innerHeight / 2));
    await page.setViewportSize({width:1280,height:900});
    await open('database.html?m=' + encodeURIComponent('复旦大学'));
    await click('.more-faculty summary');
    assert.ok(await page.locator('.more-faculty .mentor-mini:visible').count()>0);
    await click('.unit-links a:has-text("化学系")');
    await page.waitForSelector('#mentorGrid article');
    assert.equal(await page.inputValue('#mSchool'),'复旦大学');
    assert.equal(await page.inputValue('#mUnit'),'化学系');
    await page.selectOption('#mState','reviewed');
    await page.fill('#mKey','纳米');
    await page.reload();
    assert.equal(await page.inputValue('#mUnit'),'化学系');
    assert.equal(await page.inputValue('#mState'),'reviewed');
    assert.equal(await page.inputValue('#mKey'),'纳米');
    assert.match(await page.innerText('#mentorGrid'),/李晓民/);
    await page.selectOption('#mSchool','大连交通大学');
    assert.equal(await page.inputValue('#mUnit'),'');
    await click('#mClear');
    assert.equal(await page.inputValue('#mState'),'');
    assert.equal(await page.inputValue('#mSchool'),'');
    for (const [alias,name] of [['北大','北京大学'],['北师大','北京师范大学'],['西北大','西北大学']]) {
      await page.fill('#mKey',alias);
      const expected = await page.evaluate(s => window.SITE_DATA.schoolExtra[s].mentors.length,name);
      assert.ok(expected > 0 && (await page.innerText('#mCount')).startsWith('共 ' + expected + ' 位'),alias);
      const platforms = await page.locator('#mentorGrid .mentor-platform').allTextContents();
      assert.ok(platforms.length && platforms.every(t => t.startsWith(name)),alias);
    }
    await page.fill('#mKey','华东师大陈缙泉');
    assert.equal(await page.locator('#mentorGrid article').count(),1);
    assert.match(await page.innerText('#mentorGrid'),/Unravel Excited State Chirality/);
    await page.fill('#mKey','张旭');
    assert.equal(await page.locator('#mentorGrid article').count(),2);
    await page.selectOption('#mState','reviewed');
    assert.equal(await page.locator('#mentorGrid article').count(),1);
    assert.match(await page.innerText('#mentorGrid'),/大连交通大学/);
    await click('#mClear');
    await page.fill('#mKey','大连交通大学 张吉亮');
    assert.match(await page.innerText('#mentorGrid'),/博士招生目录/);
    await click('#mentorGrid .add-magnet');
    await page.reload();
    assert.equal(await page.innerText('#savedTotal'),'2');
    await click('#mentorGrid .use-mentor');
    assert.match(await page.inputValue('#genPlatform'),/锂离子电池/);
    await open('index.html');
    await page.fill('#globalSearch','南开大学王余');
    await click('#gsResults .gs-item:has-text("王余")');
    await page.waitForSelector('#mentorGrid .paper-citation',{state:'attached'});
    assert.equal(await page.locator('#mentorGrid article').count(),1);
    assert.match(await page.innerText('#mentorGrid'),/ethylene carbonate/i);
    assert.ok(await page.isVisible('.voice-missing'));
    await open('index.html');
    await page.fill('#globalSearch','北航 王华明 学生评价 10.7513/j.issn.1004-7638.2024.06.001');
    await click('#gsResults .gs-paper');
    await page.waitForSelector('.selected-work');
    assert.match(await page.innerText('.selected-work'),/高性能金属结构材料激光增材制造技术研究进展/);
    assert.ok(await page.isVisible('.student-voices[open] li'));
    await open('mentors.html?state=project&paper=recent&q=' + encodeURIComponent('韩铁龙 钨铜'));
    assert.match(await page.innerText('#mentorGrid'),/高强韧高电导纳米层状钨铜复合材料/);
    assert.match(await page.innerText('#mentorGrid'),/国家自然科学基金/);
    assert.equal(await page.getAttribute('#mentorGrid a:has-text("项目出处")','href'),
      await page.getAttribute('#mentorGrid .mentor-sources a','href'));
    assert.ok(await page.locator('#mentorGrid .paper-citation').count());
    await open('mentors.html?state=masters&q=085510');
    assert.match(await page.innerText('#mentorGrid'),/硕士名录专业/);
    assert.match(await page.innerText('#mentorGrid'),/机器人工程/);
    await page.fill('#mKey','崔晶 085510');
    assert.equal(await page.locator('#mentorGrid article').count(),1);
    await page.selectOption('#mState','programs');
    assert.ok(await page.isVisible('#mEmpty'));
    await open('mentors.html?state=programs&q=0805');
    assert.match(await page.innerText('#mentorGrid'),/博士名录专业/);
    await page.fill('#mKey','0805 卞梦颖 低维磁性');
    assert.match(await page.innerText('#mentorGrid'),/卞梦颖/);
    assert.equal(await page.locator('#mentorGrid article').count(),1);
    await open('mentors.html?state=team&q=' + encodeURIComponent('先进纤维材料全国重点实验室'));
    assert.match(await page.innerText('#mentorGrid'),/朱美芳/);
    await open('index.html');
    await page.fill('#globalSearch','清华 张政军 学生评价');
    await click('#gsResults .gs-item:has-text("张政军")');
    await page.waitForSelector('.student-voices[open] blockquote');
    assert.match(await page.innerText('.student-voices'),/王玉泉/);
    assert.match(await page.innerText('.student-voices'),/原页未标日期/);
    assert.equal(await page.locator('.voice-origin a').first().getAttribute('href'),'https://www.mse.tsinghua.edu.cn/info/1051/1732.htm');
    await open('database.html');
    await page.fill('#fKey','复旦 赵东元 学生评价');
    await click('#schoolBody .s-name-link');
    await click('.mentor-mini:has-text("赵东元") .voice-link');
    await page.waitForSelector('.student-voices[open] li');
    assert.equal(await page.locator('.student-voices li').count(),3);
    assert.equal(await page.locator('.student-voices li:has-text("李伟") blockquote').count(),0);
    await page.setViewportSize({width:320,height:740});
    await open('mentors.html?voices=all');
    for (const mode of ['all','named']) {
      await page.selectOption('#mVoices',mode);
      await page.reload();
      assert.equal(await page.inputValue('#mVoices'),mode);
      const checked = await page.evaluate(mode => {
        const all = Object.entries(SITE_DATA.schoolExtra).flatMap(([school,s]) =>
          (s.mentors || []).flatMap(m => (m.voices || []).filter(v=>mode==='all'||v.student)
            .map(v => [school,m.name,v.student || '原文未署名',v.url,v.quote || ''])));
        const shown = [];
        const pages = document.getElementById('pageNumber').options.length;
        for (let n=0; n<pages; n++) {
          if (n) document.getElementById('mNext').click();
          if (document.documentElement.scrollWidth > innerWidth) throw Error('评价页横向溢出');
          for (const li of document.querySelectorAll('#mentorGrid .student-voices[open] li')) {
            const card = li.closest('article');
            shown.push([card.querySelector('.mentor-platform').textContent.split(' · ')[0],
              card.querySelector('h3').firstChild.textContent.trim(),li.querySelector('strong').textContent,
              li.querySelector('a').getAttribute('href'),li.querySelector('blockquote')?.textContent.slice(1,-1) || '']);
          }
        }
        return {shown:shown.sort(),expected:all.sort()};
      },mode);
      assert.ok(checked.expected.length>0);
      assert.deepEqual(checked.shown,checked.expected);
      assert.ok((await page.innerText('#mCount')).includes(checked.shown.length + ' 条学生评价'));
      console.log('学生评价与出处核对',mode,checked.shown.length);
    }
    await click('#mClear');
    assert.equal(await page.inputValue('#mVoices'),'');
    assert.ok((await page.locator('#mVoices').boundingBox()).width > 140);
    await click('[data-view="papers"]');
    assert.equal(await page.inputValue('#mYear'),'1');
    await page.fill('#mKey','张政军');
    await page.press('#mKey','Enter');
    assert.ok(await page.locator('#mentorGrid .paper-citation').count() >= 2);
    await page.selectOption('#mYear','recent');
    await page.selectOption('#mVoices','named');
    await page.fill('#mKey','张政军 学生评价');
    await page.reload();
    assert.equal(await page.inputValue('#mYear'),'recent');
    assert.match(await page.innerText('#mCount'),/条学生评价 · \d+ 篇论文/);
    assert.ok(await page.isVisible('.student-voices[open] li'));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),320);
    await page.selectOption('#mYear','2023');
    await click('#mEmpty button');
    assert.equal(await page.inputValue('#mKey'),'张政军 学生评价');
    assert.equal(await page.inputValue('#mYear'),'');
    await click('[data-view="voices"]');
    assert.equal(await page.inputValue('#mVoices'),'all');
    await click('#mentorGrid .compare-pick');
    assert.ok(await page.isDisabled('#compareStart'));
    await click('#mClear');
    await page.fill('#mKey','张旭');
    await click('#mentorGrid .compare-pick');
    await page.reload();
    assert.equal(await page.locator('#compareNames button').count(),2);
    await click('#mentorGrid .compare-pick[aria-pressed=false]');
    await click('#compareStart');
    assert.equal(await page.locator('#compareBody thead th').count(),4);
    assert.equal(await page.locator('#compareBody thead th:has-text("张旭")').count(),2);
    assert.ok(await page.locator('#compareBody a[href*="1051/1732.htm"]').count());
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),320);
    await page.keyboard.press('Escape');
    assert.ok(!await page.isVisible('#mentorCompare'));
    await click('#mClear');
    await click('#mentorGrid .compare-pick');
    assert.equal(await page.locator('#compareNames button').count(),3);
    await click('#compareNames button:last-child');
    await click('#mentorGrid .compare-pick');
    await click('#mNext');
    await click('#compareStart');
    assert.ok(await page.locator('#compareBody a[href*="doi.org"]').count());
    await click('#compareClose');
    await click('#compareClear');
    await page.reload();
    assert.ok(!await page.isVisible('#compareBar'));
    await click('#facultyTools summary');
    await click('#facultyTools a[href="#groupLib"]');
    assert.equal(new URL(page.url()).hash,'#groupLib');
    console.log('导师对比、同名区分、搜索放宽条件、跨页保留与移除通过');
    await page.setViewportSize({width:1280,height:900});
    await open('my.html#score');
    assert.equal(await page.inputValue('#qA3'),'0');
    for (const [id,v] of Object.entries({qA1:85,qRank:3,qSize:40,qQuota:40})) await page.fill('#'+id,String(v));
    assert.match(await page.innerText('.calc-verdict'),/名额已覆盖/);
    await page.fill('#qRank','41');
    assert.match(await page.innerText('.calc-verdict'),/不能超过/);
    await open('admissions.html');
    assert.equal(await page.evaluate(()=>SITE_DATA.notices.some(n=>!n.verified && (noticeInfo(n).active || noticeInfo(n).date))),false);
    if (process.argv[2]) {
      assert.equal(await page.evaluate(()=>SITE_DATA.notices.some(n=>!n.verified && n.deadline)),false);
    }
    const deadline = '2027-01-10';
    await page.clock.setFixedTime(new Date(deadline+'T16:59:00+08:00'));
    assert.equal(await page.evaluate(d=>deadlineStatus(d,'17:00').days,deadline),0);
    await page.clock.setFixedTime(new Date(deadline+'T17:00:00+08:00'));
    assert.equal(await page.evaluate(d=>deadlineStatus(d,'17:00').text,deadline),'已截止');
    // 时间固定在 2027-01-10 17:00 北京时间。测试个人日程与校院范围，勿使用真实用户数据。
    await open('index.html');
    await page.fill('#globalSearch','华农 成果认定');
    await click('#gsResults a[href*="policy=scau"]');
    await page.waitForSelector('#policyDetails [data-save="policy-scau-merit"]');
    assert.match(await page.innerText('#policyDetails'),/人工智能与低空技术学院/);
    assert.ok(await page.isDisabled('#planExport'));
    await click('#policyDetails [data-save]');
    assert.equal(await page.locator('#policyDetails [data-save]').count(),0);
    await click('#policyDetails [data-show]');
    await page.waitForSelector('#countdownGrid [data-event="policy-scau-merit"]');
    assert.match(await page.innerText('#planMonth'),/2027 年 6 月/);
    await click('[data-step="1"]');
    assert.match(await page.innerText('#planMonth'),/2027 年 7 月/);
    await click('#tab-policy');
    await page.fill('#policyQuery','华工 六级');
    assert.match(await page.innerText('#policyDetails'),/此前取得/);
    assert.equal(await page.locator('#policyDetails [data-save]').count(),0);
    await page.fill('#policyQuery','无此院系和学校');
    assert.match(await page.innerText('#policyDetails'),/暂未收录/);
    await click('#policyDetails [data-action=reset]');
    await click('#policySchools [data-school=xidian]');
    assert.equal(await page.locator('#policyDetails [data-save]').count(),2);
    for (const width of [1440,1024,768,390,320]) {
      await page.setViewportSize({width,height:850});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
    }
    await click('#policyDetails [data-review]');
    assert.match(await page.inputValue('#planName'),/西安电子科技大学/);
    await page.fill('#planName','测试任务 <em>仅文本</em>');
    await page.fill('#planDate','2027-01-10');
    await page.fill('#planTime','16:59');
    await click('#planForm button.btn-primary');
    assert.match(await page.innerText('#planError'),/已过/);
    await page.fill('#planDate','2027-01-17');
    await page.fill('#planTime','18:00');
    await click('#planForm button.btn-primary');
    await page.waitForSelector('#countdownGrid [data-event^=task-]');
    assert.equal(await page.locator('.event-info h3 em').count(),0);
    assert.match(await page.innerText('#planHint'),/1 项提醒/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),320);
    const download = async selector => {
      const event = page.waitForEvent('download');
      await click(selector);
      return fs.readFileSync(await (await event).path(),'utf8');
    };
    const ics = (await download('#planExport')).replace(/\r\n /g,'');
    assert.equal(ics.match(/BEGIN:VEVENT/g).length,2);
    assert.match(ics,/DTSTART:20270117T100000Z/);
    assert.match(ics,/DTSTART;VALUE=DATE:20270630/);
    for (const n of [30,7,3,1]) assert.ok(ics.includes('TRIGGER:-P'+n+'D'));
    assert.equal(ics.match(/BEGIN:VALARM/g).length,7);
    await page.reload();
    await click('[data-scope=mine]');
    assert.equal(await page.locator('.plan-entry').count(),2);
    await click('[data-event^=task-] [data-action=toggle]');
    await click('[data-scope=done]');
    assert.equal(await page.locator('.plan-entry').count(),1);
    await click('.plan-entry [data-action=toggle]');
    await click('[data-scope=mine]');
    await click('[data-action=edit]');
    await page.fill('#planName','个人任务更新');
    await click('#planForm button.btn-primary');
    await open('index.html');
    assert.match(await page.innerText('#planAlert'),/1 项提醒/);
    await open('my.html#backup');
    const backup = JSON.parse(await download('#btnExportAll'));
    assert.equal(Object.keys(backup.data.by_schedule).length,2);
    await click('#tab-countdown');
    await click('[data-scope=mine]');
    page.once('dialog',d=>d.accept());
    await click('[data-event^=task-] [data-action=remove]');
    assert.equal(await page.locator('.plan-entry').count(),1);
    await click('#tab-backup');
    const restore = obj => page.setInputFiles('#importFile',{name:'test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(obj))});
    await restore({app:backup.app,version:2,data:{by_schedule:{'task-bad':{date:'2027-02-30',title:'非法日期',time:'',done:false}}}});
    await page.waitForSelector('#backupStatus.err');
    assert.equal(await page.evaluate(()=>Object.keys(Local.read('by_schedule')).length),1);
    page.once('dialog',d=>d.accept());
    await Promise.all([page.waitForEvent('load'),restore(backup)]);
    assert.equal(await page.evaluate(()=>Object.keys(Local.read('by_schedule')).length),2);
    await open('mentors.html#myContacts');
    await click('#magnetList a[href*="follow="]');
    await page.waitForSelector('#planDialog[open]');
    assert.match(await page.inputValue('#planName'),/跟进联系/);
    await click('#planCancel');
    console.log('校院政策、截止日期、日历增删改、跟进、备份恢复与 ICS 导出通过');
    // 核查回归。日历使用北京时间，来源不明的活动不能产生官方提醒。
    const deadlineAudit = await page.evaluate(()=>{
      const pending = SITE_DATA.policy.camps.filter(c=>c.sourcePending);
      const entry = Schedule.catalog.get('camp-ciac-2026');
      let invalid = false;
      try { planCalendar([{...entry,time:'24:01'}]); } catch (_) { invalid = true; }
      return {
        excluded: pending.length > 0 && pending.every(c=>!Schedule.catalog.has('camp-'+c.id)),
        title: entry.detail, time:entry.time, midnight:planCalendar([entry]).includes('DTSTART:20270106T160000Z'),
        invalid, label: Schedule.catalog.get('camp-sia-2026')?.before
      };
    });
    assert.equal(deadlineAudit.excluded,true);
    assert.match(deadlineAudit.title,/冬季科研训练营/);
    assert.equal(deadlineAudit.time,'24:00');
    assert.equal(deadlineAudit.midnight,true);
    assert.equal(deadlineAudit.invalid,true);
    assert.match(deadlineAudit.label,/日期前/);
    await open('database.html');
    await page.selectOption('#fEvidence','voice');
    const comparedSchools = await page.evaluate(()=>{
      const {schoolExtra} = SITE_DATA;
      const withVoices = Object.values(schoolExtra).filter(s=>s.mentors.some(m=>m.voices?.length)).length;
      return [withVoices,document.querySelectorAll('#schoolBody tr:not(.row-detail)').length];
    });
    assert.ok(comparedSchools[0] > 0);
    assert.equal(comparedSchools[1],comparedSchools[0]);
    assert.doesNotMatch(await page.innerText('#schoolBody'),/隐性要求|友好度|规模参考/);
    await page.selectOption('#fEvidence','');
    await page.selectOption('#fSort','paper');
    await click('#schoolBody .row-more');
    assert.match(await page.innerText('#schoolBody'),/人附论文/);
    await open('mentors.html');
    await page.fill('#mKey','西北工业大学 王海丰');
    assert.match(await page.innerText('#mentorGrid .mentor-date'),/待复核/);
    await click('#mentorGrid .use-mentor');
    assert.equal(await page.inputValue('#genPlatform'),'');
    await page.fill('#mKey','江南大学 张超锋');
    assert.match(await page.innerText('#mentorGrid .mentor-dir'),/半导体全产业链/);
    await page.fill('#mKey','10.1103/ww6w-f94m');
    assert.equal(await page.locator('#mentorGrid a[href="https://doi.org/10.1103/8fl3-19j8"]').count(),1);
    await page.fill('#mKey','10.1021/acsmaterialslett.0c00398');
    assert.match(await page.textContent('#mentorGrid .paper-citation'),/归属待复核/);
    await page.fill('#mKey','武汉理工大学 刘芙蓉');
    assert.match(await page.textContent('#mentorGrid .paper-citation'),/仅历史来源/);
    console.log('资料来源、院校覆盖、待核方向、论文勘误和 24:00 跨日导出通过');
    await open('camps.html');
    assert.equal(await page.evaluate(()=>SITE_DATA.policy.camps.some(c=>campInfo(c).uncertain && campInfo(c).apply)),false);
    await open('quiz.html');
    await click('#dailyPractice');
    await click('#revealBtn');
    await click('#missBtn');
    await page.keyboard.press('Space');
    assert.match(await page.innerText('#overallStat'),/错题本 1 题/);
    assert.deepEqual(errors,[]);
    console.log('通过 10 页 × 8 档宽度、内部链接、首页、分类搜索、冬令营、逐校院系筛选、同名导师、论文、志愿、计分、截止时刻及错题回归。');
  } finally {
    await browser.close();
    server.close();
  }
}
run().catch(e=>{console.error(e);process.exitCode=1;});
