// 学院师资页、学校教师主页和正式导师名录。资料核对日期与招生年度分别记录。
// 每个人保留原始出处。空院系表示仅确认所属学校或研究所。
(() => {
  'use strict';
  const data = window.SITE_DATA;
  const checkedAt = '2026-12-14';
  const facultyAddedAt = '2026-12-15';
  const batches = [
    {school:"中国农业大学", unit:"工学院", addedAt:"2026-12-16", checkedAt:"2026-12-15", people:[
      {"name":"殷成刚","title":"博导","dir":"新能源装备运维机器人与产品设计","url":"https://faculty.cau.edu.cn/ycg/","email":"cgyin@cau.edu.cn"},
      {"name":"何志祝","title":"博导","dir":"柔性电子与智能传感制造","url":"https://faculty.cau.edu.cn/hzz/list.htm","email":"zzhe@cau.edu.cn"},
      {"name":"张文强","title":"博导","dir":"仿生设计与制造","url":"https://faculty.cau.edu.cn/zwq/list.htm","email":"zhangwq@cau.edu.cn"}
    ]},
    {school:"中国科学院大学", unit:"材料科学与光电技术学院", addedAt:"2026-12-16", checkedAt:"2026-12-15", people:[
      {"name":"李彦超","title":"博导","dir":"低维量子系统与磁制冷材料","url":"https://people.ucas.ac.cn/~ycli","email":"ycli@ucas.ac.cn"},
      {"name":"王晓东","title":"博导","dir":"导电流体电磁测控与磁场应用","url":"https://people.ucas.ac.cn/~wangxiaodong","email":"xiaodong.wang@ucas.ac.cn"},
      {"name":"陈广超","title":"博导","dir":"碳量子材料与等离子体工程","url":"https://people.ucas.ac.cn/~chen","email":"gcchen@ucas.ac.cn"},
      {"name":"郑晓鹏","title":"博导","dir":"微纳材料生长与器件应用","url":"https://people.ucas.ac.cn/~xiaopengzheng","email":"zhengxiaopeng@ucas.ac.cn"},
      {"name":"闫清波","title":"博导","dir":"量子功能材料的计算与智能设计","url":"https://people.ucas.ac.cn/~yan","email":"yan@ucas.ac.cn"}
    ]},
    {school:"华东理工大学", unit:"材料科学与工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-15", people:[
      {"name":"李春忠","title":"博导","dir":"纳米能源材料与聚合物基复合材料","url":"https://clxy.ecust.edu.cn/2012/0329/c11483a108298/page.htm","email":"czli@ecust.edu.cn"},
      {"name":"蔡春华","title":"博导","dir":"氨基酸聚合物与高性能树脂复合材料","url":"https://clxy.ecust.edu.cn/4835/list.htm","email":"caichunhua@ecust.edu.cn"}
    ]},
    {school:"贵州大学", unit:"材料与冶金学院", addedAt:"2026-12-16", checkedAt:"2026-12-15", people:[
      {"name":"何力","title":"博导","dir":"聚合物共混改性与发泡材料","url":"https://mm.gzu.edu.cn/2013/1016/c3802a29764/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"熊玉竹","title":"博导","dir":"智能聚合物与橡胶复合材料","url":"https://mm.gzu.edu.cn/2013/1121/c3802a29862/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"谢海波","title":"博导","dir":"天然高分子再生与生物基合成高分子","url":"https://mm.gzu.edu.cn/2016/0912/c3802a29896/page.htm","email":"hbxie@gzu.edu.cn","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"刘其斌","title":"博导","dir":"功能陶瓷与激光材料加工","url":"https://mm.gzu.edu.cn/2013/1016/c3802a29789/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"邵姣婧","title":"博导","dir":"石墨烯等二维材料与电化学储能","url":"https://mm.gzu.edu.cn/2016/0912/c3802a29893/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"郑德一","title":"博导","dir":"压电陶瓷材料与器件","url":"https://mm.gzu.edu.cn/2013/1016/c3802a29824/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"鲁圣军","title":"博导","dir":"聚合物结构与有机无机复合材料","url":"https://mm.gzu.edu.cn/2013/1016/c3802a29846/page.htm","email":"sjlu@gzu.edu.cn","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"何敏","title":"博导","dir":"塑料阻燃增韧与碳纤维复合材料","url":"https://mm.gzu.edu.cn/2013/1015/c3802a29702/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"陈肖虎","title":"博导","dir":"有色金属冶金与环境工程","url":"https://mm.gzu.edu.cn/2013/1016/c3802a29842/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"黄润","title":"博导","dir":"多金属矿与二次资源综合利用","url":"https://mm.gzu.edu.cn/2016/0408/c3802a29874/page.htm","email":"rhuang@gzu.edu.cn","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"兰苑培","title":"博导","dir":"环境催化材料与冶金固废利用","url":"https://mm.gzu.edu.cn/2019/0927/c3802a121841/page.htm","email":"yplan@gzu.edu.cn","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"王海峰","title":"博导","dir":"金属提取与冶金环保","url":"https://mm.gzu.edu.cn/2013/1016/c3802a29802/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"王林珠","title":"博导","dir":"洁净钢与高温合金冶炼、金属腐蚀","url":"https://mm.gzu.edu.cn/2019/0929/c3802a121954/page.htm","email":"lzwang@gzu.edu.cn","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"吴复忠","title":"博导","dir":"冶金过程模拟与节能","url":"https://mm.gzu.edu.cn/2013/1015/c3802a29696/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"徐本军","title":"博导","dir":"锂电材料与冶金二次资源利用","url":"https://mm.gzu.edu.cn/2013/1016/c3802a29836/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"陈朝轶","title":"博导","dir":"短流程冶金与腐蚀防护","url":"https://mm.gzu.edu.cn/2013/1015/c3802a29690/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"梁益龙","title":"博导","dir":"金属基复合材料与疲劳断裂","url":"https://mm.gzu.edu.cn/2013/1015/c3802a29722/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"向嵩","title":"博导","dir":"金属组织性能与腐蚀防护","url":"https://mm.gzu.edu.cn/2013/1016/c3802a29743/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"赵飞","title":"博导","dir":"高性能金属结构材料与加工","url":"https://mm.gzu.edu.cn/2014/0326/c3802a29871/page.htm","email":"fzhao@gzu.edu.cn","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"黄朝文","title":"博导","dir":"钛合金强韧化与疲劳损伤","url":"https://mm.gzu.edu.cn/2019/0926/c3802a121780/page.htm","email":"cwhuang@gzu.edu.cn","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"欧梅桂","title":"博导","dir":"金属结构材料与纳米功能材料","url":"https://mm.gzu.edu.cn/2013/1016/c3802a29816/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"},
      {"name":"李伟","title":"博导","dir":"医用金属与有色金属塑性加工","url":"https://mm.gzu.edu.cn/2013/1016/c3802a29758/page.htm","sourceUrl":"https://mm.gzu.edu.cn/2022/1026/c18531a178787/page.htm","sourceLabel":"2022 年博导名录","note":"导师身份据学院 2022 年博导名录，研究方向据个人主页。请核对当届招生安排。"}
    ]},
    {school:"上海大学", unit:"材料科学与工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-15", people:[
      {"name":"刘国齐","title":"博导","dir":"先进耐火材料设计与低碳制备","url":"https://mat.shu.edu.cn/info/1193/17868.htm","email":"liuguoqi@shu.edu.cn"},
      {"name":"张小新","title":"博导","dir":"高纯金属与高温合金、定向凝固","url":"https://mat.shu.edu.cn/info/1079/28928.htm","email":"zhangxiaoxin@shu.edu.cn"},
      {"name":"孙强超","title":"硕导","dir":"冶金固废资源化与新能源材料","url":"https://mat.shu.edu.cn/info/1079/29298.htm","email":"qiangchao_sun@shu.edu.cn"}
    ]},
    {school:"福州大学", unit:"材料科学与工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-15", people:[
      {"name":"郑云","title":"博导","dir":"固态电池与氢能材料","url":"https://cl.fzu.edu.cn/info/1179/16771.htm","email":"yunzheng@fzu.edu.cn"},
      {"name":"温翠莲","title":"博导","dir":"二维纳米复合材料与生物医用材料","url":"https://cl.fzu.edu.cn/info/1179/19686.htm","email":"clwen@fzu.edu.cn"},
      {"name":"郑云鹏","title":"硕导","dir":"热电半导体薄膜与器件","url":"https://cl.fzu.edu.cn/info/1180/18304.htm","email":"zhengyp@fzu.edu.cn"},
      {"name":"萨百晟","title":"博导","dir":"人工智能材料设计与材料基因工程","url":"https://cl.fzu.edu.cn/info/1179/17257.htm","email":"bssa@fzu.edu.cn"}
    ]},
    {school:"广东工业大学", unit:"材料与能源学院", addedAt:"2026-12-16", checkedAt:"2026-12-15", people:[
      {"name":"董勇","title":"硕导","dir":"共晶高熵合金","url":"https://teacher.gdut.edu.cn/dongyong/zh_CN/yjfx/129227/content/1269.htm"},
      {"name":"王超","title":"博导","dir":"氢能技术与催化反应工程","url":"https://teacher.gdut.edu.cn/wangchao/zh_CN/index.htm"}
    ]},
    {school:"上海科技大学", unit:"物质科学与技术学院", addedAt:"2026-12-16", checkedAt:"2026-12-15", people:[
      {"name":"邓昊","title":"博导","dir":"拓扑磁性材料与中子散射","url":"https://spst.shanghaitech.edu.cn/spst_en/HaoDeng/list.htm","email":"denghao@shanghaitech.edu.cn"}
    ]},
    {school:"西南大学", unit:"材料与能源学院", addedAt:"2026-12-16", checkedAt:"2026-12-15", people:[
      {"name":"胡卫华","title":"博导","dir":"光学检测与传感","url":"https://fmae.swu.edu.cn/info/1189/3867.htm","email":"whhu@swu.edu.cn"},
      {"name":"宋群梁","title":"博导","dir":"太阳能电池与有机光电器件","url":"https://fmae.swu.edu.cn/info/1189/3879.htm","email":"qlsong@swu.edu.cn"},
      {"name":"刘英帅","title":"博导","dir":"功能纳米材料与微纳传感器","url":"https://fmae.swu.edu.cn/info/1189/3875.htm","email":"sliu@swu.edu.cn"}
    ]},
    {school:"沈阳工业大学", unit:"机械工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-15", people:[
      {"name":"郑鹏","title":"博导","dir":"数字化制造装备与复杂曲面设计","url":"https://mtc.sut.edu.cn/info/1861/19841.htm"},
      {"name":"孙凤","title":"博导","dir":"磁悬浮与压电驱动、制造装备","url":"https://mtc.sut.edu.cn/info/1861/20261.htm","email":"sunfeng@sut.edu.cn"},
      {"name":"雷蕾","title":"博导","dir":"轻合金板材连接与磨损疲劳","url":"https://mtc.sut.edu.cn/info/1571/12191.htm","email":"leilei@sut.edu.cn"},
      {"name":"郭忠峰","title":"博导","dir":"智能装备与机器视觉检测","url":"https://mtc.sut.edu.cn/info/1861/20441.htm","email":"guozf@sut.edu.cn"}
    ]},
    {school:"西安理工大学", unit:"材料学院", addedAt:"2026-12-16", checkedAt:"2026-12-15", people:[
      {"name":"贾磊","title":"博导","dir":"有色合金与复合材料、摩擦学","url":"https://clxy.xaut.edu.cn/info/1123/3230.htm","email":"jialei@xaut.edu.cn"},
      {"name":"邹军涛","title":"博导","dir":"异质双金属与粉末冶金、增材制造","url":"https://clxy.xaut.edu.cn/info/1123/2050.htm","email":"zoujuntao@xaut.edu.cn"},
      {"name":"梁淑华","title":"博导","dir":"电工材料与难熔金属粉末冶金","url":"https://clxy.xaut.edu.cn/info/1123/1919.htm","email":"liangsh@xaut.edu.cn"},
      {"name":"曹飞","title":"硕导","dir":"铜基复合材料与界面调控","url":"https://clxy.xaut.edu.cn/info/1124/3494.htm","email":"caofei@xaut.edu.cn"},
      {"name":"刘刚","title":"硕导","dir":"多主元合金与铸造高温合金","url":"https://clxy.xaut.edu.cn/info/1128/2655.htm","email":"liugang@xaut.edu.cn"}
    ]},
    {school:"中国科学院上海光学精密机械研究所", unit:"", addedAt:"2026-12-16", checkedAt:"2026-12-15", people:[
      {"name":"邵建达","title":"博导","dir":"光学制造与薄膜、精密检测","url":"https://people.ucas.ac.cn/~jdshao","email":"jdshao@siom.ac.cn"},
      {"name":"胡丽丽","title":"博导","dir":"激光玻璃与特种光纤","url":"https://people.ucas.ac.cn/~hulilisiom","email":"hulili@laserglass.com.cn"},
      {"name":"陈伟","title":"博导","dir":"固态激光材料光谱与缺陷","url":"https://people.ucas.ac.cn/~weichen2015","email":"weichen@mail.siom.ac.cn"},
      {"name":"张龙","title":"博导","dir":"红外光学材料与激光陶瓷","url":"https://people.ucas.ac.cn/~irglass","email":"lzhang@siom.ac.cn"}
    ]},
    {school:"云南大学", unit:"材料与能源学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"朱静","title":"博导","dir":"稀土发光材料与光功能","url":"https://sme.ynu.edu.cn/info/1004/1264.htm","email":"jzhu@ynu.edu.cn"},
      {"name":"黄荣","title":"博导","dir":"功能材料界面结构与原子尺度表征","url":"https://sme.ynu.edu.cn/info/1004/1324.htm"}
    ]},
    {school:"国防科技大学", unit:"理学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"李超","title":"博导","dir":"编码与密码理论","url":"https://www.scuec.edu.cn/info/1028/4091.htm","note":"资料来自高校公开讲座或专家介绍，院系及研究方向以介绍时为准。"},
      {"name":"黄建华","title":"博导","dir":"非线性偏微分方程与随机动力系统","url":"https://col-sci.gxmzu.edu.cn/info/4764/6654.htm","note":"资料来自高校公开讲座或专家介绍，院系及研究方向以介绍时为准。"},
      {"name":"屈龙江","title":"博导","dir":"密码学中的数学理论","url":"https://www.scuec.edu.cn/info/1028/4494.htm","note":"资料来自高校公开讲座或专家介绍，院系及研究方向以介绍时为准。"}
    ]},
    {school:"中央民族大学", unit:"理学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"冯帅","title":"博导","dir":"光子晶体与超构表面光场调控","url":"https://lxy.muc.edu.cn/info/1039/2263.htm","email":"shuaifeng@muc.edu.cn"}
    ]},
    {school:"东华大学", unit:"材料科学与工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"余诺","title":"硕导","dir":"纳米颗粒与杂化功能纤维","url":"https://cmse.dhu.edu.cn/2025/0228/c14707a359283/pagem.htm","email":"yunuo@dhu.edu.cn"},
      {"name":"陈烨","title":"博导","dir":"纤维循环再生与纤维级3D打印","url":"https://cmse.dhu.edu.cn/2018/0711/c14707a198824/page.htm"},
      {"name":"胡祖明","title":"博导","dir":"高分子材料成形与复合材料","url":"https://cmse.dhu.edu.cn/2018/0708/c14707a198672/pagem.htm","email":"hzm@dhu.edu.cn"}
    ]},
    {school:"太原理工大学", unit:"材料科学与工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"郭鹍鹏","title":"博导","dir":"有机光电材料与钙钛矿太阳能电池","url":"https://cl.tyut.edu.cn/info/1102/15215.htm"}
    ]},
    {school:"中国石油大学（华东）", unit:"材料科学与工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"李春玲","title":"博导","dir":"纳米防腐涂层与非晶合金","url":"https://mse.upc.edu.cn/_s199/2018/1204/c13593a187758/page.psp","email":"lichunling@upc.edu.cn"},
      {"name":"张大磊","title":"博导","dir":"金属腐蚀防护与无损检测","url":"https://mse.upc.edu.cn/2018/1218/c13591a187719/page.htm"},
      {"name":"韩彬","title":"博导","dir":"材料表面工程与焊接技术","url":"https://mse.upc.edu.cn/2018/1203/c13597a187933/page.htm","email":"hanbin@upc.edu.cn"},
      {"name":"曹宁","title":"博导","dir":"热处理与碳基功能材料","url":"https://mse.upc.edu.cn/2018/1202/c13591a187726/page.htm","email":"caoning@upc.edu.cn"}
    ]},
    {school:"新疆大学", unit:"材料科学与工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"陈凤娟","title":"博导","dir":"光电催化材料","url":"https://clxy.xju.edu.cn/info/1044/1178.htm"}
    ]},
    {school:"安徽大学", unit:"材料科学与工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"李广","title":"博导","dir":"磁性材料与器件、新能源材料","url":"https://eie.hfit.edu.cn/2025/1023/c322a1370/page.htm","note":"资料来自高校公开讲座或专家介绍，院系及研究方向以介绍时为准。"},
      {"name":"毕红","title":"博导","dir":"碳点荧光与磷光材料","url":"https://www.scuec.edu.cn/hcxy/info/1038/4201.htm","note":"资料来自高校公开讲座或专家介绍，院系及研究方向以介绍时为准。"}
    ]},
    {school:"北京林业大学", unit:"材料科学与技术学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"陈胜","title":"博导","dir":"木质纤维素能源与光热功能材料","url":"https://linxy.henau.edu.cn/info/1065/3787.htm","note":"资料来自高校公开讲座或专家介绍，院系及研究方向以介绍时为准。"}
    ]},
    {school:"昆明理工大学", unit:"材料科学与工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"黎振华","title":"博导","dir":"增材制造与合金铸造、耐磨材料","url":"https://clxy.kmust.edu.cn/info/1153/2945.htm"},
      {"name":"段永华","title":"博导","dir":"合金设计与金属表面处理","url":"https://clxy.kmust.edu.cn/info/1153/2114.htm","email":"duanyh@kust.edu.cn"}
    ]},
    {school:"上海科技大学", unit:"物质科学与技术学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"任毅","title":"博导","dir":"有机光电材料与高分子化学","url":"https://spst.shanghaitech.edu.cn/ry/list.htm","email":"renyi@shanghaitech.edu.cn"},
      {"name":"高得伟","title":"博导","dir":"催化剂设计与新型催化方法","url":"https://spst.shanghaitech.edu.cn/2020/1010/c2349a57793/page.htm","email":"gaodw@shanghaitech.edu.cn"},
      {"name":"杨波","title":"博导","dir":"计算催化与材料设计","url":"https://spst.shanghaitech.edu.cn/yb/list.htm"}
    ]},
    {school:"湘潭大学", unit:"材料科学与工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"林建国","title":"博导","dir":"医用钛合金、锌合金与块体非晶合金","url":"https://clxy.xtu.edu.cn/info/1023/4587.htm","email":"lin_j_g@xtu.edu.cn"},
      {"name":"吕蓬勃","title":"硕导","dir":"多孔材料与能源材料计算设计","url":"https://clxy.xtu.edu.cn/info/1023/8116.htm","email":"pengbo.lyu@xtu.edu.cn"}
    ]},
    {school:"东北林业大学", unit:"材料科学与工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"韩世岩","title":"博导","dir":"松香资源与生物质光电催化材料","url":"https://cailiao.nefu.edu.cn/info/2933/11250.htm"},
      {"name":"杨晨辉","title":"博导","dir":"农林生物质结构调控与光电应用","url":"https://cailiao.nefu.edu.cn/lchgzy/info/1007/1595.htm","email":"yangch@nefu.edu.cn"},
      {"name":"肖少良","title":"博导","dir":"木材仿生与功能化、木质纤维胶接","url":"https://cailiao.nefu.edu.cn/info/2993/11440.htm","email":"shaoliangxiao@nefu.edu.cn"}
    ]},
    {school:"河南科技大学", unit:"材料科学与工程学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"刘勇","title":"博导","dir":"铜合金功能材料与表面处理","url":"https://cl.haust.edu.cn/info/1283/6362.htm","email":"liuyong@haust.edu.cn"}
    ]},
    {school:"中国科学院半导体研究所", unit:"", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"骆军委","title":"博导","dir":"半导体能带工程与低维量子结构","url":"https://people.ucas.ac.cn/~jwluo","email":"jwluo@semi.ac.cn"},
      {"name":"牛智川","title":"博导","dir":"半导体量子结构材料与器件","url":"https://people.ucas.ac.cn/~niuzhichuan","email":"zcniu@semi.ac.cn"},
      {"name":"吴远大","title":"博导","dir":"光无源芯片与光电子材料","url":"https://people.ucas.ac.cn/~wuyuanda","email":"wuyuanda@semi.ac.cn"}
    ]},
    {school:"中国科学院苏州纳米技术与纳米仿生研究所", unit:"先进材料研究部", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"吕卫帮","title":"博导","dir":"碳纳米管组装与纳米复合材料","url":"https://sinano.cas.cn/sourcedb/zw/zjrck/201311/t20131122_3983445.html","email":"wblv2013@sinano.ac.cn","sourceUrl":"https://sinano.cas.cn/rczp/kyzp/202509/t20250902_7957842.html","sourceLabel":"研究部介绍"},
      {"name":"康黎星","title":"博导","dir":"低维电子材料的生长与组装","url":"https://sinano.cas.cn/sourcedb/zw/zjrck/202205/t20220507_6444754.html","email":"lxkang2013@sinano.ac.cn","sourceUrl":"https://sinano.cas.cn/rczp/kyzp/202512/t20251230_8071837.html","sourceLabel":"研究部介绍"}
    ]},
    {school:"中国科学院苏州纳米技术与纳米仿生研究所", unit:"", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"孙科伟","title":"博导","dir":"表面分子化学与低维碳基纳米结构","url":"https://sinano.cas.cn/sourcedb/zw/zjrck/202601/t20260109_8101369.html","email":"kwsun2025@sinano.ac.cn"},
      {"name":"曾诚","title":"博导","dir":"微纳精准组装与纤维编织","url":"https://sinano.cas.cn/sourcedb/zw/zjrck/202406/t20240614_7188608.html","email":"czeng2024@sinano.ac.cn"},
      {"name":"王锦","title":"博导","dir":"气凝胶与热管理材料","url":"https://sinano.cas.cn/sourcedb/zw/zjrck/201608/t20160809_4649010.html","email":"jwang2014@sinano.ac.cn"}
    ]},
    {school:"北京理工大学", unit:"材料学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"穆道斌","title":"博导","dir":"锂电电极材料与固态电解质","url":"https://mse.bit.edu.cn/szdw/jgml/nyyhjclxg/fc338127a786451e94e17a413e88bc9c.htm","email":"mudb@bit.edu.cn"},
      {"name":"姚莹","title":"博导","dir":"碳基电池材料与动力电池回收","url":"https://mse.bit.edu.cn/szdw/jgml/nyyhjclxg/d813b38d042b4c0e80a5d2d1ac18aa6c.htm","email":"yaoying@bit.edu.cn"},
      {"name":"高洪才","title":"博导","dir":"锂离子、钠离子电池与固态储能","url":"https://mse.bit.edu.cn/szdw/jgml/nyyhjclxg/09f9dda96bc1472fb0953a1a6d636bd4.htm","email":"gaohc@bit.edu.cn"},
      {"name":"苏岳锋","title":"博导","dir":"二次电池与锂电新型正极材料","url":"https://mse.bit.edu.cn/szdw/jgml/nyyhjclxg/94864e189a5e411ba725ef84e1f38057.htm","email":"suyuefeng@bit.edu.cn"}
    ]},
    {school:"广西大学", unit:"资源环境与材料学院", addedAt:"2026-12-16", checkedAt:"2026-12-16", people:[
      {"name":"冯庆革","title":"博导","dir":"固废利用与水泥混凝土","url":"https://zyhjcl.gxu.edu.cn/info/1013/1507.htm","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"},
      {"name":"朱艳秋","title":"博导","dir":"有色金属衍生物与材料应用","url":"https://zyhjcl.gxu.edu.cn/info/1013/1491.htm","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"},
      {"name":"潘道成","title":"博导","dir":"无机半导体光电材料与量子点","url":"https://zyhjcl.gxu.edu.cn/info/1013/2099.htm","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"},
      {"name":"张刚生","title":"博导","dir":"珍珠层生物矿化","url":"https://zyhjcl.gxu.edu.cn/info/1013/1027.htm","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"},
      {"name":"封金鹏","title":"博导","dir":"矿物材料与资源综合利用","url":"https://zyhjcl.gxu.edu.cn/info/1013/2251.htm","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"},
      {"name":"张亚斌","title":"博导","dir":"微纳结构材料仿生制备与表界面","url":"https://zyhjcl.gxu.edu.cn/info/1013/2352.htm","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"},
      {"name":"刘焘","title":"博导","dir":"有机光电材料与器件","url":"https://zyhjcl.gxu.edu.cn/info/1013/2344.htm","email":"liutaozhx@gxu.edu.cn","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"},
      {"name":"王欣鹏","title":"博导","dir":"吸附材料与分离技术","url":"https://zyhjcl.gxu.edu.cn/info/1013/2483.htm","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"},
      {"name":"刘美男","title":"博导","dir":"先进储能器件","url":"https://zyhjcl.gxu.edu.cn/info/1013/3622.htm","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"},
      {"name":"李玉琼","title":"博导","dir":"矿物浮选与界面物理化学","url":"https://zyhjcl.gxu.edu.cn/info/1013/2853.htm","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"},
      {"name":"潘家鸿","title":"博导","dir":"环境能源与光电催化","url":"https://zyhjcl.gxu.edu.cn/info/1013/3621.htm","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"},
      {"name":"程芳超","title":"博导","dir":"生物质分离与高值化利用","url":"https://zyhjcl.gxu.edu.cn/info/1013/3623.htm","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"},
      {"name":"孙建平","title":"博导","dir":"生物质可穿戴传感与复合材料","url":"https://zyhjcl.gxu.edu.cn/info/1013/3625.htm","sourceUrl":"https://zyhjcl.gxu.edu.cn/szdw/dsfc/bssds.htm","sourceLabel":"学院博导名录"}
    ]},
    {school:"北京航空航天大学", unit:"航空发动机研究院", checkedAt:"2026-12-15", people:[
      {"name":"王赢","title":"博导","dir":"材料力学性能评价与轻量化结构","url":"https://shi.buaa.edu.cn/YingWang/zh_CN/index.htm","email":"ywang1@buaa.edu.cn"}
    ]},
    {school:"北京师范大学", unit:"文理学院", checkedAt:"2026-12-15", people:[
      {"name":"林柳","title":"博导","dir":"能源材料表界面化学与小分子电催化","url":"https://fas.bnu.edu.cn/jyjg/xsgk/hxx1/xsszhx/hxfx2/24311d0757414b78aa967c3c03dc71de.htm","email":"linliu@mail.bnu.edu.cn"},
      {"name":"何本钊","title":"博导","dir":"炔类聚合与聚集诱导发光材料","url":"https://fas.bnu.edu.cn/jyjg/xsgk/hxx1/xsszhx/hxfx2/c25cde522bcf4cf9a5480213c4cb0c92.htm","email":"hebenzhao@bnu.edu.cn"}
    ]},
    {school:"复旦大学", unit:"材料科学系", checkedAt:"2026-12-15", people:[
      {"name":"李文武","title":"博导","dir":"先进晶体管材料与集成电路器件","url":"https://mse.fudan.edu.cn/3f/10/c23093a409360/page.htm","email":"liwenwu@fudan.edu.cn"},
      {"name":"于志强","title":"博导","dir":"新型复合材料结构","url":"https://mse.fudan.edu.cn/bc/1f/c23098a244767/page.psp","email":"yuzhiqiang@fudan.edu.cn"}
    ]},
    {school:"上海交通大学", unit:"机械与动力工程学院", checkedAt:"2026-12-15", people:[
      {"name":"仵斯","title":"博导","dir":"储能与热管理复合材料","url":"https://me.sjtu.edu.cn/teacher_directory1/wusi.html"}
    ]},
    {school:"华东师范大学", unit:"化学与分子工程学院", checkedAt:"2026-12-15", people:[
      {"name":"张琪伟","title":"博导","dir":"超分子化学与有机发光材料","url":"https://faculty.ecnu.edu.cn/_s34/zqw/main.psp","email":"qwzhang@chem.ecnu.edu.cn"},
      {"name":"王媛媛","title":"博导","dir":"功能材料与绿色催化","url":"https://faculty.ecnu.edu.cn/_s34/wyy2/main.psp","email":"yywang@chem.ecnu.edu.cn"}
    ]},
    {school:"华东师范大学", unit:"物理学院", checkedAt:"2026-12-15", people:[
      {"name":"胡志高","title":"博导","dir":"光电材料与二维半导体微纳器件","url":"https://faculty.ecnu.edu.cn/_s41/hzg/main.psp","email":"zghu@ee.ecnu.edu.cn"}
    ]},
    {school:"华东师范大学", unit:"精密光谱科学与技术高等研究院", checkedAt:"2026-12-15", people:[
      {"name":"陈缙泉","title":"博导","dir":"超快时间分辨手性光谱","url":"https://faculty.ecnu.edu.cn/_s29/cjq/main.psp","email":"jqchen@lps.ecnu.edu.cn"},
      {"name":"胡梦云","title":"博导","dir":"超快激光检测与加工","url":"https://faculty.ecnu.edu.cn/_s29/hmy2/main.psp","email":"myhu@phy.ecnu.edu.cn"}
    ]},
    {school:"中国科学技术大学", unit:"微尺度物质科学国家研究中心", checkedAt:"2026-12-15", people:[
      {"name":"姜娟","title":"博导","dir":"低维量子材料与界面电子结构","url":"https://faculty.ustc.edu.cn/jiangjuan/zh_CN/index/992789/list/index.htm"}
    ]},
    {school:"中国科学技术大学", unit:"核科学技术学院", checkedAt:"2026-12-15", people:[
      {"name":"毛世峰","title":"硕导","dir":"等离子体与材料相互作用","url":"https://faculty.ustc.edu.cn/sfmao/zh_CN/index.htm"}
    ]},
    {school:"山东大学", unit:"机械工程学院", checkedAt:"2026-12-15", people:[
      {"name":"宋清华","title":"博导","dir":"高性能加工技术与智能装备","url":"https://faculty.sdu.edu.cn/songqinghua/zh_CN/kyxm/560511/list/index.htm"},
      {"name":"刘盾","title":"博导","dir":"难加工材料磨料射流加工","url":"https://faculty.sdu.edu.cn/liudun1/zh_CN/index.htm"}
    ]},
    {school:"山东大学", unit:"晶体材料全国重点实验室", checkedAt:"2026-12-15", people:[
      {"name":"李妍璐","title":"博导","dir":"功能晶体设计与构效关系","url":"https://sklcm.sdu.edu.cn/info/1106/1699.htm","email":"liyanlu@sdu.edu.cn"}
    ]},
    {school:"山东大学", unit:"化学与化工学院", checkedAt:"2026-12-15", people:[
      {"name":"谭业邦","title":"博导","dir":"高分子化学与物理","url":"https://faculty.sdu.edu.cn/tanyebang/zh_CN/index.htm"},
      {"name":"朱庆增","title":"博导","dir":"有机硅材料与高性能聚合物","url":"https://faculty.sdu.edu.cn/zhuqingzeng/zh_CN/yjfx/401243/content/3545.htm","email":"qzzhu@sdu.edu.cn"}
    ]},
    {school:"武汉大学", unit:"资源与环境科学学院", checkedAt:"2026-12-15", people:[
      {"name":"李进军","title":"博导","dir":"环境催化与环境材料","url":"https://jszy.whu.edu.cn/lijinjun/zh_CN/"},
      {"name":"陈朝吉","title":"博导","dir":"生物质材料结构设计与功能化","url":"https://jszy.whu.edu.cn/chenchaoji/zh_CN/more/1358339/jsjjgd/index.htm","email":"chenchaojili@whu.edu.cn"}
    ]},
    {school:"中南大学", unit:"机电工程学院", checkedAt:"2026-12-15", people:[
      {"name":"高成德","title":"博导","dir":"增材制造与3D打印","url":"https://faculty.csu.edu.cn/gaochengde/zh_CN/yjfx/52215/content/4913.htm","email":"gaochengde@csu.edu.cn"},
      {"name":"王聪","title":"博导","dir":"超快激光制造与传感器","url":"https://faculty.csu.edu.cn/wangcong/","email":"wangcong@csu.edu.cn"}
    ]},
    {school:"电子科技大学", unit:"物理学院", checkedAt:"2026-12-15", people:[
      {"name":"邢丽丽","title":"博导","dir":"压电纳米材料与表界面工程","url":"https://faculty.uestc.edu.cn/xinglili/zh_CN/index.htm","email":"xinglili@uestc.edu.cn"}
    ]},
    {school:"国防科技大学", unit:"电子科学学院", checkedAt:"2026-12-15", people:[
      {"name":"王世练","title":"博导","dir":"认知无线通信","url":"https://informatics.xmu.edu.cn/info/1084/5138.htm","note":"方向据高校学术报告的主讲人简介整理，现任单位与招生安排请另行确认。"}
    ]},
    {school:"国防科技大学", unit:"智能科学学院", checkedAt:"2026-12-15", people:[
      {"name":"范大鹏","title":"博导","dir":"超精密测量与误差补偿","url":"https://www.hnust.edu.cn/sylm/xsjz/9b0efef81a3944ff93e355cde9ec6d70.htm","note":"方向据高校学术报告的主讲人简介整理，现任单位与招生安排请另行确认。"}
    ]},
    {school:"北京科技大学", unit:"高精尖学院", checkedAt:"2026-12-15", people:[
      {"name":"韩修柱","title":"博导","dir":"轻质合金与复合材料","url":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/2025-03-25/355.html","email":"hanxzh@ustb.edu.cn"},
      {"name":"邓世清","title":"博导","dir":"磁电功能薄膜与电子显微表征","url":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/2024-04-25/349.html","email":"sqdeng@ustb.edu.cn"},
      {"name":"李卫东","title":"博导","dir":"集成计算材料工程与材料设计","url":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/2024-04-25/348.html","email":"weidong_li@ustb.edu.cn"}
    ]},
    {school:"河北工业大学", unit:"机械工程学院", checkedAt:"2026-12-15", people:[
      {"name":"薛洁","title":"硕导","dir":"精密机械机构动力学","url":"https://mes.hebut.edu.cn/szdw/jsml/ckx/3cf66e90347448cebc858201a59c5b7b.htm"},
      {"name":"季文彬","title":"硕导","dir":"精密加工与增减材复合制造","url":"https://mes.hebut.edu.cn/szdw/jsml/jxx/218f3e52567843c7b42aef80063796b3.htm"}
    ]},
    {school:"合肥工业大学", unit:"电气与自动化工程学院", checkedAt:"2026-12-15", people:[
      {"name":"徐少军","title":"博导","dir":"高电压与放电等离子体","url":"https://faculty.hfut.edu.cn/xushaojun/zh_CN/index.htm","email":"shaojun.xu@hfut.edu.cn"},
      {"name":"姜卫东","title":"博导","dir":"新能源利用与储能技术","url":"https://faculty.hfut.edu.cn/jwd/zh_CN/zdylm/540713/list/index.htm"}
    ]},
    {school:"西南交通大学", unit:"机械工程学院", checkedAt:"2026-12-15", people:[
      {"name":"李炜","title":"博导","dir":"金属材料组织调控与摩擦学","url":"https://faculty.swjtu.edu.cn/liwei123/zh_CN/xsxx/112870/list/index.htm"}
    ]},
    {school:"广西大学", unit:"轻工与食品工程学院", checkedAt:"2026-12-15", people:[
      {"name":"聂双喜","title":"博导","dir":"清洁造纸","url":"https://gxulif.gxu.edu.cn/info/1661/10240.htm"}
    ]},
    {school:"西北大学", unit:"光子学研究所", checkedAt:"2026-12-15", people:[
      {"name":"徐新龙","title":"博导","dir":"超快光学与微纳光学","url":"https://ippt.nwu.edu.cn/info/1038/1330.htm"}
    ]},
    {school:"南昌大学", unit:"材料科学与工程学院", checkedAt:"2026-12-15", people:[
      {"name":"周杨波","title":"博导","dir":"二维材料结构与物性调控","url":"https://phy.ujs.edu.cn/info/1005/4905.htm","note":"资料来自江苏大学学术报告中的主讲人简介，院名沿用报告当时的称呼。"}
    ]},
    {school:"武汉科技大学", unit:"先进材料与纳米技术研究院", checkedAt:"2026-12-15", people:[
      {"name":"常帅","title":"博导","dir":"单分子电导与纳米材料性能","url":"https://xjcl.wust.edu.cn/info/2362/1231.htm","email":"schang23@wust.edu.cn"}
    ]},
    {school:"武汉科技大学", unit:"先进耐火材料全国重点实验室（武汉）", checkedAt:"2026-12-15", people:[
      {"name":"付绿平","title":"博导","dir":"轻量化耐火材料与耐火炉衬","url":"https://refcerm.wust.edu.cn/info/1332/10433.htm","note":"院系按校方实验室人物报道归类。"}
    ]},
    {school:"武汉科技大学", unit:"物理与力学学院", checkedAt:"2026-12-15", people:[
      {"name":"许超","title":"硕导","dir":"超硬材料合成与理论设计","url":"https://wlylx.wust.edu.cn/info/1611/20671.htm"}
    ]},
    {school:"兰州理工大学", unit:"机电工程学院", checkedAt:"2026-12-15", people:[
      {"name":"刘涛","title":"博导","dir":"机械设计与复杂型面精密制造","url":"https://zdcs.nuaa.edu.cn/zdcsyzd/article/abstract/20260503","note":"院系和方向据论文作者简介整理，当前招生信息请查学院通知。"},
      {"name":"赵荣珍","title":"博导","dir":"旋转机械故障诊断与动力学","url":"https://zdcs.nuaa.edu.cn/zdcsyzd/article/abstract/20240209","note":"院系和方向据论文作者简介整理，当前招生信息请查学院通知。"}
    ]},
    {school:"湘潭大学", unit:"物理与光电工程学院", checkedAt:"2026-12-15", people:[
      {"name":"李俊","title":"硕导","dir":"二维层状材料制备与光探测","url":"https://wlxy.xtu.edu.cn/info/1015/2223.htm","email":"lijun@xtu.edu.cn"}
    ]},
    {school:"济南大学", unit:"山东省绿色与智能建筑材料重点实验室", checkedAt:"2026-12-15", people:[
      {"name":"黄世峰","title":"博导","dir":"水泥基压电复合材料","url":"https://chengxin.ujn.edu.cn/tdcy1/js.htm","sourceUrl":"https://sdbmlab.ujn.edu.cn/info/1003/1040.htm","sourceLabel":"实验室固定人员","note":"方向取自实验室公开的水泥基压电复合材料项目，当前课题请另行确认。"}
    ]},
    {school:"湖北大学", unit:"分子诊断与精准治疗研究中心", checkedAt:"2026-12-15", people:[
      {"name":"曹宇","title":"硕导","dir":"纳米诊疗材料","url":"https://mdpt.hubu.edu.cn/info/1016/1183.htm","email":"caoyu@hubu.edu.cn"}
    ]},
    {school:"湖北大学", unit:"化学化工学院", checkedAt:"2026-12-15", people:[
      {"name":"周立群","title":"博导","dir":"催化材料","url":"https://fhclxb.buaa.edu.cn/article/doi/10.13801/j.cnki.fhclxb.20210330.004?pageType=en","note":"院系和方向据论文作者简介整理，当前招生信息请查学院通知。"}
    ]},
    {school:"中国科学院苏州纳米技术与纳米仿生研究所", unit:"创新实验室", checkedAt:"2026-12-15", people:[
      {"name":"崔义","title":"博导","dir":"能源催化材料与表面科学","url":"https://sinano.cas.cn/sourcedb/zw/zjrck/201605/t20160503_4594883.html","sourceUrl":"https://www5.zzu.edu.cn/hxgc/info/1130/6044.htm","sourceLabel":"课题组介绍"}
    ]},
    {school:"清华大学", unit:"材料学院", people:[
      {"name":"李千","title":"博导","dir":"非线性光学与超快动力学、太赫兹器件","url":"https://www.mse.tsinghua.edu.cn/info/1024/1633.htm"},
      {"name":"潘峰","title":"博导","dir":"薄膜结构与性能调控","url":"https://www.mse.tsinghua.edu.cn/info/1024/1617.htm","email":"panf@mail.tsinghua.edu.cn"},
      {"name":"张政军","title":"博导","dir":"纳米材料、环境污染物检测","url":"https://www.mse.tsinghua.edu.cn/info/1024/1578.htm","email":"zjzhang@tsinghua.edu.cn"}
    ]},
    {school:"清华大学", unit:"机械工程系", people:[
      {"name":"赵海燕","title":"博导","dir":"焊接与连接、成形制造","url":"https://me.tsinghua.edu.cn/info/1103/2418.htm","email":"hyzhao@tsinghua.edu.cn"},
      {"name":"孙振国","title":"博导","dir":"光机电一体化","url":"https://me.tsinghua.edu.cn/info/1107/1661.htm","email":"sunzhg@tsinghua.edu.cn"},
      {"name":"刘大猛","title":"博导","dir":"表界面能量耗散与超快光谱检测","url":"https://me.tsinghua.edu.cn/info/1122/3510.htm","email":"ldm@tsinghua.edu.cn"}
    ]},
    {school:"北京大学", unit:"材料科学与工程学院", people:[
      {"name":"王永刚","title":"博导","dir":"极端条件下的无机固体化学","url":"https://www.mse.pku.edu.cn/info/1220/1883.htm","email":"ygw@pku.edu.cn"},
      {"name":"王前","title":"博导","dir":"碳材料模拟、热电与压电材料","url":"https://www.mse.pku.edu.cn/info/1463/3061.htm"},
      {"name":"肖勋","title":"博导","dir":"射线探测和光电探测材料","url":"https://www.mse.pku.edu.cn/info/1221/3816.htm","email":"xunxiao@pku.edu.cn"},
      {"name":"占肖卫","title":"博导","dir":"有机与高分子光电材料","url":"https://www.mse.pku.edu.cn/info/1223/1251.htm","email":"xwzhan@pku.edu.cn"},
      {"name":"杨槐","title":"博导","dir":"光响应分子与软体机器人","url":"https://www.mse.pku.edu.cn/info/1474/3122.htm","email":"yanghuai@pku.edu.cn"},
      {"name":"吴水林","title":"博导","dir":"抗感染生物材料","url":"https://www.mse.pku.edu.cn/info/1220/1921.htm","email":"slwu@pku.edu.cn"},
      {"name":"高鑫","title":"博导","dir":"低维纳米碳材料","url":"https://www.mse.pku.edu.cn/info/1204/2531.htm","email":"gaoxin-cnc@pku.edu.cn"},
      {"name":"邵元龙","title":"博导","dir":"智能纤维与纺丝物理化学","url":"https://www.mse.pku.edu.cn/info/1216/2002.htm","email":"shaoyuanlong@pku.edu.cn"}
    ]},
    {school:"北京航空航天大学", unit:"材料科学与工程学院", people:[
      {"name":"李岩","title":"博导","dir":"金属智能材料和生物医用材料","url":"https://shi.buaa.edu.cn/liyan2/zh_CN/index.htm"},
      {"name":"王祥瑞","title":"博导","dir":"纳米材料生物安全","url":"https://shi.buaa.edu.cn/wangxiangrui/zh_CN/index/211357/list/index.htm"},
      {"name":"张跃","title":"博导","dir":"高温和超高温陶瓷","url":"https://shi.buaa.edu.cn/zhangyue/zh_CN/index.htm"},
      {"name":"郑瑞晓","title":"博导","dir":"轻质高强金属多尺度组织调控","url":"https://shi.buaa.edu.cn/zhengruixiao/zh_CN/"},
      {"name":"朱言言","title":"博导","dir":"金属结构材料增材制造","url":"https://mse.buaa.edu.cn/info/1044/2399.htm","email":"zhuyy@buaa.edu.cn"}
    ]},
    {school:"北京航空航天大学", unit:"航空发动机研究院", people:[
      {"name":"郭文启","title":"博导","dir":"高温合金等高温结构材料","url":"https://shi.buaa.edu.cn/guowenqi/zh_CN/index.htm","email":"guowenqi@buaa.edu.cn"}
    ]},
    {school:"北京航空航天大学", unit:"机械工程及自动化学院", people:[
      {"name":"朱伟军","title":"博导","dir":"复合材料结构3D打印","url":"https://me.buaa.edu.cn/info/1041/9543.htm","email":"zhuweijun@buaa.edu.cn"},
      {"name":"刘若晨","title":"博导","dir":"功能复合材料与智能结构","url":"https://me.buaa.edu.cn/info/1041/9575.htm","email":"liuruochen@buaa.edu.cn"}
    ]},
    {school:"北京理工大学", unit:"材料学院", people:[
      {"name":"范群波","title":"博导","dir":"钛合金、陶瓷金属复合材料与涂层","url":"https://mse.bit.edu.cn/szdw/jgml/yljggcxg/52311d3e72a142e8b07ef9307bc1db7f.htm","email":"fanqunbo@bit.edu.cn"},
      {"name":"叶玉胜","title":"博导","dir":"新型储能与电池材料","url":"https://mse.bit.edu.cn/szdw/jgml/nyyhjclxg/a9641ef46a704bd8a40705e1456ca11d.htm"},
      {"name":"张朝晖","title":"博导","dir":"陶瓷与金属陶瓷复合材料","url":"https://mse.bit.edu.cn/szdw/jgml/yljggcxg/f1d5312598dc42f1ababa6b0660beeef.htm","email":"zhang@bit.edu.cn"}
    ]},
    {school:"北京师范大学", unit:"物理与天文学院", people:[
      {"name":"殷志平","title":"博导","dir":"理论与计算凝聚态物理","url":"https://faculty.bnu.edu.cn/yinzhiping/zh_CN/index.htm"},
      {"name":"沈卡","title":"博导","dir":"自旋电子学、磁振子学","url":"https://faculty.bnu.edu.cn/kashen/zh_CN/zhym/330623/list/index.htm"}
    ]},
    {school:"北京师范大学", unit:"化学学院", people:[
      {"name":"李猛","title":"博导","dir":"有机光电功能材料与超分子化学","url":"https://faculty.bnu.edu.cn/limeng/zh_CN/index/385244/list/index.htm"},
      {"name":"杨清正","title":"博导","dir":"光驱动聚合物","url":"https://faculty.bnu.edu.cn/yangqingzheng/zh_CN/zhym/78559/list/index.htm"}
    ]},
    {school:"北京师范大学", unit:"文理学院", people:[
      {"name":"宋德魁","title":"博导","dir":"石墨烯等纳米材料及导电界面","url":"https://faculty.bnu.edu.cn/songdekui/zh_CN/more/376597/jsjjgd/index.htm"}
    ]},
    {school:"北京师范大学", unit:"新材料研究院", people:[
      {"name":"陈晓","title":"副研究员","dir":"热能转换、相变储能与热管理材料","url":"https://iam.bnu.edu.cn/yjtd/ddb7a1a2670647e78cbc792839acb5e1.htm","sourceUrl":"https://iam.bnu.edu.cn/rcpy/a584ff28dd374cc6875ce2004e4253e2.htm","sourceLabel":"研究生指导记录","email":"xiaochen@bnu.edu.cn","note":"研究院列有联合指导记录，当前招生院系与培养资格请向学校确认。"}
    ]},
    {school:"南开大学", unit:"材料科学与工程学院", people:[
      {"name":"陈闪山","title":"博导","dir":"光催化分解水制氢","url":"https://mse.nankai.edu.cn/css/list.htm","email":"sschen@nankai.edu.cn"},
      {"name":"宁帅","title":"博导","dir":"功能氧化物薄膜和信息功能器件","url":"https://mse.nankai.edu.cn/ns/list.htm","email":"sning@nankai.edu.cn"},
      {"name":"王余","title":"博导","dir":"电化学界面动力学及能源材料","url":"https://mse.nankai.edu.cn/wy2/list.psp","email":"yuwang@nankai.edu.cn"},
      {"name":"言天英","title":"博导","dir":"功能材料计算与分子动力学","url":"https://mse.nankai.edu.cn/yty/list.htm","email":"tyan@nankai.edu.cn"}
    ]},
    {school:"天津大学", unit:"材料科学与工程学院", people:[
      {"name":"张翔","title":"博导","dir":"石墨烯增强铜基复合材料","url":"https://mse.tju.edu.cn/info/1141/3131.htm","email":"zhangxiang@tju.edu.cn"},
      {"name":"赵冬冬","title":"博导","dir":"金属基复合材料设计与组织调控","url":"https://mse.tju.edu.cn/info/1141/2300.htm"},
      {"name":"闫帅","title":"博导","dir":"陶瓷摩擦学","url":"https://mse.tju.edu.cn/info/1142/2054.htm","email":"yanshuai@tju.edu.cn"},
      {"name":"康建立","title":"博导","dir":"纳米多孔合金储能与金属基复合材料","url":"https://mse.tju.edu.cn/info/1144/2636.htm","email":"jianlikang@tju.edu.cn"}
    ]},
    {school:"天津大学", unit:"机械工程学院", people:[
      {"name":"陈发泽","title":"博导","dir":"激光增减材制造","url":"https://me.tju.edu.cn/info/2070/39521.htm","email":"faze.chen@tju.edu.cn"},
      {"name":"何春雷","title":"博导","dir":"超精密加工机理","url":"https://me.tju.edu.cn/info/2070/40311.htm"}
    ]},
    {school:"大连理工大学", unit:"材料科学与工程学院", people:[
      {"name":"房灿峰","title":"博导","dir":"镁合金及复合材料、电磁改性","url":"https://faculty.dlut.edu.cn/fcf/zh_CN/index.htm"},
      {"name":"康慧君","title":"博导","dir":"高性能铜合金、热电材料","url":"https://faculty.dlut.edu.cn/2013025027/zh_CN/index.htm","email":"kanghuijun@dlut.edu.cn"},
      {"name":"吴爱民","title":"博导","dir":"能源器件与表面改性","url":"https://faculty.dlut.edu.cn/aiminwu/zh_CN/index/736367/list/index.htm"}
    ]},
    {school:"大连理工大学", unit:"机械工程学院", people:[
      {"name":"吴东江","title":"博导","dir":"激光与材料相互作用","url":"https://faculty.dlut.edu.cn/WUDJ/zh_CN/index.htm"},
      {"name":"刘伟嵬","title":"博导","dir":"智能与绿色制造","url":"https://faculty.dlut.edu.cn/liuweiwei/zh_CN/index.htm"},
      {"name":"牛方勇","title":"博导","dir":"激光增材制造","url":"https://faculty.dlut.edu.cn/niufangyong/zh_CN/index.htm"}
    ]},
    {school:"吉林大学", unit:"材料科学与工程学院", people:[
      {"name":"鄢俊敏","title":"博导","dir":"金属催化及能源材料","url":"https://dmse.jlu.edu.cn/info/1151/5874.htm"},
      {"name":"王慧远","title":"博导","dir":"轻合金凝固与组织控制","url":"https://icfs.jlu.edu.cn/info/1041/1106.htm","email":"wanghuiyuan@jlu.edu.cn"},
      {"name":"陈鹏","title":"博导","dir":"先进轻合金","url":"https://icfs.jlu.edu.cn/info/1041/2739.htm","email":"pchen21@jlu.edu.cn"},
      {"name":"贾海龙","title":"博导","dir":"轻合金组织调控与制备","url":"https://icfs.jlu.edu.cn/info/1041/2745.htm","email":"jiahailong@jlu.edu.cn"},
      {"name":"管凯","title":"博导","dir":"轻合金设计与制备","url":"https://icfs.jlu.edu.cn/info/1041/2765.htm","email":"kguan@jlu.edu.cn"}
    ]},
    {school:"东北大学", unit:"材料科学与工程学院", people:[
      {"name":"牛红志","title":"博导","dir":"钛铝金属间化合物与特种钛合金","url":"https://faculty.neu.edu.cn/niuhongzhi/zh_CN/index.htm"},
      {"name":"赵晓丽","title":"博导","dir":"医用金属、亚稳合金与钛合金","url":"https://faculty.neu.edu.cn/zhaoxl/zh_CN/index.htm"},
      {"name":"何竹风","title":"硕导","dir":"多主元合金微结构设计","url":"https://faculty.neu.edu.cn/hezhufeng/en/more/254570/jsjjgd/index.htm"}
    ]},
    {school:"东北大学", unit:"数字钢铁全国重点实验室", people:[
      {"name":"田勇","title":"博导","dir":"高性能金属材料与先进制备","url":"https://faculty.neu.edu.cn/tianyong/zh_CN/index/78592/list/index.htm"}
    ]},
    {school:"哈尔滨工业大学", unit:"材料科学与工程学院", people:[
      {"name":"费维栋","title":"博导","dir":"电介质陶瓷薄膜及缺陷调控","url":"https://homepage.hit.edu.cn/feiweidong"},
      {"name":"蔡伟","title":"博导","dir":"先进功能材料","url":"https://homepage.hit.edu.cn/caiwei"},
      {"name":"孟祥龙","title":"博导","dir":"形状记忆合金与热喷涂耐热涂层","url":"https://homepage.hit.edu.cn/mengxianglong?lang=zh"},
      {"name":"张涛","title":"博导","dir":"柔性显示透明微结构设计","url":"https://homepage.hit.edu.cn/zhangtaohit"},
      {"name":"魏尊杰","title":"博导","dir":"铝镁合金铸造","url":"https://homepage.hit.edu.cn/weizunjie?lang=zh"},
      {"name":"姜巨福","title":"博导","dir":"合金和复合材料半固态加工","url":"https://homepage.hit.edu.cn/jiangjufu?lang=zh"}
    ]},
    {school:"哈尔滨工业大学", unit:"机电工程学院", people:[
      {"name":"于广滨","title":"博导","dir":"激光增材制造与传动机械","url":"https://homepage.hit.edu.cn/yuguangbin","email":"yugb@hit.edu.cn"},
      {"name":"杨晓冬","title":"博导","dir":"智能制造与特种加工","url":"https://homepage.hit.edu.cn/yangxiaodong","email":"xdyang@hit.edu.cn"}
    ]},
    {school:"复旦大学", unit:"材料科学系", people:[
      {"name":"梁子骐","title":"博导","dir":"有机功能材料与能量转换","url":"https://mse.fudan.edu.cn/bc/11/c23093a244753/page.htm","email":"zqliang@fudan.edu.cn"}
    ]},
    {school:"复旦大学", unit:"智能材料与未来能源创新学院", people:[
      {"name":"步文博","title":"博导","dir":"医用功能材料和无机生物化学","url":"https://icome.fudan.edu.cn/26/7b/c49294a730747/page.htm","email":"wbbu@fudan.edu.cn"}
    ]},
    {school:"复旦大学", unit:"化学系", people:[
      {"name":"李晓民","title":"博导","dir":"荧光纳米晶与介孔材料","url":"https://chemistry.fudan.edu.cn/_s169/63/ee/c45137a680942/page.psp","email":"lixm@fudan.edu.cn"},
      {"name":"赵东元","title":"博导","dir":"有序介孔材料的界面组装","url":"https://chemistry.fudan.edu.cn/_s169/63/fe/c45137a680958/page.psp","email":"dyzhao@fudan.edu.cn"},
      {"name":"周亚明","title":"博导","dir":"多孔材料合成与应用","url":"https://chemistry.fudan.edu.cn/_s169/64/00/c45137a680960/page.psp","email":"ymzhou@fudan.edu.cn"},
      {"name":"周锡庚","title":"博导","dir":"稀土金属有机化合物","url":"https://chemistry.fudan.edu.cn/_s169/63/ff/c45137a680959/page.psp","email":"xgzhou@fudan.edu.cn"},
      {"name":"孙忠明","title":"博导","dir":"主族团簇与金属键","url":"https://chemistry.fudan.edu.cn/46/4a/c45137a738890/page.htm","email":"zmsun@fudan.edu.cn"},
      {"name":"李伟","title":"博导","dir":"分子筛与介孔复合材料","url":"https://chemistry.fudan.edu.cn/64/e2/c45148a681186/page.htm","email":"weilichem@fudan.edu.cn"},
      {"name":"冯玮","title":"博导","dir":"稀土发光纳米材料与成像","url":"https://chemistry.fudan.edu.cn/63/e8/c45137a680936/page.htm","email":"fengweifd@fudan.edu.cn"}
    ]},
    {school:"同济大学", unit:"材料科学与工程学院", people:[
      {"name":"刘冠宇","title":"博导","dir":"压电与铁电材料、光电催化","url":"https://smse.tongji.edu.cn/info/2176/7483.htm","email":"gyliu@tongji.edu.cn"},
      {"name":"程洪飞","title":"博导","dir":"金属基纳米材料晶相调控","url":"https://smse.tongji.edu.cn/info/2176/7495.htm","email":"cheng_hongfei@tongji.edu.cn"},
      {"name":"杨龙","title":"博导","dir":"晶态与非晶态材料结构","url":"https://smse.tongji.edu.cn/info/1824/7499.htm","email":"long_yang@tongji.edu.cn"},
      {"name":"徐洋","title":"博导","dir":"智能软物质","url":"https://smse.tongji.edu.cn/info/1825/7648.htm","email":"yxu@tongji.edu.cn"},
      {"name":"李晨","title":"博导","dir":"水泥混凝土与减碳","url":"https://smse.tongji.edu.cn/info/1823/7575.htm","email":"lichen_0712@tongji.edu.cn"}
    ]},
    {school:"上海交通大学", unit:"材料科学与工程学院", people:[
      {"name":"尚文","title":"博导","dir":"仿生热能与红外探测材料","url":"https://smse.sjtu.edu.cn/people/detail_new/20174","email":"shangwen@sjtu.edu.cn"},
      {"name":"刘韬","title":"博导","dir":"高熵催化材料与氢能","url":"https://smse.sjtu.edu.cn/people/detail_new/43018"},
      {"name":"曾小勤","title":"博导","dir":"材料基因工程、镁合金设计","url":"https://smse.sjtu.edu.cn/people/detail_new/20365","email":"xqzeng@sjtu.edu.cn"},
      {"name":"冯凯","title":"博导","dir":"高熵合金及镍基合金","url":"https://smse.sjtu.edu.cn/people/detail_new/20295","email":"fengkai@sjtu.edu.cn"}
    ]},
    {school:"上海交通大学", unit:"机械与动力工程学院", people:[
      {"name":"张敬伟","title":"博导","dir":"镜像增材制造","url":"https://me.sjtu.edu.cn/teacher_directory1/zhangjingwei.html","email":"jw.zhang@sjtu.edu.cn"}
    ]},
    {school:"华东师范大学", unit:"物理与电子科学学院", people:[
      {"name":"方俊锋","title":"博导","dir":"半导体器件和太阳能电池","url":"https://phy.ecnu.edu.cn/16/c3/c5681a333507/page.htm"},
      {"name":"刘少华","title":"博导","dir":"多孔聚合物等功能材料","url":"https://jobs.ecnu.edu.cn/product/recruit/website/RecruitNoticeViewNew.jsp?FM_SYS_ID=hdsfdx_hr&entityId=D45242EAF2CB446F9B1DD04F633CEF29","email":"shliu@phy.ecnu.edu.cn"},
      {"name":"黄素梅","title":"博导","dir":"纳米荧光材料制备与应用","url":"https://faculty.ecnu.edu.cn/_s41/hsm/main.psp","email":"smhuang@phy.ecnu.edu.cn"},
      {"name":"付圣","title":"博导","dir":"单结与叠层钙钛矿光伏器件","url":"https://faculty.ecnu.edu.cn/_s41/fs2/main.psp","email":"sfu@phy.ecnu.edu.cn"}
    ]},
    {school:"华东师范大学", unit:"化学与分子工程学院", people:[
      {"name":"黄爱生","title":"博导","dir":"分子筛膜与分离材料","url":"https://faculty.ecnu.edu.cn/_s34/has/main.psp","email":"huangash@chem.ecnu.edu.cn"}
    ]},
    {school:"华东师范大学", unit:"物理学院", people:[
      {"name":"熊少兵","title":"博导","dir":"有机与杂化半导体界面","url":"https://faculty.ecnu.edu.cn/_s41/xsb/main.psp","email":"sbxiong@phy.ecnu.edu.cn"}
    ]},
    {school:"华东师范大学", unit:"精密光谱科学与技术高等研究院", people:[
      {"name":"冯东海","title":"博导","dir":"超短脉冲激光与低维半导体","url":"https://faculty.ecnu.edu.cn/_s29/fdh/main.psp","email":"dhfeng@phy.ecnu.edu.cn"}
    ]},
    {school:"南京大学", unit:"现代工程与应用科学学院", people:[
      {"name":"季殿祥","title":"博导","dir":"功能氧化物薄膜及器件","url":"https://eng.nju.edu.cn/jdx/main.htm","email":"dxji@nju.edu.cn"},
      {"name":"毛鹏","title":"博导","dir":"团簇物理与纳米材料沉积","url":"https://eng.nju.edu.cn/mp/mainm.psp"},
      {"name":"张晔","title":"教授 · 博导","dir":"金属凝胶、功能材料、生物电子器件","url":"https://eng.nju.edu.cn/zy/mainm.htm","email":"yezhang@nju.edu.cn"},
      {"name":"姚淑华","title":"博导","dir":"功能晶体生长","url":"https://eng.nju.edu.cn/ysh/mainm.htm","email":"shyao@nju.edu.cn"},
      {"name":"牛善远","title":"博导","dir":"功能材料设计与制备","url":"https://eng.nju.edu.cn/nsy/main.psp","email":"nius@nju.edu.cn"},
      {"name":"杨玉荣","title":"博导","dir":"铁电、多铁薄膜和异质结构","url":"https://eng.nju.edu.cn/yyr/mainm.htm","email":"yangyr@nju.edu.cn"}
    ]},
    {school:"南京大学", unit:"先进制造学院", people:[
      {"name":"陈朝见","title":"博导","dir":"仿生高分子与功能软材料表面加工","url":"https://same.nju.edu.cn/info/1014/1071.htm","email":"chenc@nju.edu.cn"},
      {"name":"孙浩滢","title":"博导","dir":"功能氧化物薄膜与电光器件","url":"https://same.nju.edu.cn/info/1014/1055.htm","email":"hysun@nju.edu.cn"}
    ]},
    {school:"东南大学", unit:"材料科学与工程学院", people:[
      {"name":"王丹芊","title":"博导","dir":"工程材料腐蚀防护","url":"https://smse.seu.edu.cn/_t637/2025/0325/c2590a522874/page.htm"},
      {"name":"林均霖","title":"博导","dir":"水泥基材料纳米工程","url":"https://smse.seu.edu.cn/2022/1101/c2590a425422/page.htm","email":"jl_lin@seu.edu.cn"},
      {"name":"刘诚","title":"博导","dir":"工程材料多尺度模拟","url":"https://smse.seu.edu.cn/_t637/2018/0627/c2590a231666/page.htm","email":"chengliu@seu.edu.cn"},
      {"name":"左文强","title":"博导","dir":"胶凝材料流变学","url":"https://smse.seu.edu.cn/2022/1101/c2590a425418/pagem.htm","email":"wenqiangzuo@seu.edu.cn"}
    ]},
    {school:"东南大学", unit:"机械工程学院", people:[
      {"name":"章寅","title":"博导","dir":"增材制造等先进制造技术","url":"https://me.seu.edu.cn/zy1/list.htm","email":"yin.zhang@seu.edu.cn"},
      {"name":"李楠垭","title":"博导","dir":"微波增材制造","url":"https://me.seu.edu.cn/lny/list.htm","email":"nanya.li@seu.edu.cn"}
    ]},
    {school:"浙江大学", unit:"材料科学与工程学院", people:[
      {"name":"王智宇","title":"博导","dir":"半导体光催化、光学玻璃与陶瓷","url":"https://person.zju.edu.cn/wangzhiyu/0.html","email":"wangzhiyu@zju.edu.cn"},
      {"name":"刘涌","title":"博导","dir":"特种玻璃及熔制工艺仿真","url":"https://person.zju.edu.cn/yong_homepage"},
      {"name":"范修林","title":"博导","dir":"锂钠钾二次电池","url":"https://person.zju.edu.cn/0019022","email":"xlfan@zju.edu.cn"},
      {"name":"刘小强","title":"博导","dir":"铁电与多铁陶瓷、第一性原理计算","url":"https://person.zju.edu.cn/xqliu","email":"xqliu@zju.edu.cn"}
    ]},
    {school:"中国科学技术大学", unit:"微尺度物质科学国家研究中心", people:[
      {"name":"茅瓅波","title":"博导","dir":"生物结构解析与仿生材料","url":"https://faculty.ustc.edu.cn/maolibo/zh_CN/index.htm"}
    ]},
    {school:"中国科学技术大学", unit:"化学与材料科学学院", people:[
      {"name":"崔林松","title":"博导","dir":"有机发光材料及钙钛矿器件","url":"https://faculty.ustc.edu.cn/cuilinsong/zh_CN/index/997287/list/"},
      {"name":"杨上峰","title":"博导","dir":"富勒烯功能材料","url":"https://faculty.ustc.edu.cn/yangshangfeng"}
    ]},
    {school:"中国科学技术大学", unit:"核科学技术学院", people:[
      {"name":"叶亚楠","title":"博导","dir":"软材料流变","url":"https://faculty.ustc.edu.cn/yeyanan1/zh_CN/index.htm","email":"yeyanan@ustc.edu.cn"}
    ]},
    {school:"中国科学技术大学", unit:"材料科学与工程系", people:[
      {"name":"杜平武","title":"博导","dir":"有机光电共轭材料与能源催化","url":"https://faculty.ustc.edu.cn/dupingwu/zh_CN/yjgk/55371/list/index.htm"}
    ]},
    {school:"中国科学技术大学", unit:"中国科学院金属研究所", people:[
      {"name":"周兰章","title":"博导","dir":"高温合金","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068444.html"},
      {"name":"王建强","title":"博导","dir":"非晶合金涂层与亚稳材料","url":"https://imr.cas.cn/yjtd/AACHEA/"}
    ]},
    {school:"厦门大学", unit:"材料学院", people:[
      {"name":"魏湫龙","title":"博导","dir":"电化学储能材料与器件","url":"https://cm.xmu.edu.cn/info/1731/26705.htm"},
      {"name":"翁建","title":"博导","dir":"纳米材料与医学诊断","url":"https://cm.xmu.edu.cn/szdw/gccrc/2.htm"},
      {"name":"王鸣生","title":"博导","dir":"电子显微镜原位物性研究","url":"https://cm.xmu.edu.cn/szdw/js/4.htm"}
    ]},
    {school:"厦门大学", unit:"智能制造学院", people:[
      {"name":"褚旭阳","title":"博导","dir":"微反应器技术与智能制造","url":"https://sbd.xmu.edu.cn/info/1095/10479.htm","email":"chuxy@xmu.edu.cn"},
      {"name":"李静","title":"博导","dir":"半导体光电材料及器件","url":"https://sbd.xmu.edu.cn/jsdwnry.jsp?urltype=news.NewsContentUrl&wbnewsid=1434&wbtreeid=1095","email":"lijing@xmu.edu.cn"},
      {"name":"吕苗","title":"博导","dir":"二维材料与集成电路传感器","url":"https://sbd.xmu.edu.cn/info/1095/1423.htm","email":"lm@xmu.edu.cn"}
    ]},
    {school:"山东大学", unit:"机械工程学院", people:[
      {"name":"李明","title":"博导","dir":"激光制造与增材制造","url":"https://faculty.sdu.edu.cn/liming01/zh_CN/index.htm"}
    ]},
    {school:"山东大学", unit:"晶体材料全国重点实验室", people:[
      {"name":"王守志","title":"博导","dir":"宽禁带半导体晶体与器件","url":"https://sklcm.sdu.edu.cn/info/1086/1654.htm","email":"wangsz@sdu.edu.cn"}
    ]},
    {school:"山东大学", unit:"化学与化工学院", people:[
      {"name":"刘鸿志","title":"博导","dir":"功能涂层与超浸润表面","url":"https://faculty.sdu.edu.cn/liuhongzhi/zh_CN/index/591699/list/index.htm","email":"liuhongzhi@sdu.edu.cn"}
    ]},
    {school:"山东大学", unit:"材料科学与工程学院", people:[
      {"name":"喻俊荃","title":"博导","dir":"轻质合金与复合材料塑性成形","url":"https://www.cmse.sdu.edu.cn/info/1588/25563.htm"},
      {"name":"赵海滨","title":"博导","dir":"材料成型技术","url":"https://www.cmse.sdu.edu.cn/info/1588/25556.htm"}
    ]},
    {school:"武汉大学", unit:"动力与机械学院", people:[
      {"name":"梅青松","title":"博导","dir":"多功能复合材料与形变制造","url":"https://jszy.whu.edu.cn/meiqingsong/zh_CN/index.htm","email":"qsmei@whu.edu.cn"},
      {"name":"田鑫","title":"博导","dir":"化学链二氧化碳捕集转化","url":"https://jszy.whu.edu.cn/xyjslb.jsp?PAGENUM=3&id=2089&lang=zh_CN&st=0&totalpage=4&urltype=tsites.CollegeTeacherList&wbtreeid=1006"}
    ]},
    {school:"武汉大学", unit:"资源与环境科学学院", people:[
      {"name":"尹华意","title":"博导","dir":"金属资源循环与新能源材料","url":"https://jszy.whu.edu.cn/yinhuayi/zh_CN/index.htm"}
    ]},
    {school:"武汉大学", unit:"工业科学研究院", people:[
      {"name":"张召富","title":"博导","dir":"宽禁带半导体材料与器件、先进封装","url":"https://jszy.whu.edu.cn/zhangzhaofu1/zh_CN/index/1440681/list/"},
      {"name":"吴国强","title":"博导","dir":"微机电传感器与智能微系统","url":"https://jszy.whu.edu.cn/wuguoqiang/zh_CN/index/1204709/list/index.htm"},
      {"name":"李洋","title":"博导","dir":"力学超材料与结构吸能","url":"https://jszy.whu.edu.cn/yang_li/zh_CN/index/1302987/list/index.htm"}
    ]},
    {school:"华中科技大学", unit:"材料科学与工程学院", people:[
      {"name":"张嘉城","title":"硕导","dir":"高性能合金设计与计算","url":"https://ppf-mat.hust.edu.cn/info/1035/2737.htm"},
      {"name":"周兴","title":"博导","dir":"二维异质结构制备及光电性能","url":"https://zml.hust.edu.cn/info/1022/2684.htm","email":"zhoux0903@hust.edu.cn"},
      {"name":"李渊","title":"博导","dir":"二维光电子材料、忆阻器与类脑器件","url":"https://zml.hust.edu.cn/info/1022/1035.htm","email":"yuanli1@hust.edu.cn"},
      {"name":"杨凯","title":"博导","dir":"非晶与多组元金属材料","url":"https://postdoctor.hust.edu.cn/ss.jsp?currentnum=63&newskeycode2=&searchScope=0&wbtreeid=1006"}
    ]},
    {school:"湖南大学", unit:"材料科学与工程学院", people:[
      {"name":"刘继磊","title":"博导","dir":"电化学储能材料及器件","url":"https://ngcee.hnu.edu.cn/szdw/dsdw/xnbssds/xcl/ljl.htm"},
      {"name":"李东","title":"博导","dir":"二维材料与异质结","url":"https://ngcee.hnu.edu.cn/szdw/dsdw/xnbssds/xcl/ld.htm"},
      {"name":"张世国","title":"博导","dir":"离子液体功能材料","url":"https://ngcee.hnu.edu.cn/szdw/dsdw/xnbssds/xcl/zsg.htm"},
      {"name":"伍翠兰","title":"博导","dir":"金属材料与电子显微学","url":"https://djzx.hnu.edu.cn/info/1023/1302.htm"}
    ]},
    {school:"湖南大学", unit:"机械与运载工程学院", people:[
      {"name":"戴宏亮","title":"博导","dir":"车身材料与结构振动","url":"https://ngcee.hnu.edu.cn/szdw/dsdw/xnbssds/xjzzygdsb/dhl.htm"}
    ]},
    {school:"中南大学", unit:"材料科学与工程学院", people:[
      {"name":"蔡志勇","title":"博导","dir":"电子封装材料与铝合金","url":"https://faculty.csu.edu.cn/caizhiyong/zh_CN/index.htm"},
      {"name":"李志明","title":"博导","dir":"金属材料成分设计","url":"https://faculty.csu.edu.cn/lizhiming/zh_CN/index/79933/list/index.htm","email":"lizhiming@csu.edu.cn"},
      {"name":"赵明纯","title":"博导","dir":"极端环境服役材料","url":"https://faculty.csu.edu.cn/zhaomingchun/zh_CN/index.htm","email":"mczhao@csu.edu.cn"},
      {"name":"李明","title":"博导","dir":"生物医用材料与传感","url":"https://faculty.csu.edu.cn/limingmse/"},
      {"name":"冯艳","title":"博导","dir":"电池用镁铝阳极材料","url":"https://faculty.csu.edu.cn/fengyan1/zh_CN/index/32812/list/index.htm"}
    ]},
    {school:"中南大学", unit:"机电工程学院", people:[
      {"name":"冯佩","title":"博导","dir":"激光增材制造","url":"https://faculty.csu.edu.cn/fengpei1/zh_CN/index/72301/list/index.htm","email":"fengpei@csu.edu.cn"}
    ]},
    {school:"中南大学", unit:"粉末冶金研究院", people:[
      {"name":"彭元东","title":"博导","dir":"粉末冶金磁性材料","url":"https://faculty.csu.edu.cn/pengyuandong/zh_CN/index/16297/list/index.htm"},
      {"name":"陈招科","title":"博导","dir":"陶瓷基复合材料与碳化硅","url":"https://faculty.csu.edu.cn/chenzhaoke/zh_CN/index.htm"}
    ]},
    {school:"重庆大学", unit:"材料科学与工程学院", people:[
      {"name":"黄天林","title":"博导","dir":"金属大应变塑性变形","url":"https://faculty.cqu.edu.cn/TianlinHuang/zh_CN/yjfx/295019/content/2631.htm","email":"huangtl@cqu.edu.cn"},
      {"name":"孙立东","title":"博导","dir":"金属表面改性","url":"https://faculty.cqu.edu.cn/LidongSun/zh_CN/index.htm","email":"lidong.sun@cqu.edu.cn"},
      {"name":"吴晓东","title":"硕导","dir":"金属形变与相变","url":"https://faculty.cqu.edu.cn/XiaodongWu/zh_CN/index.htm"}
    ]},
    {school:"重庆大学", unit:"机械与运载工程学院", people:[
      {"name":"李坤","title":"博导","dir":"增材制造与3D打印","url":"https://faculty.cqu.edu.cn/KunLi/zh_CN/yjgk/340397/list/index.htm"},
      {"name":"伊浩","title":"博导","dir":"智能制造与增材制造","url":"https://faculty.cqu.edu.cn/Haoyi/zh_CN/zsxx/375863/content/1071.htm","email":"haoyi@cqu.edu.cn"}
    ]},
    {school:"四川大学", unit:"材料科学与工程学院", people:[
      {"name":"王辉","title":"博导","dir":"核能金属材料设计制备","url":"https://mse.scu.edu.cn/info/1021/7054.htm"},
      {"name":"任胜强","title":"硕导","dir":"无铅钙钛矿太阳能电池","url":"https://mse.scu.edu.cn/info/1021/7779.htm","email":"rensq@scu.edu.cn"},
      {"name":"金娜","title":"硕导","dir":"计算材料学与钒钛稀土","url":"https://mse.scu.edu.cn/info/1021/6921.htm","email":"jinna319@scu.edu.cn"},
      {"name":"杨晓娇","title":"硕导","dir":"功能纳米材料结构设计","url":"https://mse.scu.edu.cn/info/1018/5752.htm","email":"yangxiaojiao@scu.edu.cn"}
    ]},
    {school:"电子科技大学", unit:"材料与能源学院", people:[
      {"name":"陈海元","title":"硕导","dir":"人工智能与第一性原理计算","url":"https://faculty.uestc.edu.cn/hychen/zh_CN/index.htm"},
      {"name":"潘泰松","title":"博导","dir":"柔性集成电子器件","url":"https://faculty.uestc.edu.cn/tspan"},
      {"name":"李发明","title":"博导","dir":"钙钛矿太阳电池材料与器件","url":"https://faculty.uestc.edu.cn/lifaming1/zh_CN/index/285509/list/index.htm"}
    ]},
    {school:"电子科技大学", unit:"物理学院", people:[
      {"name":"吕维强","title":"博导","dir":"人工智能与锂离子电池","url":"https://faculty.uestc.edu.cn/LVweiqiang/zh_CN/index.htm"}
    ]},
    {school:"云南大学", unit:"材料与能源学院", people:[
      {"name":"彭智利","title":"硕导","dir":"碳基纳米材料制备","url":"https://sme.ynu.edu.cn/info/1005/1182.htm"},
      {"name":"郭洪","title":"博导","dir":"固态离子电池与能源材料","url":"https://sme.ynu.edu.cn/info/1004/1287.htm"},
      {"name":"曹建云","title":"硕导","dir":"电子材料与器件","url":"https://sme.ynu.edu.cn/info/1005/1196.htm"}
    ]},
    {school:"西安交通大学", unit:"材料科学与工程学院", people:[
      {"name":"张鹏","title":"博导","dir":"金属形变与位错","url":"https://gr.xjtu.edu.cn/zhangpeng.mse/"},
      {"name":"刘畅","title":"博导","dir":"高强塑性合金与数据驱动设计","url":"https://faculty.xjtu.edu.cn/chang.liu/zh_CN/zdylm/1015680/list/index.htm"}
    ]},
    {school:"西安交通大学", unit:"机械工程学院", people:[
      {"name":"魏正英","title":"博导","dir":"难熔金属激光粉末床熔融","url":"https://faculty.xjtu.edu.cn/zywei/zh_CN/zdylm/1000380/list/index.htm"},
      {"name":"聂祥樊","title":"博导","dir":"原位双激光加工","url":"https://gr.xjtu.edu.cn/0172021006/"},
      {"name":"陈黎玮","title":"博导","dir":"激光粉末床熔融","url":"https://faculty.xjtu.edu.cn/chenliwei/zh_CN/yjfx/1048905/content/2092.htm","email":"chen_liwei@xjtu.edu.cn"},
      {"name":"张志芬","title":"博导","dir":"金属激光增材制造","url":"https://gr.xjtu.edu.cn/zzf919/zh_CN/zdylm/1006622/list/index.htm"}
    ]},
    {school:"西北农林科技大学", unit:"机械与电子工程学院", people:[
      {"name":"陈鹤予","title":"博导","dir":"生物质功能化与材料利用","url":"https://cmee.nwsuaf.edu.cn/szdw/gjzcry/063abccc8abd4c92ab5538f0516c1fe4.htm"}
    ]},
    {school:"西北农林科技大学", unit:"理学院", people:[
      {"name":"刘文林","title":"博导","dir":"新能源材料与器件及农业应用","url":"https://lxy.nwsuaf.edu.cn/szdw/cfb8548363b74f52b643cafe6791ca73.htm"},
      {"name":"张萍","title":"硕导","dir":"复合纳米材料及食品应用","url":"https://lxy.nwsuaf.edu.cn/szdw/b73db214410c47a3af5305dd092fd645.htm"},
      {"name":"王曌","title":"博导","dir":"摩擦纳米发电机","url":"https://lxy.nwsuaf.edu.cn/szdw/e2865f2c67b148faaa6f2a4f6029d2e0.htm"},
      {"name":"李亚辉","title":"博导","dir":"无铅钙钛矿光电材料与器件","url":"https://lxy.nwsuaf.edu.cn/szdw/1c04a46de367440f96f0733b8d16aaf9.htm"}
    ]},
    {school:"兰州大学", unit:"物理科学与技术学院", people:[
      {"name":"王倩","title":"博导","dir":"金属卤化物及光电转换","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=28","email":"qianwang@lzu.edu.cn"},
      {"name":"张俊丽","title":"博导","dir":"低维磁性材料","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=222","email":"zhangjl@lzu.edu.cn"},
      {"name":"高大强","title":"博导","dir":"二维材料原子层制备","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=94","email":"gaodq@lzu.edu.cn"},
      {"name":"王建波","title":"博导","dir":"巨磁阻抗传感器与高频磁性材料","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=80","email":"wangjb@lzu.edu.cn"},
      {"name":"高存绪","title":"博导","dir":"反铁磁自旋电子学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=78","email":"gaocunx@lzu.edu.cn"}
    ]},
    {school:"兰州大学", unit:"材料与能源学院", people:[
      {"name":"王育华","title":"博导","dir":"无机发光材料与光谱转换器件","url":"https://www2.scut.edu.cn/skllmd/2026/1021/c24818a640676/page.htm","note":"院系和方向据华南理工大学官网的学术报告主讲人简介整理。"}
    ]},
    {school:"国防科技大学", unit:"电子科学学院", people:[
      {"name":"付云起","title":"博导","dir":"人工电磁超材料","url":"https://yjszs.nudt.edu.cn/pubweb/homePageList/getView.view?keyId=12097","email":"yunqifu@nudt.edu.cn"}
    ]},
    {school:"国防科技大学", unit:"智能科学学院", people:[
      {"name":"石峰","title":"博导","dir":"智能光学与超精密制造","url":"https://yjszs.nudt.edu.cn/pubweb/homePageList/getView.view?keyId=12477"}
    ]},
    {school:"中国农业大学", unit:"工学院", people:[
      {"name":"张学松","title":"博导","dir":"农业资源材料化","url":"https://faculty.cau.edu.cn/zxs_14500/","email":"xszhang@cau.edu.cn"},
      {"name":"田思聪","title":"博导","dir":"农业生物环境与能源工程","url":"https://faculty.cau.edu.cn/tsc/list.htm","email":"sicong.tian@cau.edu.cn"},
      {"name":"杜岳峰","title":"博导","dir":"农机装备数字孪生与智能制造","url":"https://faculty.cau.edu.cn/dyf/list.htm","email":"dyf@cau.edu.cn"}
    ]},
    {school:"中央民族大学", unit:"理学院", people:[
      {"name":"张谷令","title":"硕导","dir":"纳米功能材料及拉曼增强","url":"https://lxy.muc.edu.cn/info/1039/1220.htm"},
      {"name":"王文忠","title":"博导","dir":"微纳光电功能材料","url":"https://lxy.muc.edu.cn/info/1039/1226.htm","email":"wzhwang@muc.edu.cn"},
      {"name":"梁玉洁","title":"研究生导师","dir":"半导体异质结光阳极","url":"https://lxy.muc.edu.cn/info/1039/1218.htm","email":"yujieliang@muc.edu.cn"},
      {"name":"张晓明","title":"硕导","dir":"纳米自组装与界面材料","url":"https://lxy.muc.edu.cn/info/1039/1221.htm","email":"xmzhang@muc.edu.cn"},
      {"name":"高文焱","title":"硕导","dir":"激光增材制造及清洗","url":"https://lxy.muc.edu.cn/info/1039/1236.htm"},
      {"name":"王丽娟","title":"硕导","dir":"光电极分解水制氢","url":"https://lxy.muc.edu.cn/info/1039/1232.htm"}
    ]},
    {school:"中国海洋大学", unit:"材料科学与工程学院", people:[
      {"name":"余雯雯","title":"博导","dir":"聚合物基复合材料与生物质","url":"https://mse.ouc.edu.cn/2026/0916/c32460a537409/page.htm","email":"yuwenwen@ouc.edu.cn"},
      {"name":"孟凡陆","title":"博导","dir":"锌空气电池","url":"https://mse.ouc.edu.cn/2021/1028/c32461a495255/page.htm","email":"mengfanlu@ouc.edu.cn"},
      {"name":"张灏","title":"硕导","dir":"金属塑性变形机制","url":"https://mse.ouc.edu.cn/2023/0720/c32459a495284/page.htm"},
      {"name":"满成","title":"硕导","dir":"金属增材制造","url":"https://mse.ouc.edu.cn/2022/0222/c32459a495274/page.htm"},
      {"name":"田会云","title":"硕导","dir":"海洋环境金属腐蚀","url":"https://mse.ouc.edu.cn/2023/0522/c32459a495285/page.htm"},
      {"name":"贺本林","title":"硕导","dir":"新型太阳能电池","url":"https://mse.ouc.edu.cn/2014/0916/c32460a495293/page.htm","email":"blhe@ouc.edu.cn"}
    ]},
    {school:"华南理工大学", unit:"材料科学与工程学院", people:[
      {"name":"曹晓东","title":"博导","dir":"骨与软骨修复材料","url":"https://faculty.scut.edu.cn/clkxygc/cxd2/main.htm","email":"caoxd@scut.edu.cn"},
      {"name":"赖学军","title":"博导","dir":"阻燃高分子及聚合物共混","url":"https://faculty.scut.edu.cn/clkxygc/lxj8/main.htm","email":"msxjlai@scut.edu.cn"}
    ]},
    {school:"华南理工大学", unit:"机械与汽车工程学院", people:[
      {"name":"晋刚","title":"博导","dir":"高分子材料智能制造技术与装备","url":"https://faculty.scut.edu.cn/jxyqcgc/jg/main.htm"},
      {"name":"苏峰华","title":"博导","dir":"机械摩擦学与表面耐磨技术","url":"https://faculty.scut.edu.cn/jxyqcgc/sfh/main.htm","email":"fhsu@scut.edu.cn"}
    ]},
    {school:"西北工业大学", unit:"材料学院", people:[
      {"name":"刘建喜","title":"博导","dir":"功能纳米材料与生物润滑","url":"https://mals.nwpu.edu.cn/info/1225/1354.htm"},
      {"name":"李小琳","title":"博导","dir":"金属材料设计与损伤失效","url":"https://mals.nwpu.edu.cn/info/1226/1324.htm","email":"xiaolinli@nwpu.edu.cn"},
      {"name":"王海丰","title":"博导","dir":"耐磨润滑材料和多相合金","url":"https://mals.nwpu.edu.cn/info/1225/1201.htm"}
    ]},
    {school:"燕山大学", unit:"材料科学与工程学院", people:[
      {"name":"冯士东","title":"博导","dir":"非晶合金制备与设计","url":"https://web.ysu.edu.cn/FSD/zh_CN/kyxm/85987/content/108813.htm"},
      {"name":"马梦冬","title":"硕导","dir":"高韧性金刚石材料","url":"https://web.ysu.edu.cn/baozh/zh_CN/kyxm/167448/content/129613.htm"},
      {"name":"许哲峰","title":"博导","dir":"高性能复合材料与无铅焊料合金","url":"https://web.ysu.edu.cn/XZF/zh_CN/lwcg/149245/content/226269.htm"},
      {"name":"王青峰","title":"博导","dir":"低密度高性能钢","url":"https://web.ysu.edu.cn/WQF/zh_CN/zsxx/3049/content/1852.htm"}
    ]},
    {school:"燕山大学", unit:"机械工程学院", people:[
      {"name":"黄华贵","title":"博导","dir":"冶金机械自动化与复合成形","url":"https://web.ysu.edu.cn/HHG/zh_CN/kyxm/57187/content/128966.htm"}
    ]},
    {school:"中国科学院大学", unit:"材料科学与光电技术学院", people:[
      {"name":"向军辉","title":"博导","dir":"无机非金属材料","url":"https://people.ucas.ac.cn/~xiangjh","email":"xiangjh@ucas.ac.cn"},
      {"name":"苏娟娟","title":"博导","dir":"生物无机杂化材料","url":"https://people.ucas.ac.cn/~juanjuan","email":"sujuanjuan@ucas.ac.cn"},
      {"name":"刘丰珍","title":"博导","dir":"异质结太阳能电池","url":"https://people.ucas.ac.cn/~0002005","email":"liufz@ucas.ac.cn"}
    ]},
    {school:"南方科技大学", unit:"材料科学与工程系", people:[
      {"name":"任富增","title":"博导","dir":"耐磨合金和医用植入材料","url":"https://twww.sustech.edu.cn/zh/faculties/english-fuzeng-ren.html"},
      {"name":"李磊","title":"博导","dir":"催化机理及纳米材料动力学","url":"https://www.sustech.edu.cn/zh/faculties/lilei.html","email":"lil33@sustech.edu.cn"},
      {"name":"钟锦辉","title":"博导","dir":"先进光谱与催化光电材料","url":"https://twww.sustech.edu.cn/zh/faculties/jinhuizhong.html","email":"zhongjh@sustech.edu.cn"}
    ]},
    {school:"南方科技大学", unit:"机械与能源工程系", people:[
      {"name":"邓辉","title":"博导","dir":"超精密加工与原子尺度制造","url":"https://mee.sustech.edu.cn/jiaoshou/"},
      {"name":"丘龙斌","title":"博导","dir":"柔性可穿戴光伏器件","url":"https://mee.sustech.edu.cn/fujiaoshouljiaoxuefujiaoshoulyanjiufujiaoshou/"}
    ]},
    {school:"北京科技大学", unit:"材料科学与工程学院", people:[
      {"name":"易晓鸥","title":"硕导","dir":"轻金属增材制造","url":"https://faculty.ustb.edu.cn/XiaoouYi/zh_CN/zsxx/105679/content/1511.htm"},
      {"name":"姚志浩","title":"博导","dir":"耐蚀耐热合金","url":"https://faculty.ustb.edu.cn/ZhihaoYao/zh_CN/zsxx/97135/content/1504.htm"}
    ]},
    {school:"北京科技大学", unit:"高精尖学院", people:[
      {"name":"付华栋","title":"博导","dir":"人工智能辅助材料设计与合金凝固","url":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/2025-06-20/358.html"}
    ]},
    {school:"北京科技大学", unit:"新金属材料全国重点实验室", people:[
      {"name":"蒋虽合","title":"博导","dir":"超高强度钢与析出强化","url":"https://faculty.ustb.edu.cn/jiangsuihe/zh_CN/index.htm"},
      {"name":"李跃","title":"博导","dir":"高性能轻质合金","url":"https://faculty.ustb.edu.cn/liyue1/zh_CN/more/348045/jsjjgd/index.htm"}
    ]},
    {school:"武汉理工大学", unit:"交通与物流工程学院", people:[
      {"name":"仵卫伟","title":"硕导","dir":"固废建材利用与复合材料","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202603/t20260319_1391212.shtml"}
    ]},
    {school:"武汉理工大学", unit:"材料科学与工程学院", people:[
      {"name":"沈杰","title":"博导","dir":"功能复合材料、压电传感与树脂","url":"https://www.whut.edu.cn/rencaizhaopin/bsh/202410/t20241016_1380830.shtml","email":"shenjie@whut.edu.cn"},
      {"name":"周静","title":"博导","dir":"压电与微波介质陶瓷","url":"https://www.whut.edu.cn/rencaizhaopin/bsh/202410/t20241016_1380832.shtml","email":"zhoujing@whut.edu.cn"}
    ]},
    {school:"武汉理工大学", unit:"新能源与电气工程学院", people:[
      {"name":"谢长君","title":"博导","dir":"新能源与新能源汽车","url":"https://sneee.whut.edu.cn/dsdw/202610/t20261022_1424609.shtml","email":"jackxie@whut.edu.cn"}
    ]},
    {school:"北京化工大学", unit:"材料科学与工程学院", people:[
      {"name":"曹鹏飞","title":"博导","dir":"功能性弹性高分子","url":"https://faculty.buct.edu.cn/cmse/cpf/main.htm"},
      {"name":"刘骥","title":"博导","dir":"导电与导热高分子","url":"https://faculty.buct.edu.cn/cmse/lj4/main.htm"},
      {"name":"刘勇","title":"博导","dir":"高分子纳米复合材料","url":"https://faculty.buct.edu.cn/cmse/ly2/main.psp"},
      {"name":"成梦娇","title":"博导","dir":"超分子材料","url":"https://faculty.buct.edu.cn/cmse/cmj/main.htm"},
      {"name":"于中振","title":"博导","dir":"功能纳米复合材料","url":"https://faculty.buct.edu.cn/cmse/yzz/main.htm"}
    ]},
    {school:"东华大学", unit:"材料科学与工程学院", people:[
      {"name":"朱美芳","title":"博导","dir":"功能纤维与高分子","url":"https://cmse.dhu.edu.cn/2024/0311/c3145a339683/page.htm","email":"zmf@dhu.edu.cn"},
      {"name":"曹冉","title":"博导","dir":"仿生人工皮肤","url":"https://cmse.dhu.edu.cn/2021/1201/c14707a290134/page.psp","email":"rancao@dhu.edu.cn"},
      {"name":"贾超","title":"硕导","dir":"柔性陶瓷纤维成型","url":"https://cmse.dhu.edu.cn/2021/0301/c14707a274729/page.psp","email":"jiachao0806@dhu.edu.cn"}
    ]},
    {school:"郑州大学", unit:"材料科学与工程学院", people:[
      {"name":"郑学晶","title":"博导","dir":"生物医用材料、功能水凝胶","url":"https://www5.zzu.edu.cn/clgc/info/1005/6832.htm","email":"x.zheng@zzu.edu.cn"},
      {"name":"罗宁","title":"硕导","dir":"金属粉末与成形","url":"https://www7.zzu.edu.cn/criticalmetal/info/1128/1865.htm"},
      {"name":"董祥雷","title":"硕导","dir":"有色金属加工与组织演变","url":"https://www7.zzu.edu.cn/criticalmetal/info/1129/1888.htm"},
      {"name":"郝振华","title":"硕导","dir":"射频等离子球化工艺","url":"https://www7.zzu.edu.cn/criticalmetal/info/1131/1895.htm"}
    ]},
    {school:"郑州大学", unit:"中原关键金属实验室", people:[
      {"name":"杨闻帅","title":"博导","dir":"界面化学与纳米力学","url":"https://www7.zzu.edu.cn/xjy/info/1047/3197.htm"}
    ]},
    {school:"河北工业大学", unit:"材料科学与工程学院", people:[
      {"name":"方伟","title":"博导","dir":"高熵合金制备与应用","url":"https://clxy.hebut.edu.cn/bflm/fyjy/4b609407570a4a50b1e403dda1c782bb.htm"},
      {"name":"李国禄","title":"博导","dir":"表面工程和铸造合金","url":"https://clxy.hebut.edu.cn/bflm/js/98903.htm"},
      {"name":"孙继兵","title":"博导","dir":"磁性金属与复合材料","url":"https://clxy.hebut.edu.cn/szdw/jsclgcx/a4b500e8483b4c30938604ad1ab3eb05.htm"}
    ]},
    {school:"河北工业大学", unit:"机械工程学院", people:[
      {"name":"安玉民","title":"博导","dir":"多孔陶瓷与光解水制氢","url":"https://mes.hebut.edu.cn/szdw/jsml/jlx/59e4c856551b4adeaf8c04dbde113ebe.htm"}
    ]},
    {school:"哈尔滨工程大学", unit:"材料科学与化学工程学院", people:[
      {"name":"杨丹","title":"博导","dir":"无机功能复合材料","url":"https://faculty.hrbeu.edu.cn/yangdan/zh_CN/index.htm"},
      {"name":"陈野","title":"博导","dir":"电催化与生物电催化","url":"https://faculty.hrbeu.edu.cn/chenye/zh_CN/more/161465/jsjjgd/index.htm","email":"chenye@hrbeu.edu.cn"},
      {"name":"武国华","title":"博导","dir":"光电功能材料与电致变色","url":"https://faculty.hrbeu.edu.cn/wuguohua1/zh_CN/zhym/202650/list/index.htm"},
      {"name":"郑婷","title":"博导","dir":"复合材料界面改性","url":"https://faculty.hrbeu.edu.cn/zhengting/zh_CN/yjfx/103257/content/1572.htm"},
      {"name":"白成英","title":"博导","dir":"仿生结构与3D打印","url":"https://faculty.hrbeu.edu.cn/baichengying/zh_CN/yjgk/102587/list/index.htm"},
      {"name":"王晓东","title":"博导","dir":"复合材料设计与制备","url":"https://faculty.hrbeu.edu.cn/wangxiaodong"},
      {"name":"高卫红","title":"博导","dir":"功能材料构效关系","url":"https://faculty.hrbeu.edu.cn/gaoweihong/zh_CN/yjfx/104249/content/2828.htm"}
    ]},
    {school:"北京工业大学", unit:"材料科学与工程学院", people:[
      {"name":"郭现伟","title":"博导","dir":"固态电池界面与锂电正极","url":"https://clxy.bjut.edu.cn/info/1089/1389.htm"},
      {"name":"张红国","title":"博导","dir":"稀土永磁与磁制冷","url":"https://clxy.bjut.edu.cn/info/1094/2224.htm","email":"hgzhang@bjut.edu.cn"}
    ]},
    {school:"北京工业大学", unit:"机械工程学院", people:[
      {"name":"陈东菊","title":"博导","dir":"精密加工与检测","url":"https://jxny.bjut.edu.cn/info/1160/2569.htm","email":"djchen@bjut.edu.cn"},
      {"name":"蒋晓青","title":"硕导","dir":"脉冲电流辅助材料连接","url":"https://jxny.bjut.edu.cn/info/1167/2165.htm","email":"xjiang@bjut.edu.cn"},
      {"name":"潘瑞","title":"硕导","dir":"超快激光微纳制造","url":"https://jxny.bjut.edu.cn/info/1171/2656.htm","email":"panrui@bjut.edu.cn"}
    ]},
    {school:"华东理工大学", unit:"材料科学与工程学院", people:[
      {"name":"冯纯","title":"博导","dir":"结构精准的多功能高分子","url":"https://clxy.ecust.edu.cn/fc/list.htm","email":"cfeng@ecust.edu.cn"},
      {"name":"何宏燕","title":"博导","dir":"微纳器械与器官芯片","url":"https://clxy.ecust.edu.cn/msae_en/16057/list.htm","email":"hyhe@ecust.edu.cn"},
      {"name":"曹辉亮","title":"博导","dir":"材料微观物理化学性质","url":"https://clxy.ecust.edu.cn/chl/list.htm","email":"huiliang.cao@ecust.edu.cn"}
    ]},
    {school:"苏州大学", unit:"材料与化学化工学部", people:[
      {"name":"张泽新","title":"博导","dir":"软物质材料","url":"https://web.suda.edu.cn/zhangzx/","email":"zhangzx@suda.edu.cn"},
      {"name":"李维政","title":"博导","dir":"离子凝胶与水凝胶","url":"https://chemistry.suda.edu.cn/_t830/33/15/c31986a668437/page.htm"},
      {"name":"刘琦","title":"博导","dir":"光活性晶态多孔材料","url":"https://chemistry.suda.edu.cn/_t830/50/97/c31981a544919/page.htm","email":"qi.liu@suda.edu.cn"}
    ]},
    {school:"苏州大学", unit:"沙钢钢铁学院", people:[
      {"name":"刘仕超","title":"硕导","dir":"高性能铜合金","url":"https://ssis.suda.edu.cn/10/30/c34993a659504/page.htm","email":"sc_liu@suda.edu.cn"},
      {"name":"于佳敏","title":"硕导","dir":"轻金属材料凝固","url":"https://ssis.suda.edu.cn/01/b4/c34994a655796/page.htm","email":"jiamin.yu@suda.edu.cn"}
    ]},
    {school:"南京理工大学", unit:"材料科学与工程学院", people:[
      {"name":"寇宗德","title":"硕导","dir":"透射电镜与纳米晶合金","url":"https://teacher.njust.edu.cn/clgc/kzd/list.htm","email":"zongdekou@njust.edu.cn"},
      {"name":"李永胜","title":"博导","dir":"高温材料与材料基因组","url":"https://teacher.njust.edu.cn/clgc/lys/list.htm","email":"ysli@njust.edu.cn"},
      {"name":"徐锋","title":"博导","dir":"磁制冷与磁相变合金","url":"https://teacher.njust.edu.cn/clgc/xf/list.htm"},
      {"name":"张新平","title":"博导","dir":"微成形技术","url":"https://teacher.njust.edu.cn/clgc/zxp/list.htm","email":"xpzhang@njust.edu.cn"}
    ]},
    {school:"南京航空航天大学", unit:"材料科学与技术学院", people:[
      {"name":"陈照峰","title":"博导","dir":"宽禁带半导体碳化硅","url":"https://faculty.nuaa.edu.cn/czf/zh_CN/index.htm"},
      {"name":"李雪梅","title":"博导","dir":"低维材料表界面","url":"https://faculty.nuaa.edu.cn/lixuemei/en/index/92496/list/index.htm"},
      {"name":"郑菁桦","title":"博导","dir":"轻量化材料成形","url":"https://faculty.nuaa.edu.cn/zhengjinghua/zh_CN/index.htm"},
      {"name":"沈一洲","title":"博导","dir":"材料表界面加工","url":"https://faculty.nuaa.edu.cn/yizhoushen/zh_CN/index.htm","email":"shenyizhou@nuaa.edu.cn"}
    ]},
    {school:"合肥工业大学", unit:"材料科学与工程学院", people:[
      {"name":"马冰","title":"硕导","dir":"高性能金属基复合材料","url":"https://faculty.hfut.edu.cn/mabing/zh_CN/index.htm"},
      {"name":"马自力","title":"硕导","dir":"环境与能源光功能材料","url":"https://faculty.hfut.edu.cn/mazili/zh_CN/index.htm","email":"zlma@hfut.edu.cn"}
    ]},
    {school:"合肥工业大学", unit:"电气与自动化工程学院", people:[
      {"name":"还献华","title":"硕导","dir":"电气绝缘与功能材料","url":"https://faculty.hfut.edu.cn/haixianhua/en/more/332406/jsjjgd/index.htm","email":"huanxianhua@hfut.edu.cn"}
    ]},
    {school:"合肥工业大学", unit:"机械工程学院", people:[
      {"name":"魏培","title":"硕导","dir":"金属激光增材制造","url":"https://jxxy.hfut.edu.cn/info/1009/3576.htm","email":"peiwei@hfut.edu.cn"},
      {"name":"黄海鸿","title":"博导","dir":"绿色制造及增材再制造","url":"https://jxxy.hfut.edu.cn/info/1008/4401.htm"},
      {"name":"江伟","title":"硕导","dir":"电化学加工","url":"https://jxxy.hfut.edu.cn/info/1009/3577.htm"}
    ]},
    {school:"太原理工大学", unit:"材料科学与工程学院", people:[
      {"name":"王利飞","title":"博导","dir":"镁合金塑性变形","url":"https://cl.tyut.edu.cn/info/1101/5855.htm"},
      {"name":"张长江","title":"博导","dir":"钛基材料精密成形","url":"https://cl.tyut.edu.cn/info/1092/7175.htm"},
      {"name":"牛晓峰","title":"博导","dir":"材料加工数值模拟","url":"https://cl.tyut.edu.cn/info/1092/3171.htm"},
      {"name":"王文先","title":"博导","dir":"材料连接与界面行为","url":"https://cl.tyut.edu.cn/info/1101/3223.htm"}
    ]},
    {school:"西南交通大学", unit:"材料科学与工程学院", people:[
      {"name":"陈俊英","title":"博导","dir":"金属材料表面工程","url":"https://faculty.swjtu.edu.cn/chenjunying/zh_CN/index.htm"},
      {"name":"黄银","title":"博导","dir":"柔性电子力学","url":"https://faculty.swjtu.edu.cn/huangyin/zh_CN/index/141593/list/index.htm"},
      {"name":"夏玉峰","title":"博导","dir":"轨道交通车辆先进材料","url":"https://faculty.swjtu.edu.cn/xiayufeng/zh_CN/index.htm"}
    ]},
    {school:"西南交通大学", unit:"机械工程学院", people:[
      {"name":"林强","title":"博导","dir":"激光增材制造过程监测","url":"https://faculty.swjtu.edu.cn/linqiang/zh_CN/index.htm"}
    ]},
    {school:"中国矿业大学", unit:"材料与物理学院", people:[
      {"name":"王立锋","title":"硕导","dir":"智能设计锂钠电池","url":"https://smsp.cumt.edu.cn/34/8f/c22040a668815/page.htm"},
      {"name":"肖彬","title":"硕导","dir":"锂钠钾离子电池电极","url":"https://smsp.cumt.edu.cn/ca/fe/c22040a641790/page.htm"},
      {"name":"陈凯","title":"博导","dir":"仿生材料与摩擦学","url":"https://smsp.cumt.edu.cn/ca/ce/c22039a641742/page.htm"},
      {"name":"任耀剑","title":"硕导","dir":"金属材料与焊接","url":"https://smsp.cumt.edu.cn/GXCNLab/2b/b8/c22512a666552/page.htm"},
      {"name":"郑堃","title":"博导","dir":"高温电化学与能源转换","url":"https://smsp.cumt.edu.cn/7a/33/c22039a686643/page.htm"}
    ]},
    {school:"中国地质大学（武汉）", unit:"材料与化学学院", people:[
      {"name":"余火根","title":"博导","dir":"环境净化光催化","url":"https://grzy.cug.edu.cn/yuhuogen/en/index/67288/list/index.htm"},
      {"name":"陈克强","title":"博导","dir":"发光器件与太阳能电池材料","url":"https://grzy.cug.edu.cn/chenkeqiang/zh_CN/index.htm"},
      {"name":"周成冈","title":"博导","dir":"电化学储能与表面催化","url":"https://grzy.cug.edu.cn/cgzhou/zh_CN/index.htm"},
      {"name":"孙睿敏","title":"博导","dir":"钠离子电池正极与电化学储能","url":"https://grzy.cug.edu.cn/sunruimin/zh_CN/index.htm","email":"rmsun@cug.edu.cn"}
    ]},
    {school:"中国地质大学（武汉）", unit:"机械与电子信息学院", people:[
      {"name":"张伟民","title":"博导","dir":"智能制造","url":"https://jidian.cug.edu.cn/info/3071/30341.htm"},
      {"name":"王聪","title":"博导","dir":"微纳制造与微流控","url":"https://jidian.cug.edu.cn/info/3341/31451.htm"}
    ]},
    {school:"中国地质大学（武汉）", unit:"工程学院", people:[
      {"name":"郑飞","title":"博导","dir":"裂隙岩体多场耦合","url":"https://grzy.cug.edu.cn/zhengfei/zh_CN/index.htm"}
    ]},
    {school:"中国石油大学（华东）", unit:"材料科学与工程学院", people:[
      {"name":"王荣明","title":"博导","dir":"有机框架材料与吸附分离","url":"https://mse.upc.edu.cn/2018/1214/c13601a187950/page.htm","email":"rmwang@upc.edu.cn"},
      {"name":"李闻乐","title":"博导","dir":"自适应智能材料","url":"https://mse.upc.edu.cn/2022/1017/c13591a386490/page.htm","email":"wli@upc.edu.cn"},
      {"name":"付禹","title":"硕导","dir":"数据驱动耐蚀金属材料设计","url":"https://mse.upc.edu.cn/2023/1204/c13592a417625/page.htm"},
      {"name":"宋玉强","title":"硕导","dir":"金属材料界面","url":"https://mse.upc.edu.cn/2018/1221/c13591a187718/page.htm","email":"syqxh@upc.edu.cn"}
    ]},
    {school:"暨南大学", unit:"化学与材料学院", people:[
      {"name":"周圣丰","title":"博导","dir":"金属基材料加工","url":"https://chemmat.jnu.edu.cn/2023/1031/c39285a770753/page.htm"},
      {"name":"陈登洁","title":"博导","dir":"固体氧化物燃料电池","url":"https://chemmat.jnu.edu.cn/2017/0420/c5157a121317/page.psp"},
      {"name":"陈金铸","title":"博导","dir":"可再生碳资源与能源","url":"https://chemmat.jnu.edu.cn/2017/0419/c5156a120821/page.htm"},
      {"name":"易艳良","title":"硕导","dir":"材料摩擦学","url":"https://chemmat.jnu.edu.cn/2023/1031/c39283a770767/page.htm","email":"ylyi192@jnu.edu.cn"}
    ]},
    {school:"暨南大学", unit:"先进耐磨蚀及功能材料研究院", people:[
      {"name":"任盼","title":"博导","dir":"金属腐蚀防护与合金再制造","url":"https://faculty.jnu.edu.cn/nmyjy/rp/list.htm","email":"renpan@jnu.edu.cn"}
    ]},
    {school:"海南大学", unit:"材料科学与工程学院", people:[
      {"name":"明文全","title":"博导","dir":"电子显微学和深度学习","url":"https://mse.hainanu.edu.cn/info/1295/12493.htm"},
      {"name":"刘纪泽","title":"博导","dir":"刺激响应高分子复合材料","url":"https://mse.hainanu.edu.cn/info/1275/12203.htm","email":"ljz@hainanu.edu.cn"},
      {"name":"董岩","title":"博导","dir":"纳米催化材料与电化学能量转化","url":"https://mse.hainanu.edu.cn/info/1053/5403.htm"},
      {"name":"王敏","title":"博导","dir":"过渡金属纳米材料与光电催化","url":"https://mse.hainanu.edu.cn/info/1215/9883.htm","email":"wangmin6029@hainanu.edu.cn"},
      {"name":"李瑞松","title":"博导","dir":"电催化剂设计与可控制备","url":"https://mse.hainanu.edu.cn/info/1215/11543.htm","email":"lrs0809@hainanu.edu.cn"},
      {"name":"史晓东","title":"博导","dir":"海洋能源材料","url":"https://mse.hainanu.edu.cn/info/1305/13653.htm","email":"shixiaodong@hainanu.edu.cn"},
      {"name":"汪国庆","title":"博导","dir":"防腐防污涂层与废弃电池回收","url":"https://mse.hainanu.edu.cn/info/1205/8413.htm"}
    ]},
    {school:"海南大学", unit:"机电工程学院", people:[
      {"name":"饶小双","title":"博导","dir":"硬脆材料精密加工","url":"https://smee.hainanu.edu.cn/info/1025/7363.htm","email":"xs.rao@hainanu.edu.cn"}
    ]},
    {school:"贵州大学", unit:"材料与冶金学院", people:[
      {"name":"贾义旺","title":"硕导","dir":"铝合金晶粒细化","url":"https://mm.gzu.edu.cn/2024/0108/c3802a211842/page.htm","email":"ywjia@gzu.edu.cn"},
      {"name":"刘飞","title":"硕导","dir":"合金塑性变形与强化","url":"https://mm.gzu.edu.cn/2023/1107/c3802a203917/pagem.htm","email":"feiliu@gzu.edu.cn"},
      {"name":"谢红艳","title":"硕导","dir":"加压湿法冶金与锰资源利用","url":"https://mm.gzu.edu.cn/2016/0912/c3802a29900/pagem.htm"}
    ]},
    {school:"广西大学", unit:"轻工与食品工程学院", people:[
      {"name":"邓富康","title":"硕导","dir":"生物质功能包装材料","url":"https://gxulif.gxu.edu.cn/CN/szdw/zzjsdw.htm"}
    ]},
    {school:"广西大学", unit:"资源环境与材料学院", people:[
      {"name":"罗能能","title":"研究生导师","dir":"无铅功能材料","url":"https://zyhjcl.gxu.edu.cn/info/1212/2701.htm"},
      {"name":"何维","title":"博导","dir":"稀土合金结构及相变","url":"https://zyhjcl.gxu.edu.cn/info/1010/2135.htm"},
      {"name":"邹炳锁","title":"博导","dir":"纳米功能材料与器件","url":"https://klmp.gxu.edu.cn/sysgk/syszr.htm"}
    ]},
    {school:"新疆大学", unit:"材料科学与工程学院", people:[
      {"name":"吴钊峰","title":"博导","dir":"有机无机纳米材料","url":"https://clxy.xju.edu.cn/info/1079/1532.htm"},
      {"name":"黎明灿","title":"博导","dir":"高性能亚稳金属材料","url":"https://clxy.xju.edu.cn/info/1105/1085.htm"},
      {"name":"张江磊","title":"硕导","dir":"钙钛矿材料与器件","url":"https://clxy.xju.edu.cn/info/1106/1558.htm","email":"zjl@xju.edu.cn"},
      {"name":"陈炯燊","title":"硕导","dir":"先进轻合金及其成形技术","url":"https://clxy.xju.edu.cn/info/1110/1363.htm","email":"chenjiongshen@xju.edu.cn"}
    ]},
    {school:"上海大学", unit:"材料科学与工程学院", people:[
      {"name":"赵世贤","title":"博导","dir":"绿色耐火材料","url":"https://mat.shu.edu.cn/info/1193/23448.htm","email":"zhaosx@shu.edu.cn"},
      {"name":"李光石","title":"博导","dir":"激光与等离子体加工","url":"https://mat.shu.edu.cn/info/1079/28918.htm"},
      {"name":"郑天祥","title":"博导","dir":"高性能金属与功能材料","url":"https://mat.shu.edu.cn/info/1193/20638.htm"}
    ]},
    {school:"西北大学", unit:"化学与材料科学学院", people:[
      {"name":"宫永宽","title":"博导","dir":"生物医用材料表面","url":"https://faculty.nwu.edu.cn/YongkuanGong/zh_CN/index.htm","email":"gongyk@nwu.edu.cn"},
      {"name":"田永辉","title":"博导","dir":"等离子体催化与计算化学","url":"https://faculty.nwu.edu.cn/YonghuiTian/zh_CN/index/57173/list/index.htm"},
      {"name":"魏洪秋","title":"硕导","dir":"高分子光化学合成","url":"https://faculty.nwu.edu.cn/weihongqiu1/zh_CN/index.htm","email":"hqwei_chem@nwu.edu.cn"}
    ]},
    {school:"西北大学", unit:"物理学院", people:[
      {"name":"张妞苗","title":"硕导","dir":"光电功能材料合成","url":"https://faculty.nwu.edu.cn/NiumiaoZhang/zh_CN/index.htm","email":"nmzhang@nwu.edu.cn"},
      {"name":"郭崇峰","title":"博导","dir":"光电功能材料与器件","url":"https://physics.nwu.edu.cn/info/1101/2046.htm","email":"guocf@nwu.edu.cn"},
      {"name":"王刚","title":"博导","dir":"光电功能材料与器件","url":"https://physics.nwu.edu.cn/info/1101/3077.htm","email":"gangwang@nwu.edu.cn"}
    ]},
    {school:"西北大学", unit:"光子学研究所", people:[
      {"name":"任兆玉","title":"博导","dir":"非线性光学与激光器件","url":"https://ippt.nwu.edu.cn/info/1038/1328.htm"}
    ]},
    {school:"西北大学", unit:"榆林碳中和学院", people:[
      {"name":"申烨华","title":"博导","dir":"生物质碳材料与储能","url":"https://tzhxy.nwu.edu.cn/info/1252/1412.htm","email":"yhshen@nwu.edu.cn"}
    ]},
    {school:"南昌大学", unit:"先进制造学院", people:[
      {"name":"张磊","title":"博导","dir":"增材制造、机器人及超材料","url":"https://jdgcxy.ncu.edu.cn/szdw/bssds/58014123bb42472f83503514fd77f756.htm","email":"zhangleizzz@ncu.edu.cn"},
      {"name":"胡志","title":"硕导","dir":"合金精密成形与腐蚀防护","url":"https://jdgcxy.ncu.edu.cn/szdw/sssds/a54226fcacf642fca4f8982d4208c36f.htm","email":"huzhi@ncu.edu.cn"},
      {"name":"余廷","title":"硕导","dir":"激光增材制造与高温耐磨涂层","url":"https://jdgcxy.ncu.edu.cn/szdw/sssds/0c72e4c4fe41497bb2eb39dd9dca2acd.htm","email":"yuting@ncu.edu.cn"},
      {"name":"李仲杰","title":"硕导","dir":"生物医用钛合金与增材制造","url":"https://jdgcxy.ncu.edu.cn/szdw/sssds/e1c8ed4a88854e4a894b44e8754188cb.htm"}
    ]},
    {school:"南昌大学", unit:"材料科学与工程学院", people:[
      {"name":"陈伟凡","title":"博导","dir":"稀土及碳基光电纳米材料","url":"https://ires.ncu.edu.cn/zhjs/sztt/a9a9ce76d32b4e9291ba5646531d9322.htm"}
    ]},
    {school:"南昌大学", unit:"物理与材料学院", people:[
      {"name":"程抱昌","title":"博导","dir":"低维功能材料","url":"https://spms.ncu.edu.cn/info/2802/27082.htm"},
      {"name":"朱正吼","title":"教授","dir":"磁性功能复合材料与高性能复合材料；铁基非晶/纳米晶合金及其器件；压磁型力敏薄膜及其传感器；结构型雷达波吸收复合材料及其器件；高性能热塑性复合材料及其器件","url":"https://teacher.ncu.edu.cn/publish/090177/"}
    ]},
    {school:"福州大学", unit:"材料科学与工程学院", people:[
      {"name":"欧翔宇","title":"博导","dir":"纳米闪烁体及半导体","url":"https://cl.fzu.edu.cn/info/1179/19731.htm","email":"xiangyu.ou@fzu.edu.cn"},
      {"name":"郑琦正","title":"硕导","dir":"钠电池第一性原理计算","url":"https://cl.fzu.edu.cn/info/1180/18878.htm","email":"qizhengzheng@fzu.edu.cn"},
      {"name":"万宇驰","title":"校聘教授 · 博导","dir":"新能源催化材料构筑与电化学性能调控研究","url":"https://cl.fzu.edu.cn/info/1179/19593.htm","email":"wyc@fzu.edu.cn"}
    ]},
    {school:"江南大学", unit:"机械工程学院", people:[
      {"name":"王东祥","title":"博导","dir":"过程强化技术","url":"https://sme.jiangnan.edu.cn/info/1013/8311.htm","email":"dxwang@jiangnan.edu.cn"},
      {"name":"袁方洋","title":"博导","dir":"多相流体力学","url":"https://sme.jiangnan.edu.cn/content.jsp?urltype=news.NewsContentUrl&wbnewsid=6226&wbtreeid=1273","email":"fyyuan@jiangnan.edu.cn"}
    ]},
    {school:"江南大学", unit:"化学与材料工程学院", people:[
      {"name":"陈明清","title":"博导","dir":"生物可降解高分子与乳液","url":"https://chem.jiangnan.edu.cn/info/1029/1153.htm"},
      {"name":"孙冠卿","title":"博导","dir":"水性聚合物胶粒与乳液稳定性","url":"https://chem.jiangnan.edu.cn/info/1029/8892.htm"},
      {"name":"施冬健","title":"博导","dir":"生物基高分子及其复合材料","url":"https://chem.jiangnan.edu.cn/info/1029/6175.htm"},
      {"name":"刘仁","title":"博导","dir":"光聚合及电子束固化","url":"https://chem.jiangnan.edu.cn/hgxyktz/info/1025/1161.htm","email":"liuren@jiangnan.edu.cn"},
      {"name":"陆双龙","title":"博导","dir":"动态共价化学与多孔聚合物","url":"https://chem.jiangnan.edu.cn/info/1031/5469.htm"}
    ]},
    {school:"安徽大学", unit:"化学化工学院", people:[
      {"name":"朱满洲","title":"博导","dir":"杂化功能材料和金属团簇","url":"https://www.ahu.edu.cn/_t992/2023/0728/c15129a312952/page.htm","sourceUrl":"https://www.ahu.edu.cn/_t992/2026/1014/c15129a403155/page.htm","sourceLabel":"学院资料"},
      {"name":"高山","title":"博导","dir":"制氢催化与功能材料","url":"https://www.ahu.edu.cn/2023/0720/c51a312603/page.htm"}
    ]},
    {school:"安徽大学", unit:"", people:[
      {"name":"陈爽","title":"硕导","dir":"金属纳米团簇合成与结构","url":"https://www.ahu.edu.cn/_t992/2023/0728/c15129a312952/page.htm"},
      {"name":"遇鑫遥","title":"博导","dir":"能源纳米材料与器件、低温等离子体","url":"https://www.ahu.edu.cn/2021/1118/c15129a274378/page.htm"}
    ]},
    {school:"安徽大学", unit:"材料科学与工程学院", people:[
      {"name":"张惠","title":"博导","dir":"电磁波吸收与屏蔽材料、电化学储能","url":"https://chem.ahnu.edu.cn/info/1030/34716.htm","note":"院系和方向据安徽师范大学官网的学术报告主讲人简介整理。"}
    ]},
    {school:"北京林业大学", unit:"理学院", people:[
      {"name":"李强","title":"硕导","dir":"纳米材料、森林生物资源利用","url":"https://cos.bjfu.edu.cn/szdw/hxjys/index.html","email":"liqiang@bjfu.edu.cn"},
      {"name":"陈红艳","title":"硕导","dir":"纳米功能材料结构与物性","url":"https://cos.bjfu.edu.cn/szdw/hxjys/index.html"},
      {"name":"李莉","title":"硕导","dir":"纳米材料和电催化合成","url":"https://cos.bjfu.edu.cn/szdw/hxjys/index.html","email":"lily_chem@bjfu.edu.cn"}
    ]},
    {school:"北京林业大学", unit:"材料科学与技术学院", people:[
      {"name":"马明国","title":"博导","dir":"多功能纳米纤维素复合材料","url":"https://www.hebtu.edu.cn/a/2026/12/04/10E60FD701E3450EBA028E637F44C48E.html","note":"院系和方向据河北师范大学官网的学术报告主讲人简介整理。"}
    ]},
    {school:"南京工业大学", unit:"材料科学与工程学院", people:[
      {"name":"卢都友","title":"博导","dir":"无机材料、胶凝材料与混凝土","url":"https://cly.njtech.edu.cn/yjsjy/dsjj/bssds.htm"},
      {"name":"陆春华","title":"博导","dir":"光波与纳米材料相互作用、能量转换","url":"https://cly.njtech.edu.cn/yjsjy/dsjj/bssds.htm"}
    ]},
    {school:"南京工业大学", unit:"先进材料研究院", people:[
      {"name":"李银祥","title":"硕导","dir":"有机晶态半导体异质结构","url":"https://iam.njtech.edu.cn/info/1022/4673.htm","email":"iamyxli@njtech.edu.cn"},
      {"name":"高德青","title":"博导","dir":"有机光电功能材料","url":"https://iam.njtech.edu.cn/info/1018/4615.htm","email":"iamdqgao@njtech.edu.cn"},
      {"name":"张辉","title":"博导","dir":"钙钛矿光伏材料","url":"https://iam.njtech.edu.cn/info/1019/4626.htm","email":"iamhuizhang@njtech.edu.cn"}
    ]},
    {school:"南京工业大学", unit:"先进轻质高性能材料研究中心", people:[
      {"name":"刘庆","title":"博导","dir":"轻合金塑性变形机理与加工技术","url":"https://lm.njtech.edu.cn/info/1107/2647.htm","note":"方向据中心官网导师简介整理，原页为博士后招聘信息。"},
      {"name":"范国华","title":"博导","dir":"金属结构材料形变、强韧化与表征","url":"https://lm.njtech.edu.cn/info/1107/2647.htm","note":"方向据中心官网导师简介整理，原页为博士后招聘信息。"},
      {"name":"贾志宏","title":"博导","dir":"铝合金设计、析出相变与强韧化","url":"https://lm.njtech.edu.cn/info/1107/2647.htm","note":"方向据中心官网导师简介整理，原页为博士后招聘信息。"}
    ]},
    {school:"武汉科技大学", unit:"先进材料与纳米技术研究院", people:[
      {"name":"高标","title":"博导","dir":"相分离冶金及功能材料","url":"https://xjcl.wust.edu.cn/yjdw/yjtd/hkfktz/gb.htm"}
    ]},
    {school:"武汉科技大学", unit:"先进耐火材料全国重点实验室（武汉）", people:[
      {"name":"李楠","title":"博导","dir":"耐火材料与高温熔体","url":"https://refcerm.wust.edu.cn/yjdw/xsdtr.htm"}
    ]},
    {school:"武汉科技大学", unit:"化学与化工学院", people:[
      {"name":"张江","title":"硕导","dir":"碳改性金属氧化物","url":"https://ligroup.wust.edu.cn/info/1241/2681.htm","email":"zhangjiang@wust.edu.cn"},
      {"name":"袁观明","title":"硕导","dir":"碳复合材料与储能","url":"https://ligroup.wust.edu.cn/info/1241/2731.htm","email":"yuanguanming@wust.edu.cn"},
      {"name":"张琴","title":"硕导","dir":"碳化物与碳纤维","url":"https://ligroup.wust.edu.cn/info/1241/2691.htm","email":"zhangqin627@wust.edu.cn"},
      {"name":"李艳军","title":"硕导","dir":"中红外非线性光学材料","url":"https://ligroup.wust.edu.cn/info/1241/2721.htm","email":"yanwatercn@wust.edu.cn"}
    ]},
    {school:"武汉科技大学", unit:"物理与力学学院", people:[
      {"name":"刘春梅","title":"硕导","dir":"过渡金属材料高压物性","url":"https://wlylx.wust.edu.cn/info/1611/20631.htm","email":"liuchunmei@wust.edu.cn"}
    ]},
    {school:"昆明理工大学", unit:"材料科学与工程学院", people:[
      {"name":"李祖来","title":"博导","dir":"金属凝固和强韧化","url":"https://clxy.kust.edu.cn/info/1153/3509.htm"},
      {"name":"李向明","title":"博导","dir":"有色金属凝固成形","url":"https://clxy.kust.edu.cn/info/1153/2132.htm","email":"lixm@kust.edu.cn"},
      {"name":"宋志国","title":"博导","dir":"二维无机材料","url":"https://clxy.kust.edu.cn/info/1153/1867.htm"},
      {"name":"种晓宇","title":"博导","dir":"高通量第一性原理计算","url":"https://xzy.kust.edu.cn/info/1210/2325.htm","email":"xiaoyuchong@kust.edu.cn"},
      {"name":"蒋业华","title":"博导","dir":"耐磨复合材料、增材制造","url":"https://clxy.kust.edu.cn/info/1153/2615.htm"},
      {"name":"张晓伟","title":"硕导","dir":"多模态增材制造装备","url":"https://clxy.kust.edu.cn/info/1153/3510.htm"}
    ]},
    {school:"浙江工业大学", unit:"材料科学与工程学院", people:[
      {"name":"王旭","title":"博导","dir":"高分子功能化与回收","url":"https://homepage.zjut.edu.cn/wx2102/","email":"wangxu@zjut.edu.cn"},
      {"name":"曹澥宏","title":"博导","dir":"低维纳米材料、能源与水处理","url":"https://homepage.zjut.edu.cn/CaoXiehong/","email":"gcscaoxh@zjut.edu.cn"},
      {"name":"杜光焰","title":"博导","dir":"超分子化学与先进材料","url":"https://homepage.zjut.edu.cn/dgy/","email":"dugy@zjut.edu.cn"},
      {"name":"夏阳","title":"博导","dir":"新能源材料与器件","url":"https://homepage.zjut.edu.cn/xiayang/","email":"nanoshine@zjut.edu.cn"}
    ]},
    {school:"浙江工业大学", unit:"机械工程学院", people:[
      {"name":"谭大鹏","title":"博导","dir":"流固耦合与嵌入式控制","url":"https://homepage.zjut.edu.cn/tdp/","email":"tandapeng@zjut.edu.cn"},
      {"name":"钟麒","title":"博导","dir":"智能装备与数字液压","url":"https://homepage.zjut.edu.cn/zhongqi/","email":"zhongqi@zjut.edu.cn"}
    ]},
    {school:"浙江工业大学", unit:"激光先进制造研究院", people:[
      {"name":"张群莉","title":"博导","dir":"激光表面强化与智能制造","url":"https://homepage.zjut.edu.cn/zql2100/","email":"zql@zjut.edu.cn"}
    ]},
    {school:"广东工业大学", unit:"材料与能源学院", people:[
      {"name":"梁颖宗","title":"博导","dir":"先进能源系统智能化","url":"https://teacher.gdut.edu.cn/liangyingzong/zh_CN/index/143083/list/index.htm","email":"yliang@gdut.edu.cn"},
      {"name":"李传强","title":"硕导","dir":"镁合金防腐和中高熵合金增材制造","url":"https://teacher.gdut.edu.cn/lichuanqiang/zh_CN/index/140811/list/index.htm"},
      {"name":"蔡伟通","title":"硕导","dir":"纳米金属储氢材料","url":"https://teacher.gdut.edu.cn/caiweitong/zh_CN/index/124427/list/index.htm"}
    ]},
    {school:"广东工业大学", unit:"机电工程学院", people:[
      {"name":"林超辉","title":"硕导","dir":"激光先进制造","url":"https://yzw.gdut.edu.cn/info/1076/3864.htm"},
      {"name":"伍尚华","title":"博导","dir":"先进陶瓷与制造技术","url":"https://yzw.gdut.edu.cn/info/1076/1906.htm"}
    ]},
    {school:"兰州理工大学", unit:"材料科学与工程学院", people:[
      {"name":"王晓军","title":"硕导","dir":"镍合金制造及焊接","url":"https://cailiao.lut.edu.cn/info/1181/5018.htm"},
      {"name":"尹燕","title":"硕导","dir":"高效焊接和激光增材制造","url":"https://cailiao.lut.edu.cn/info/1094/4916.htm"}
    ]},
    {school:"兰州理工大学", unit:"机电工程学院", people:[
      {"name":"冯瑞成","title":"博导","dir":"可靠性制造技术","url":"https://jidian.lut.edu.cn/info/1817/15725.htm"}
    ]},
    {school:"西安建筑科技大学", unit:"材料科学与工程学院", people:[
      {"name":"李燕琳","title":"硕导","dir":"无机非金属与功能纳米材料","url":"https://faculty.xauat.edu.cn/liyanlin/zh_CN/index.htm"},
      {"name":"裴林媛","title":"硕导","dir":"多孔合金及其复合材料","url":"https://faculty.xauat.edu.cn/peilinyuan/zh_CN/index/121191/list/index.htm","email":"lypei@xauat.edu.cn"},
      {"name":"李国新","title":"博导","dir":"高强高性能混凝土","url":"https://faculty.xauat.edu.cn/liguoxin/zh_CN/index.htm"},
      {"name":"陈延信","title":"博导","dir":"粉体工程与水泥材料","url":"https://faculty.xauat.edu.cn/chenyanxin/zh_CN/index.htm"},
      {"name":"刘文欢","title":"博导","dir":"低碳胶凝材料与生态混凝土","url":"https://faculty.xauat.edu.cn/liuwenhuan/zh_CN/index.htm"},
      {"name":"宋学锋","title":"博导","dir":"智能算法与水泥基复合材料","url":"https://faculty.xauat.edu.cn/songxuefeng/zh_CN/index.htm"},
      {"name":"史琛","title":"博导","dir":"绿色建材与材料耐久性","url":"https://faculty.xauat.edu.cn/shichen/zh_CN/index.htm","email":"shichen@xauat.edu.cn"}
    ]},
    {school:"景德镇陶瓷大学", unit:"材料科学与工程学院", people:[
      {"name":"苗立锋","title":"博导","dir":"日用与建筑陶瓷","url":"https://clgc.jci.edu.cn/info/1018/6354.htm"},
      {"name":"展红全","title":"硕导","dir":"传统陶瓷材料","url":"https://clgc.jci.edu.cn/info/1018/2338.htm"},
      {"name":"包启富","title":"博导","dir":"建筑和卫生陶瓷","url":"https://www.jci.edu.cn/info/1256/40796.htm"},
      {"name":"肖卓豪","title":"博导","dir":"非晶相转变","url":"https://clgc.jci.edu.cn/info/1018/1983.htm"},
      {"name":"汪永清","title":"博导","dir":"陶瓷膜制备","url":"https://clgc.jci.edu.cn/info/1018/1091.htm"},
      {"name":"陈云霞","title":"博导","dir":"环境陶瓷","url":"https://clgc.jci.edu.cn/info/1018/1090.htm"},
      {"name":"沈宗洋","title":"博导","dir":"介电储能陶瓷","url":"https://clgc.jci.edu.cn/info/1018/1089.htm"},
      {"name":"李月明","title":"硕导","dir":"微波介质陶瓷","url":"https://clgc.jci.edu.cn/info/1018/1097.htm"}
    ]},
    {school:"上海科技大学", unit:"物质科学与技术学院", people:[
      {"name":"翟晓芳","title":"博导","dir":"二维界面磁性及电子结构","url":"https://spst.shanghaitech.edu.cn/zxf/list.htm"},
      {"name":"米启兮","title":"博导","dir":"钙钛矿太阳能电池与新型光电材料","url":"https://spst.shanghaitech.edu.cn/2018/0301/c2349a17378/page.htm"},
      {"name":"张洪题","title":"博导","dir":"功能材料原位纳米力学","url":"https://spst.shanghaitech.edu.cn/zht/"},
      {"name":"李一凡","title":"博导","dir":"智能功能材料","url":"https://spst.shanghaitech.edu.cn/2018/1029/c2349a55623/page.psp","email":"liyf3@shanghaitech.edu.cn"},
      {"name":"肖迪","title":"博导","dir":"拓扑量子材料物性","url":"https://spst.shanghaitech.edu.cn/xd/list.htm","email":"xiaodi@shanghaitech.edu.cn"}
    ]},
    {school:"深圳大学", unit:"材料学院", people:[
      {"name":"崔欢庆","title":"博导","dir":"智能高分子材料","url":"https://cmse.szu.edu.cn/szdw1/jsml/gfzclygc/j_s2/chq.htm","email":"huanqing@szu.edu.cn"},
      {"name":"胡利鹏","title":"博导","dir":"半导体与新能源","url":"https://cmse.szu.edu.cn/szdw1/jsml/clkxygcx/fjs/hlp.htm","email":"hulipeng@szu.edu.cn"},
      {"name":"黄忠衍","title":"博导","dir":"有机半导体","url":"https://cmse.szu.edu.cn/szdw1/jsml/gfzclygc/fjs/hzy.htm","email":"zyhuang@szu.edu.cn"},
      {"name":"张志军","title":"博导","dir":"有机光功能材料","url":"https://cmse.szu.edu.cn/szdw1/jsml/gfzclygc/fjs/zzj.htm","email":"zhijunzhang@szu.edu.cn"}
    ]},
    {school:"深圳大学", unit:"机电与控制工程学院", people:[
      {"name":"陈张伟","title":"博导","dir":"陶瓷增材制造","url":"https://cmce.szu.edu.cn/info/1681/5197.htm","email":"chen@szu.edu.cn"},
      {"name":"严博","title":"博导","dir":"装备动力学设计","url":"https://cmce.szu.edu.cn/info/1080/5362.htm"}
    ]},
    {school:"中国科学院上海硅酸盐研究所", unit:"", people:[
      {"name":"黄政仁","title":"博导","dir":"先进结构陶瓷","url":"https://people.ucas.ac.cn/~zhrhuang"},
      {"name":"张景贤","title":"博导","dir":"流延成型与凝胶注模","url":"https://people.ucas.ac.cn/~jxzhang"},
      {"name":"王根水","title":"博导","dir":"功能陶瓷与元器件","url":"https://people.ucas.ac.cn/~genshuiwang"},
      {"name":"李慧","title":"博导","dir":"导电高分子和柔性热电材料","url":"https://people.ucas.ac.cn/~lh889"},
      {"name":"陈航榕","title":"博导","dir":"无机纳米功能材料","url":"https://people.ucas.ac.cn/~sichangrongchen"},
      {"name":"吴云涛","title":"博导","dir":"辐射探测材料","url":"https://people.ucas.ac.cn/~0063237"}
    ]},
    {school:"中国科学院上海硅酸盐研究所", unit:"透明陶瓷研究中心", people:[
      {"name":"何夕云","title":"博导","dir":"透明电光陶瓷","url":"https://www.sic.cas.cn/sourcedb_sic_cas/zw/rck/202312/t20231211_6911595.html"},
      {"name":"李江","title":"博导","dir":"光功能透明陶瓷","url":"https://www.sic.cas.cn/sourcedb_sic_cas/zw/rck/202312/t20231211_6911622.html"}
    ]},
    {school:"中国科学院宁波材料技术与工程研究所", unit:"", people:[
      {"name":"崔平","title":"博导","dir":"纳米材料与内耗","url":"https://people.ucas.ac.cn/~cuiping"},
      {"name":"张岩","title":"博导","dir":"非晶与纳米晶磁性材料","url":"https://people.ucas.ac.cn/~y.zhang"},
      {"name":"陈亮","title":"博导","dir":"气体分离材料","url":"https://people.ucas.ac.cn/~chenl"},
      {"name":"周小兵","title":"博导","dir":"层状材料合成","url":"https://people.ucas.ac.cn/~XiaobingZhou"},
      {"name":"王军强","title":"博导","dir":"非晶和软磁材料","url":"https://people.ucas.ac.cn/~junqiangwang"},
      {"name":"尹宏峰","title":"博导","dir":"有机金属和贵金属催化剂","url":"https://people.ucas.ac.cn/~yinhf"}
    ]},
    {school:"中国科学院长春应用化学研究所", unit:"高分子科学与技术全国重点实验室", people:[
      {"name":"王献红","title":"博导","dir":"二氧化碳共聚物与导电聚合物","url":"https://yjsb.ciac.cas.cn/dsjj/gfzhxywl/202611/t20261118_865341.html"},
      {"name":"郭海泉","title":"博导","dir":"光敏聚酰亚胺与集成电路封装","url":"https://yjsb.ciac.cas.cn/dsjj/gfzhxywl/202611/t20261118_865448.html"},
      {"name":"刘顺杰","title":"博导","dir":"环保高分子及聚合催化剂","url":"https://yjsb.ciac.cas.cn/dsjj/gfzhxywl/202611/t20261118_865343.html"}
    ]},
    {school:"中国科学院长春应用化学研究所", unit:"", people:[
      {"name":"彭章泉","title":"博导","dir":"电化学与电极反应动力学","url":"https://people.ucas.ac.cn/~zqpeng"},
      {"name":"曹学强","title":"博导","dir":"稀土能源材料","url":"https://people.ucas.ac.cn/~caoxueqiang"}
    ]},
    {school:"中国科学院长春应用化学研究所", unit:"高分子材料工程实验室", people:[
      {"name":"李胜海","title":"博导","dir":"分离膜材料与能源隔膜","url":"https://ciac.cas.cn/pmelab/yjdw/rcdw/lshktz/dsjs/","email":"lsh@ciac.ac.cn"}
    ]},
    {school:"天津工业大学", unit:"材料科学与工程学院", people:[
      {"name":"翟晓飞","title":"硕导","dir":"膜分离与功能纤维","url":"https://clxy.tiangong.edu.cn/2024/0826/c3775a97137/page.htm"},
      {"name":"吴云","title":"博导","dir":"膜法水处理","url":"https://clxy.tiangong.edu.cn/2023/0913/c3774a87652/page.htm"},
      {"name":"林立刚","title":"博导","dir":"功能膜、能源与环境","url":"https://clxy.tiangong.edu.cn/2016/1206/c2029a23617/page.htm"},
      {"name":"倪磊","title":"硕导","dir":"复合膜开发","url":"https://clxy.tiangong.edu.cn/_s65/2025/0912/c3775a108305/page.psp"}
    ]},
    {school:"天津工业大学", unit:"纺织科学与工程学院", people:[
      {"name":"刘雍","title":"博导","dir":"静电纺丝与功能纳米纤维","url":"https://xxxy.tiangong.edu.cn/_s68/2024/0709/c3272a96441/page.psp"},
      {"name":"张一帆","title":"博导","dir":"三维纺织预制体与复合材料","url":"https://fz.tiangong.edu.cn/2023/0401/c1409a84090/page.htm","email":"zhangyifan@tiangong.edu.cn"},
      {"name":"陈小明","title":"博导","dir":"立体织物增强复合材料","url":"https://fz.tiangong.edu.cn/2019/0906/c1409a47715/page.htm","email":"chenxiaoming@tiangong.edu.cn"},
      {"name":"郑柳春","title":"博导","dir":"生物降解聚酯纤维","url":"https://fz.tiangong.edu.cn/2021/0906/c1409a70097/page.htm"}
    ]},
    {school:"湘潭大学", unit:"材料科学与工程学院", people:[
      {"name":"杨熠","title":"博导","dir":"高熵合金和陶瓷设计","url":"https://clxy.xtu.edu.cn/info/1023/4647.htm","email":"yangyi@xtu.edu.cn"},
      {"name":"杨琼","title":"博导","dir":"铁电与多铁电子材料","url":"https://clxy.xtu.edu.cn/info/1023/4604.htm","email":"qyang@xtu.edu.cn"},
      {"name":"蒋丽梅","title":"博导","dir":"微电子材料及器件","url":"https://clxy.xtu.edu.cn/info/1023/4608.htm","email":"lmjiang@xtu.edu.cn"},
      {"name":"唐明华","title":"博导","dir":"信息材料与低功耗存储","url":"https://clxy.xtu.edu.cn/info/1023/8112.htm","email":"tangminghua@xtu.edu.cn"}
    ]},
    {school:"湘潭大学", unit:"物理与光电工程学院", people:[
      {"name":"杨利文","title":"博导","dir":"微纳能源材料与器件","url":"https://wlxy.xtu.edu.cn/info/1015/2172.htm","email":"ylwxtu@xtu.edu.cn"}
    ]},
    {school:"东北林业大学", unit:"材料科学与工程学院", people:[
      {"name":"窦烁","title":"博导","dir":"木质纤维素电催化转化","url":"https://cailiao.nefu.edu.cn/info/1043/7026.htm"},
      {"name":"崔新婕","title":"硕导","dir":"木材解剖及风化","url":"https://cailiao.nefu.edu.cn/info/1044/8549.htm","email":"Cuixinjie0625@nefu.edu.cn"},
      {"name":"刘镇波","title":"博导","dir":"木材物理和声学","url":"https://cailiao.nefu.edu.cn/info/3023/10890.htm"},
      {"name":"张彦华","title":"博导","dir":"木材胶黏剂及聚乳酸","url":"https://cailiao.nefu.edu.cn/info/1023/8195.htm"}
    ]},
    {school:"西南大学", unit:"材料与能源学院", people:[
      {"name":"包淑娟","title":"博导","dir":"功能纳米材料构筑","url":"https://fmae.swu.edu.cn/info/1189/3863.htm","email":"baoshj@swu.edu.cn"},
      {"name":"陈久存","title":"硕导","dir":"高性能新能源材料","url":"https://fmae.swu.edu.cn/info/1189/3865.htm","email":"chenjc@swu.edu.cn"},
      {"name":"张鹏程","title":"硕导","dir":"非晶与高熵合金","url":"https://fmae.swu.edu.cn/info/1196/6012.htm","email":"pczhang@swu.edu.cn"},
      {"name":"鲁志松","title":"博导","dir":"生物功能纳米材料","url":"https://fmae.swu.edu.cn/info/1189/3876.htm","email":"zslu@swu.edu.cn"}
    ]},
    {school:"青岛科技大学", unit:"材料科学与工程学院", people:[
      {"name":"刘光波","title":"博导","dir":"纳米催化剂、电催化","url":"https://faculty.qust.edu.cn/liuguangbo/zh_CN/index.htm"},
      {"name":"郝春成","title":"博导","dir":"高分子复合材料电性能","url":"https://faculty.qust.edu.cn/haochuncheng/en/index.htm"},
      {"name":"周现锋","title":"博导","dir":"生物医用与刺激响应智能材料","url":"https://faculty.qust.edu.cn/zhouxianfeng1/zh_CN/index/132707/list/index.htm"},
      {"name":"闻新","title":"博导","dir":"高分子复合材料阻燃与导热","url":"https://faculty.qust.edu.cn/wenxin/en/yjgk/186471/list/index.htm","email":"hgwenxin@qust.edu.cn"}
    ]},
    {school:"青岛科技大学", unit:"橡塑材料与工程省部共建教育部重点实验室", people:[
      {"name":"王洪振","title":"博导","dir":"天然橡胶改性与绿色加工","url":"https://rubber.qust.edu.cn/info/1024/3151.htm"},
      {"name":"辛振祥","title":"博导","dir":"橡胶加工与优化","url":"https://rubber.qust.edu.cn/info/1064/2372.htm"}
    ]},
    {school:"哈尔滨理工大学", unit:"材料科学与化学工程学院", people:[
      {"name":"王新铭","title":"博导","dir":"多酸团簇与微纳米材料","url":"https://faculty.hrbust.edu.cn/clkx/wxm2/main.htm"},
      {"name":"康凯娇","title":"硕导","dir":"多场耦合铝镁合金","url":"https://clxy.hrbust.edu.cn/2023/0228/c1570a80014/pagem.htm"},
      {"name":"汪恩浩","title":"硕导","dir":"金属层状复合材料","url":"https://clxy.hrbust.edu.cn/2021/0317/c1570a60553/pagem.htm"},
      {"name":"李丹","title":"硕导","dir":"光催化材料合成","url":"https://faculty.hrbust.edu.cn/clkx/ld1/main.htm"}
    ]},
    {school:"哈尔滨理工大学", unit:"电气与电子工程学院", people:[
      {"name":"张天栋","title":"博导","dir":"薄膜电容器与电工绝缘材料","url":"https://faculty.hrbust.edu.cn/dq/ztd/main.htm"},
      {"name":"张昌海","title":"博导","dir":"电工绝缘材料及应用","url":"https://faculty.hrbust.edu.cn/dq/zch/main.htm","email":"chzhang@hrbust.edu.cn"},
      {"name":"陈桢","title":"博导","dir":"固态电解质与锂金属电池","url":"https://faculty.hrbust.edu.cn/dq/cz/main.htm","email":"chen.zhen@hrbust.edu.cn"}
    ]},
    {school:"沈阳工业大学", unit:"材料科学与工程学院", people:[
      {"name":"吴玉胜","title":"博导","dir":"无机粉体制备表征","url":"https://xb.sut.edu.cn/CN/column/item174.shtml"},
      {"name":"李明春","title":"博导","dir":"多孔功能材料","url":"https://xb.sut.edu.cn/CN/column/item176.shtml"}
    ]},
    {school:"沈阳工业大学", unit:"机械工程学院", people:[
      {"name":"白旭","title":"硕导","dir":"硬脆材料加工与涂层","url":"https://mtc.sut.edu.cn/info/1861/19491.htm","email":"baix@sut.edu.cn"},
      {"name":"许现哲","title":"硕导","dir":"汽车轻量化及复合材料制造","url":"https://mtc.sut.edu.cn/info/1861/19561.htm"},
      {"name":"吕晓仁","title":"博导","dir":"材料摩擦学","url":"https://mtc.sut.edu.cn/info/1861/19941.htm"}
    ]},
    {school:"大连交通大学", unit:"机械工程学院", people:[
      {"name":"沙智华","title":"博导","dir":"计算机辅助设计、制造与工程分析","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"郑君民","title":"博导","dir":"高端装备的数控技术","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"刘宇","title":"博导","dir":"难加工材料的特种加工","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"林盛","title":"博导","dir":"柔性机构与机器人","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"孙丽","title":"博导","dir":"精益管理与智能制造","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"张生芳","title":"兼职博导","dir":"高性能制造","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"李荣华","title":"博导","dir":"机器人视觉与智能装备","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"郭方准","title":"博导","dir":"真空仪器设计与制造","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"董华军","title":"博导","dir":"真空开关与轨道交通设备检测","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"王晓煜","title":"博导","dir":"多物理场耦合机电装备","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"殷俊伟","title":"博导","dir":"机器人智能加工","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"李凤岐","title":"博导","dir":"人工智能与工业互联网","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027}
    ]},
    {school:"大连交通大学", unit:"材料科学与工程学院", people:[
      {"name":"张志华","title":"博导","dir":"绿色能源器件与材料","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"丁万昱","title":"博导","dir":"薄膜传感器","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"张晋","title":"博导","dir":"金属表面的功能化改性","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"刘超前","title":"博导","dir":"光电材料与功能器件","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"张勇","title":"博导","dir":"电池智能修复与预测","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"赵红","title":"兼职博导","dir":"新能源电池材料与零部件","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"董闯","title":"博导","dir":"人工智能辅助材料设计","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"李国军","title":"博导","dir":"轨道交通储能电池材料","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"吕云卓","title":"博导","dir":"轨道交通材料与智能制造","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"张吉亮","title":"博导","dir":"宽温域锂离子电池材料","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"邹存磊","title":"博导","dir":"金属功能材料的智能设计","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"李谦","title":"兼职博导","dir":"轻合金储能及节能","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"管仁国","title":"博导","dir":"轨道交通材料轻量化与近净成形","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"李冰","title":"博导","dir":"有色金属液态及固态连续挤压","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"运新兵","title":"博导","dir":"有色金属连续挤压","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"杨鑫华","title":"博导","dir":"智能焊接与结构可靠性","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"黄诗铭","title":"博导","dir":"轨道车辆焊接与再制造","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"李军文","title":"博导","dir":"超声辅助金属熔体净化与凝固","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"杨志斌","title":"博导","dir":"激光与电弧复合焊接","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"徐冰","title":"博导","dir":"新型储能器件与材料","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"路浩","title":"兼职博导","dir":"载运工具焊接与可靠性","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"孙明月","title":"兼职博导","dir":"特殊钢与大型锻件热加工","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027}
    ]},
    {school:"大连交通大学", unit:"交通工程学院", people:[
      {"name":"陈秉智","title":"博导","dir":"轨道装备设计与制造优化","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"孙屹博","title":"博导","dir":"轨道装备的智能焊接","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"石姗姗","title":"博导","dir":"轨道车体结构轻量化","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"王孝坤","title":"博导","dir":"轨道交通规划与优化","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"王海涛","title":"博导","dir":"轨道交通设施建造和运维","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"张延年","title":"博导","dir":"轨道工程新材料","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"赵丽华","title":"博导","dir":"轨道建筑材料与结构服役","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"陈少华","title":"博导","dir":"轨道交通感知与控制","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"李常贤","title":"博导","dir":"列车电磁兼容与网络控制","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"邹丽","title":"博导","dir":"轨道装备可靠性与信息处理","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"王宇","title":"博导","dir":"轨道运输组织与管理","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"王忠昶","title":"博导","dir":"轨道工程状态预测与安全评价","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"张旭","title":"博导","dir":"轨道装备设计与制造工艺","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"朱绩超","title":"博导","dir":"轨道装备动力学","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"盛虎","title":"博导","dir":"轨道交通信息与智能控制","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"王连峰","title":"博导","dir":"交通沿线土壤生态","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"许明夏","title":"博导","dir":"轨道交通电力电子与变流控制","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"叶友林","title":"博导","dir":"轨道设施性能与智能运维","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"于华莉","title":"博导","dir":"交通环境功能材料与减排","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027}
    ]},
    {school:"大连交通大学", unit:"詹天佑学院（中车学院）", people:[
      {"name":"王悦东","title":"博导","dir":"轨道车辆数字化设计","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"李永华","title":"博导","dir":"轨道车辆数字化设计","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"李晓峰","title":"博导","dir":"轨道车辆数字化设计","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"李娅娜","title":"博导","dir":"轨道车辆数字化设计","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"孙彦彬","title":"博导","dir":"轨道车辆数字化设计","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"王剑","title":"博导","dir":"轨道车辆数字化设计","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"李向伟","title":"兼职博导","dir":"轨道车辆数字化设计","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"李花","title":"博导","dir":"轨道交通装备故障预测与健康管理","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"曹锋","title":"兼职博导","dir":"轨道交通装备故障预测与健康管理","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027},
      {"name":"董祉序","title":"兼职博导","dir":"轨道交通装备故障预测与健康管理","url":"https://gs.djtu.edu.cn/6/3355.html","catalogYear":2027}
    ]},
    {school:"中北大学", unit:"材料科学与工程学院", people:[
      {"name":"李云龙","title":"博导","dir":"金属增材制造和合金设计","url":"https://3y.nuc.edu.cn/info/1098/15798.htm","email":"lyunlong@nuc.edu.cn"},
      {"name":"田晋忠","title":"硕导","dir":"铝合金开发与多尺度研究","url":"https://3y.nuc.edu.cn/info/1114/14194.htm","email":"tianjinzhong@nuc.edu.cn"},
      {"name":"王建宏","title":"博导","dir":"增材制造及3D打印","url":"https://3y.nuc.edu.cn/info/1100/11305.htm"},
      {"name":"张治民","title":"博导","dir":"材料强韧化与精密成形","url":"https://3y.nuc.edu.cn/info/1098/14146.htm"}
    ]},
    {school:"中北大学", unit:"机械工程学院", people:[
      {"name":"刘瑶","title":"博导","dir":"精密加工与医疗器械制造","url":"https://jxdl.nuc.edu.cn/info/1476/18686.htm","email":"liuyao@nuc.edu.cn"},
      {"name":"于瑞恩","title":"博导","dir":"超声加工与绿色制造","url":"https://jxdl.nuc.edu.cn/info/1476/33217.htm"},
      {"name":"叶林征","title":"博导","dir":"超精密加工与超声空化","url":"https://jxdl.nuc.edu.cn/info/1476/18687.htm"},
      {"name":"鲁辉虎","title":"博导","dir":"智能制造与高性能材料","url":"https://jxdl.nuc.edu.cn/info/1476/20625.htm","email":"luhuihu@nuc.edu.cn"}
    ]},
    {school:"长春理工大学", unit:"材料科学与工程学院", people:[
      {"name":"李春","title":"博导","dir":"光电功能晶体及元器件","url":"https://clkx.cust.edu.cn/TeachingStaff/DoctoralSupervisor/4999248993dd4838ae306936cc2fb008.htm"},
      {"name":"张希艳","title":"博导","dir":"光电陶瓷","url":"https://clkx.cust.edu.cn/TeachingStaff/DoctoralSupervisor/70300.htm"},
      {"name":"卢利平","title":"博导","dir":"光电功能陶瓷","url":"https://clkx.cust.edu.cn/TeachingStaff/DoctoralSupervisor/70276.htm"},
      {"name":"米晓云","title":"博导","dir":"光电功能材料","url":"https://clkx.cust.edu.cn/TeachingStaff/DoctoralSupervisor/70275.htm"},
      {"name":"吕术慧","title":"博导","dir":"材料模拟及稀土镁合金","url":"https://clkx.cust.edu.cn/TeachingStaff/DoctoralSupervisor/c8b88760ae3540099722118b2a34d9b6.htm"},
      {"name":"郑涛","title":"博导","dir":"光电功能玻璃","url":"https://clkx.cust.edu.cn/TeachingStaff/DoctoralSupervisor/765f8e1b47e348d3a10a4c1136257f8b.htm","email":"zhengtao@cust.edu.cn"},
      {"name":"邓蕊","title":"博导","dir":"宽禁带光电半导体","url":"https://clkx.cust.edu.cn/TeachingStaff/DoctoralSupervisor/1cf4787c630b495aac35d8158626a7d7.htm"},
      {"name":"段潜","title":"博导","dir":"光电功能高分子","url":"https://clkx.cust.edu.cn/TeachingStaff/DoctoralSupervisor/70257.htm","email":"duanqian@cust.edu.cn"},
      {"name":"柏朝晖","title":"博导","dir":"光电功能陶瓷","url":"https://clkx.cust.edu.cn/TeachingStaff/DoctoralSupervisor/70263.htm"}
    ]},
    {school:"济南大学", unit:"材料科学与工程学院", people:[
      {"name":"关瑞芳","title":"博导","dir":"有机硅与苯基硅橡胶","url":"https://faculty.ujn.edu.cn/guanruifang/en/index.htm","email":"mse_guanrf@ujn.edu.cn"},
      {"name":"赵德刚","title":"博导","dir":"热电半导体材料与器件","url":"https://faculty.ujn.edu.cn/zhaodegang/zh_CN/index.htm"},
      {"name":"叶正茂","title":"博导","dir":"微纳粉体与水泥基材料","url":"https://alumni.ujn.edu.cn/info/1361/4211.htm"}
    ]},
    {school:"济南大学", unit:"机械工程学院", people:[
      {"name":"王守仁","title":"博导","dir":"机械表面工程与摩擦学","url":"https://me.ujn.edu.cn/info/1649/14248.htm"},
      {"name":"付秀丽","title":"博导","dir":"高性能制造","url":"https://me.ujn.edu.cn/info/1649/14228.htm"}
    ]},
    {school:"济南大学", unit:"山东省绿色与智能建筑材料重点实验室", people:[
      {"name":"杜鹏","title":"博导","dir":"胶凝材料与固废建材资源化","url":"https://faculty.ujn.edu.cn/dup/zh_CN/index.htm"}
    ]},
    {school:"湖北大学", unit:"材料科学与工程学院", people:[
      {"name":"叶刚","title":"硕导","dir":"有机功能高分子","url":"https://matsci.hubu.edu.cn/info/1122/2477.htm","email":"g.ye0612@hubu.edu.cn"},
      {"name":"高云","title":"博导","dir":"半导体功能材料、气敏与光电探测","url":"https://hmji.hubu.edu.cn/info/1228/2702.htm","snapshot":true,"note":"依据学校官网的公开索引整理，原页本次未能直接访问。联系前请复核。"}
    ]},
    {school:"湖北大学", unit:"分子诊断与精准治疗研究中心", people:[
      {"name":"王彩霞","title":"硕导","dir":"肿瘤诊疗纳米材料","url":"https://mdpt.hubu.edu.cn/info/1016/1181.htm","email":"wangcaixia@hubu.edu.cn"}
    ]},
    {school:"湖北大学", unit:"新能源与电气工程学院", people:[
      {"name":"林俍佑","title":"硕导","dir":"光电半导体与光热水蒸发","url":"https://ne.hubu.edu.cn/info/1091/1246.htm","snapshot":true,"note":"依据学校官网的公开索引整理，原页本次未能直接访问。联系前请复核。"},
      {"name":"吴聪聪","title":"博导","dir":"光伏材料与能源电子器件","url":"https://ne.hubu.edu.cn/info/1091/1244.htm","snapshot":true,"note":"依据学校官网的公开索引整理，原页本次未能直接访问。联系前请复核。"},
      {"name":"张旭","title":"硕导","dir":"光电材料与太阳能电池","url":"https://ne.hubu.edu.cn/info/1091/1247.htm","snapshot":true,"note":"依据学校官网的公开索引整理，原页本次未能直接访问。联系前请复核。"}
    ]},
    {school:"湖北大学", unit:"化学化工学院", people:[
      {"name":"李振","title":"博导","dir":"高分子光电功能材料化学","url":"https://chemmat.hubu.edu.cn/info/1122/7973.htm","snapshot":true,"note":"依据学校官网的公开索引整理，原页本次未能直接访问。联系前请复核。"}
    ]},
    {school:"河南科技大学", unit:"材料科学与工程学院", people:[
      {"name":"张毅","title":"博导","dir":"金属功能材料","url":"https://cl.haust.edu.cn/info/1283/6353.htm","email":"yizhang@haust.edu.cn"},
      {"name":"王爱琴","title":"博导","dir":"金属基复合材料与强化","url":"https://cl.haust.edu.cn/info/1283/6354.htm"},
      {"name":"杨茜","title":"硕导","dir":"金属精密塑性成形","url":"https://cl.haust.edu.cn/info/1283/10039.htm","email":"yanglxz@haust.edu.cn"},
      {"name":"任凤章","title":"博导","dir":"储能电池材料","url":"https://cl.haust.edu.cn/info/1283/6358.htm"},
      {"name":"田保红","title":"博导","dir":"电子铜合金与弥散强化","url":"https://cl.haust.edu.cn/info/1283/6355.htm"},
      {"name":"潘昆明","title":"博导","dir":"难熔金属成形","url":"https://cl.haust.edu.cn/info/1283/15729.htm"}
    ]},
    {school:"西安理工大学", unit:"材料学院", people:[
      {"name":"杨卿","title":"博导","dir":"有色金属粉末冶金","url":"https://clxy.xaut.edu.cn/info/1123/1924.htm","email":"yangqing@xaut.edu.cn"},
      {"name":"周永欣","title":"硕导","dir":"精密成形与消失模","url":"https://clxy.xaut.edu.cn/info/1123/2051.htm"},
      {"name":"徐春杰","title":"博导","dir":"偏晶合金","url":"https://clxy.xaut.edu.cn/info/1123/2052.htm","email":"xuchunjie@xaut.edu.cn"},
      {"name":"游才印","title":"博导","dir":"磁性与介电功能材料","url":"https://clxy.xaut.edu.cn/info/1131/1862.htm","email":"caiyinyou@xaut.edu.cn"},
      {"name":"魏艳妮","title":"博导","dir":"焊接结构制造","url":"https://clxy.xaut.edu.cn/info/1123/4622.htm","email":"weiyanni@xaut.edu.cn"}
    ]},
    {school:"中国科学院半导体研究所", unit:"", people:[
      {"name":"张菁","title":"博导","dir":"低维半导体与自旋调控","url":"https://people.ucas.ac.cn/~0070579"},
      {"name":"曲胜春","title":"博导","dir":"低维半导体材料","url":"https://people.ucas.ac.cn/~qushengchun"},
      {"name":"袁国栋","title":"博导","dir":"硅量子材料与芯片","url":"https://people.ucas.ac.cn/~guodongyuan"},
      {"name":"闫建昌","title":"博导","dir":"氮化物半导体外延生长","url":"https://people.ucas.ac.cn/~0024533"}
    ]},
    {school:"中国科学院上海光学精密机械研究所", unit:"", people:[
      {"name":"贾宁","title":"博导","dir":"半导体与激光晶体","url":"https://people.ucas.ac.cn/~jianing"},
      {"name":"魏劲松","title":"博导","dir":"无机相变材料","url":"https://people.ucas.ac.cn/~weijingsong"},
      {"name":"任进军","title":"博导","dir":"光电功能玻璃","url":"https://people.ucas.ac.cn/~ren"},
      {"name":"范金太","title":"博导","dir":"红外光学材料","url":"https://people.ucas.ac.cn/~jtfan"},
      {"name":"湛弘义","title":"博导","dir":"相图计算与金属材料","url":"https://people.ucas.ac.cn/~zhanhongyi"}
    ]},
    {school:"中国科学院深圳先进技术研究院", unit:"", people:[
      {"name":"刘睿恒","title":"博导","dir":"晶体生长与热电输运","url":"https://people.ucas.ac.cn/~RuihengLiu","email":"rh.liu@siat.ac.cn"},
      {"name":"张国平","title":"博导","dir":"有机无机杂化材料","url":"https://people.ucas.ac.cn/~0021592","email":"gp.zhang@siat.ac.cn"},
      {"name":"张卫","title":"博导","dir":"生物材料与3D打印","url":"https://people.ucas.ac.cn/~zhangweisiat","email":"zhang.wei@siat.ac.cn"}
    ]},
    {school:"中国科学院深圳先进技术研究院", unit:"碳中和技术研究所", people:[
      {"name":"唐永炳","title":"博导","dir":"新型储能材料及器件","url":"https://itcn.siat.ac.cn/siat/2025-02/14/article_2025022709045219380.html","email":"tangyb@siat.ac.cn"}
    ]},
    {school:"中国科学院深圳先进技术研究院", unit:"光子信息与能源材料研究中心", people:[
      {"name":"李伟民","title":"博导","dir":"新能源与半导体材料工艺","url":"https://pie.siat.ac.cn/worker/123.html"}
    ]},
    {school:"中国科学院苏州纳米技术与纳米仿生研究所", unit:"创新实验室", people:[
      {"name":"杨晶晶","title":"博导","dir":"纳米孔与低维纳米结构","url":"https://sinano.cas.cn/sourcedb/zw/zjrck/202511/t20251118_8013365.html"}
    ]},
    {school:"中国科学院苏州纳米技术与纳米仿生研究所", unit:"纳米仿生研究部", people:[
      {"name":"高雪峰","title":"博导","dir":"微纳表面传质传热、仿生界面材料与气液相变调控","url":"https://sinano.cas.cn/sourcedb/zw/zjrck/200907/t20090722_2155806.html","email":"xfgao2007@sinano.ac.cn"}
    ]},
    {school:"中国科学院苏州纳米技术与纳米仿生研究所", unit:"", people:[
      {"name":"李铁","title":"博导","dir":"纳米功能材料合成","url":"https://sinano.cas.cn/sourcedb/zw/zjrck/202004/t20200413_5538856.html"},
      {"name":"郑东兴","title":"博导","dir":"低维功能薄膜与自旋轨道耦合材料","url":"https://sinano.cas.cn/sourcedb/zw/zjrck/202603/t20260309_8152004.html"},
      {"name":"张书明","title":"博导","dir":"宽禁带半导体光电材料","url":"https://people.ucas.ac.cn/~0003312"}
    ]}
  ];

  // 旧档案的院系来自个人页、原有出处说明或学院师资页，按学校和姓名匹配，保留原核对状态。
  const legacyUnits = {
    "清华大学": {"钟敏霖":"材料学院","吴爱萍":"机械工程系"},
    "北京大学": {"郑玉峰":"材料科学与工程学院"},
    "北京航空航天大学": {"王华明":"材料科学与工程学院"},
    "北京理工大学": {"马壮":"材料学院","王俊升":"材料学院","刘金旭":"材料学院"},
    "北京师范大学": {"王守国":"新材料研究院"},
    "南开大学": {"梁嘉杰":"材料科学与工程学院","马儒军":"材料科学与工程学院","黄毅":"材料科学与工程学院"},
    "天津大学": {"罗震":"材料科学与工程学院","邸新杰":"材料科学与工程学院","韩永典":"材料科学与工程学院","叶福兴":"材料科学与工程学院"},
    "吉林大学": {"张新戈":"材料科学与工程学院","谷晓鹏":"材料科学与工程学院","陈超":"材料科学与工程学院"},
    "复旦大学": {"朱国栋":"智能材料与未来能源创新学院"},
    "同济大学": {"冯艾寒":"材料科学与工程学院","曲寿江":"材料科学与工程学院"},
    "上海交通大学": {"吴国华":"材料科学与工程学院","陆皓":"材料科学与工程学院"},
    "华东师范大学": {"杨洋":"物理与电子科学学院"},
    "南京大学": {"孟祥康":"现代工程与应用科学学院","权浩诚":"现代工程与应用科学学院","张伟华":"现代工程与应用科学学院","董洪标":"先进制造学院"},
    "东南大学": {"朱鸣芳":"材料科学与工程学院","薛烽":"材料科学与工程学院","白晶":"材料科学与工程学院","储成林":"材料科学与工程学院"},
    "浙江大学": {"刘嘉斌":"材料科学与工程学院"},
    "厦门大学": {"张志昊":"材料学院","周伟":"智能制造学院","陈云":"智能制造学院"},
    "武汉大学": {"张臣":"工业科学研究院","王学":"动力与机械学院","张国栋":"动力与机械学院","胡耀武":"动力与机械学院"},
    "湖南大学": {"崔俊佳":"机械与运载工程学院","张屹":"机械与运载工程学院"},
    "云南大学": {"何俊杰":"材料与能源学院","张宏":"材料与能源学院"},
    "西北农林科技大学": {"衣雪梅":"机械与电子工程学院","解加庆":"机械与电子工程学院"},
    "兰州大学": {"彭鹏":"材料与能源学院","彭勇":"材料与能源学院"},
    "中国农业大学": {"冯飞":"工学院"},
    "中国海洋大学": {"崔洪芝":"材料科学与工程学院","王冲":"材料科学与工程学院","解学方":"材料科学与工程学院"},
    "华南理工大学": {"石永华":"机械与汽车工程学院","王智":"机械与汽车工程学院"},
    "燕山大学": {"王明家":"材料科学与工程学院"},
    "东华大学": {"朱姝":"材料科学与工程学院","岳广全":"材料科学与工程学院","高宇":"材料科学与工程学院"},
    "郑州大学": {"赵红亮":"中原关键金属实验室","张书亚":"中原关键金属实验室"},
    "河北工业大学": {"夏兴川":"材料科学与工程学院"},
    "哈尔滨工程大学": {"张中武":"材料科学与化学工程学院"},
    "北京工业大学": {"崔丽":"材料科学与工程学院","贺定勇":"材料科学与工程学院"},
    "华东理工大学": {"王健农":"材料科学与工程学院","刘京雷":"材料科学与工程学院"},
    "苏州大学": {"王晓南":"沙钢钢铁学院"},
    "南京理工大学": {"陈光":"材料科学与工程学院","朱和国":"材料科学与工程学院","孔见":"材料科学与工程学院"},
    "南京航空航天大学": {"占小红":"材料科学与技术学院","王建峰":"材料科学与技术学院","沈以赴":"材料科学与技术学院"},
    "太原理工大学": {"邓坤坤":"材料科学与工程学院","樊建锋":"材料科学与工程学院"},
    "西南交通大学": {"熊俊":"材料科学与工程学院"},
    "中国矿业大学": {"刘洪涛":"材料与物理学院","王庆良":"材料与物理学院"},
    "中国地质大学（武汉）": {"刘富初":"机械与电子信息学院","周燕":"工程学院"},
    "中国石油大学（华东）": {"赵卫民":"材料科学与工程学院","王炳英":"材料科学与工程学院"},
    "暨南大学": {"王小健":"化学与材料学院","王启伟":"先进耐磨蚀及功能材料研究院"},
    "海南大学": {"李虎":"材料科学与工程学院","颜子钦":"机电工程学院"},
    "贵州大学": {"梁宇":"材料与冶金学院","徐鹏":"材料与冶金学院"},
    "广西大学": {"汤宏群":"资源环境与材料学院"},
    "新疆大学": {"李骁":"材料科学与工程学院","满蛟":"材料科学与工程学院"},
    "上海大学": {"宋长江":"材料科学与工程学院","钟云波":"材料科学与工程学院"},
    "西北大学": {"张文彦":"榆林碳中和学院"},
    "南昌大学": {"闫洪":"先进制造学院","刘勇":"先进制造学院","郭洪民":"物理与材料学院"},
    "福州大学": {"吴啸":"材料科学与工程学院","廖庆":"材料科学与工程学院"},
    "江南大学": {"窦睿":"机械工程学院","马成龙":"机械工程学院"},
    "安徽大学": {"明昕":"材料科学与工程学院"},
    "北京林业大学": {"张扬":"材料科学与技术学院","龚珊珊":"材料科学与技术学院"},
    "东北林业大学": {"宦思琪":"材料科学与工程学院","夏芹芹":"材料科学与工程学院"},
    "西南大学": {"徐茂文":"材料与能源学院"}
  };
  for (const [school, units] of Object.entries(legacyUnits)) {
    for (const person of data.schoolExtra[school]?.mentors || []) {
      if (!person.unit && units[person.name]) person.unit = units[person.name];
    }
  }

  const schools = new Set(data.schools.map(s => s.name));
  for (const {school, unit, people, addedAt = facultyAddedAt, checkedAt: reviewedAt = checkedAt} of batches) {
    if (!schools.has(school)) throw Error('找不到学校 ' + school);
    const detail = data.schoolExtra[school] ||= {};
    const mentors = detail.mentors ||= [];
    for (const profile of people) {
      if (mentors.some(m => m.name === profile.name)) throw Error('同校导师重名 ' + school + ' ' + profile.name);
      const person = {...profile, unit, facultyAddedAt:addedAt};
      if (!profile.snapshot) person.checkedAt = reviewedAt;
      if (profile.catalogYear) {
        person.note = '方向来自 ' + profile.catalogYear + ' 年博士招生目录。硕士招生与推免安排请另行确认。';
      }
      mentors.push(person);
    }
  }
  // 原档保留学校和姓名，已有的联系记录可继续使用。
  const cai = data.schoolExtra['中国农业大学'].mentors.find(m => m.name === '才胜');
  Object.assign(cai, {
    unit:'工学院', checkedAt:'2026-12-16', email:'sheng.cai@cau.edu.cn',
    url:'https://faculty.cau.edu.cn/cs/list.htm',
    dir:'金属板材成形、微塑性成形与农业机械轻量化', note:'工学院机械工程系'
  });
})();
