// 只生成 iCalendar 文本。具体下载与日历订阅由用户决定。
(() => {
  'use strict';
  const day = 86400000;
  const stamp = date => date.toISOString().slice(0,19).replace(/[-:]/g,'') + 'Z';
  const text = value => String(value ?? '')
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g,'')
    .replace(/[\\;,]/g,'\\$&')
    .replace(/\r\n?|\n/g,'\\n');

  // 每行至多 75 个 UTF-8 字节，续行的开头空格也占一个字节。
  function fold(line) {
    let result = '', bytes = 0;
    for (const ch of line) {
      const code = ch.codePointAt(0);
      const size = code < 128 ? 1 : code < 2048 ? 2 : code < 65536 ? 3 : 4;
      if (bytes + size > 75) {
        result += '\r\n ';
        bytes = 1;
      }
      result += ch;
      bytes += size;
    }
    return result;
  }

  window.planCalendar = (events, now = new Date()) => {
    const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Baoyan Platform//Plan Calendar//ZH','CALSCALE:GREGORIAN'];
    for (const {id,title,date,time = '',url,detail} of events) {
      const midnight = new Date(date + 'T00:00:00Z');
      if (!Number.isFinite(+midnight) || midnight.toISOString().slice(0,10) !== date ||
          (time && time !== '24:00' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time))) {
        throw new RangeError('请核对日历日期和时间');
      }
      // 全天事件保持当地日期。只有明确给出时刻才将北京时间转换成 UTC。
      const start = time === '24:00' ? new Date(+midnight + 16 * 3600000)
        : new Date(date + 'T' + (time || '00:00') + ':00+08:00');
      lines.push('BEGIN:VEVENT','UID:' + encodeURIComponent(id) + '@baoyan-platform.local',
        'DTSTAMP:' + stamp(now),'SUMMARY:' + text(title),'TRANSP:TRANSPARENT');
      if (time) {
        lines.push('DTSTART:' + stamp(start));
      } else {
        lines.push('DTSTART;VALUE=DATE:' + date.replaceAll('-',''),
          'DTEND;VALUE=DATE:' + stamp(new Date(+midnight + day)).slice(0,8));
      }
      if (detail) lines.push('DESCRIPTION:' + text(detail));
      if (/^https?:\/\//i.test(url) && !/[\r\n]/.test(url)) {
        try {
          const link = new URL(url);
          if (!link.username && !link.password) lines.push('URL:' + link.href);
        } catch { /* 原文链接格式错误时保留日程 */ }
      }
      for (const days of [30,7,3,1]) {
        if (+start - days * day <= +now) continue;
        lines.push('BEGIN:VALARM','TRIGGER:-P' + days + 'D','ACTION:DISPLAY',
          'DESCRIPTION:' + text(title) + '（提前 ' + days + ' 天提醒）','END:VALARM');
      }
      lines.push('END:VEVENT');
    }
    lines.push('END:VCALENDAR');
    return lines.map(fold).join('\r\n') + '\r\n';
  };
})();
