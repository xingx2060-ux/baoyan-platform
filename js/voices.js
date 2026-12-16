// 仅摘录公开出处明确归属于学生的意见。保留原文未署名及未标日期的情况。
// quote 是原文连续摘录，summary 是本站整理。不要用导师自述或学校概述代替学生反馈。
(() => {
  'use strict';
  const records = [
    {
      "school": "清华大学",
      "name": "张政军",
      "voices": [
        {
          "student": "王玉泉",
          "role": "博士阶段",
          "topic": "论文修改",
          "source": "清华大学材料学院",
          "date": null,
          "url": "https://www.mse.tsinghua.edu.cn/info/1051/1732.htm",
          "summary": "王玉泉在 2008 年毕业，回忆读博时一篇论文经过十来轮修改，导师还建议补做实验。",
          "quote": "我从中深刻认识到了导师的严谨和细致"
        }
      ]
    },
    {
      "school": "北京大学",
      "name": "占肖卫",
      "voices": [
        {
          "student": "林禹泽",
          "role": "受访学生",
          "topic": "选题与合作",
          "source": "北京大学工学院转载《中国科学报》",
          "date": "2014-09-29",
          "url": "https://www.coe.pku.edu.cn/newsfocus/fast/6102.html",
          "summary": "林禹泽谈到选题自由度，举例说明同学想做的课题在组内缺少实验条件时，导师如何协调。",
          "quote": "占老师就亲自帮学生联系到其他组联合培养"
        }
      ]
    },
    {
      "school": "北京航空航天大学",
      "name": "王华明",
      "voices": [
        {
          "student": "孟翔",
          "role": "研三学生",
          "topic": "数据检查",
          "source": "北京航空航天大学新闻网",
          "date": "2018-11-30",
          "url": "https://news.buaa.edu.cn/info/1002/46580.htm",
          "summary": "孟翔谈到导师处理学术问题时，对图表和数据的要求很细。",
          "quote": "每一个细节王老师都会分外注意"
        },
        {
          "student": "刘梦婵",
          "role": "本科课堂",
          "topic": "课程体验",
          "source": "北京航空航天大学新闻网",
          "date": "2018-11-30",
          "url": "https://news.buaa.edu.cn/info/1002/46580.htm",
          "summary": "大三学生刘梦婵谈的是本科课堂体验。她觉得老师会用实际案例和科研经历串联知识点，听起来不枯燥。"
        }
      ]
    },
    {
      "school": "北京航空航天大学",
      "name": "宫声凯",
      "voices": [
        {
          "student": "",
          "role": "博士生",
          "topic": "初次交流",
          "source": "北京航空航天大学新闻网",
          "date": "2017-01-10",
          "url": "https://news.buaa.edu.cn/info/1052/41187.htm",
          "summary": "报道中一位博士生回忆初次见面时自己有些紧张，老师主动上前握手。",
          "quote": "这让我的心一下子温暖了起来。"
        }
      ]
    },
    {
      "school": "哈尔滨工业大学",
      "name": "费维栋",
      "voices": [
        {
          "student": "郭洪波",
          "role": "本科及研究生阶段",
          "topic": "独立思考",
          "source": "哈尔滨工业大学 · 哈工大报",
          "date": "2015-06-17",
          "url": "https://hitef.hit.edu.cn/2017/0311/c15690a288281/pagem.htm",
          "summary": "郭洪波回忆本科毕设时本校缺少实验条件，费维栋帮他联系了外校实验室。他也谈到老师对解决问题能力的培养。",
          "quote": "引导学生开发思维去寻求解决问题的方法"
        }
      ]
    },
    {
      "school": "复旦大学",
      "name": "赵东元",
      "voices": [
        {
          "student": "赵天聪",
          "role": "本科科研项目",
          "topic": "开题反馈",
          "source": "复旦大学新闻网",
          "date": "2023-09-20",
          "url": "https://news.fudan.edu.cn/2023/0920/c242a136931/page.htm",
          "summary": "赵天聪回忆参加本科“望道计划”时，提交开题报告后很快就收到了详细反馈。",
          "quote": "甚至精细到了中英文标点符号的区分使用"
        },
        {
          "student": "李伟",
          "role": "受访学生",
          "topic": "论文修改",
          "source": "复旦大学新闻网",
          "date": "2016-07-13",
          "url": "https://news.fudan.edu.cn/2016/0713/c968a61110/page.htm",
          "summary": "报道转述李伟的经历，赵东元回复邮件很快，投稿前会逐字修改学生论文。"
        },
        {
          "student": "田博之",
          "role": "校友访谈",
          "topic": "实验指导",
          "source": "复旦大学",
          "date": "2016-03-07",
          "url": "https://wmzx.fudan.edu.cn/90/2e/c20566a233518/page.htm",
          "summary": "这段访谈于 2005 年结集出版，2016 年在学校网站刊载。田博之回忆了自己初入实验室时的经历。",
          "quote": "他手把手地教我如何利用非水相合成介孔材料"
        }
      ]
    },
    {
      "school": "山东大学",
      "name": "赵国群",
      "voices": [
        {
          "student": "王桂龙",
          "role": "从学生到同事",
          "topic": "进度跟进",
          "source": "山东大学教师主页",
          "date": "2021-07-07",
          "url": "https://faculty.sdu.edu.cn/content.jsp?urltype=news.NewsContentUrl&wbnewsid=1651&wbtreeid=1091",
          "summary": "王桂龙说，成为同事后，见到老师仍会感到一些压力。",
          "quote": "每次见面，赵老师总是先问我们最近有没有进步"
        }
      ]
    },
    {
      "school": "西安交通大学",
      "name": "高义民",
      "voices": [
        {
          "student": "王怡然",
          "role": "博士生",
          "topic": "答辩准备",
          "source": "西安交通大学新闻网",
          "date": "2020-06-11",
          "url": "https://news.xjtu.edu.cn/info/1132/54539.htm",
          "summary": "王怡然回忆线上答辩前自己担心创新点说不清楚，导师多次帮忙检查演示材料。",
          "quote": "高老师不厌其烦帮我看，给我指出问题"
        }
      ]
    },
    {
      "school": "东华大学",
      "name": "朱美芳",
      "voices": [
        {
          "student": "成艳华",
          "role": "毕业后留组任教",
          "topic": "团队协作",
          "source": "东华大学",
          "date": "2023-09-10",
          "url": "https://www.dhu.edu.cn/2023/0910/c7783a419370/page.htm",
          "summary": "成艳华在留组任教后谈到，团队成员会一起应对研究中的困难。",
          "quote": "遇到困难时，大家集思广益，集中攻关"
        },
        {
          "student": "王世超",
          "role": "博士生",
          "topic": "自主选题",
          "source": "东华大学新闻网",
          "date": "2015-09-10",
          "url": "https://news.dhu.edu.cn/_t317/2015/0910/c7741a119030/pagem.psp",
          "summary": "校方报道转述王世超的看法，组内研究自主性较高，学生提出想法并说明理由后，导师会支持尝试。"
        },
        {
          "student": "邱天",
          "role": "入组初期",
          "topic": "提问与沟通",
          "source": "东华大学新闻网",
          "date": "2015-09-10",
          "url": "https://news.dhu.edu.cn/_t317/2015/0910/c7741a119030/pagem.psp",
          "summary": "邱天入组后提到，朱美芳希望学生主动交流，尤其在遇到问题或有新想法时及时提出。"
        }
      ]
    },
    {
      "school": "上海大学",
      "name": "钟云波",
      "voices": [
        {
          "student": "",
          "role": "校方“学生印象”栏目",
          "topic": "阅读与讨论",
          "source": "上海大学新闻网",
          "date": "2023-01-05",
          "url": "https://news.shu.edu.cn/info/1012/82194.htm",
          "summary": "学校的好导师评选报道收录了学生对师生沟通的描述，未列出个人姓名。",
          "quote": "督促我们阅读书籍，多写作、多商讨。"
        }
      ]
    },
    {
      "school": "安徽大学",
      "name": "朱满洲",
      "voices": [
        {
          "student": "康熙",
          "role": "博士毕业后留组",
          "topic": "科研态度",
          "source": "安徽大学",
          "date": "2023-08-21",
          "url": "https://www.ahu.edu.cn/2023/0819/c15129a313513/page.htm",
          "summary": "康熙从本科到博士阶段师从朱满洲，谈到老师对待科研的态度如何影响团队。",
          "quote": "积极与严谨的态度感染着团队的每一位成员"
        }
      ]
    }
  ];
  for (const {school,name,voices} of records) {
    const people = window.SITE_DATA.schoolExtra[school]?.mentors || [];
    const matches = people.filter(m => m.name === name);
    if (matches.length !== 1 || matches[0].voices) throw Error('学生评价无法唯一关联 ' + school + ' ' + name);
    const person = matches[0];
    person.voices = voices;
    person.voiceTopics = [...new Set(voices.map(v => v.topic))];
    person.voicesCheckedAt = '2026-12-16';
  }
})();
