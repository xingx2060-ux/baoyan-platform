// 各单位公开师资页与研究成果。补充已有档案时只写学校、姓名、近期主题和论文。
// 论文默认回到列出该成果的个人主页。仅在出处明确给出 DOI 时生成 DOI 链接。
(() => {
  'use strict';
  const data = window.SITE_DATA;
  const checkedAt = '2026-12-14';
  const records = [
    {
      "school": "中国科学院大学",
      "name": "李彦超",
      "recent": "低激发态量子纠缠与连续量子相变",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Low lying excited states quantum entanglement and continuous quantum phase transitions",
          "journal": "Scientific Reports",
          "year": 2025
        }
      ]
    },
    {
      "school": "中国科学院大学",
      "name": "王晓东",
      "recent": "拜耳法料浆颗粒的宽范围粒度测量",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Dual-tube electrical sensing zone fusion and dual-Weibull inversion for wide-range particle size measurement of Bayer-process slurry",
          "journal": "Measurement",
          "year": 2026,
          "doi": "10.1016/j.measurement.2026.120986"
        }
      ]
    },
    {
      "school": "华东理工大学",
      "name": "蔡春华",
      "recent": "多肽均聚物自组装形成三角形纳米环的机制",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Triangular Nanotoroids Self-Assembled from Polypeptide Homopolymers: The Formation Route and Mechanisms",
          "journal": "Angewandte Chemie International Edition",
          "year": 2025
        }
      ]
    },
    {
      "school": "贵州大学",
      "name": "黄朝文",
      "recent": "双态组织钛合金在预拉伸与扭转载荷下的变形和断裂",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Deformation and fracture mechanisms of Ti-55531 alloy with a bimodal microstructure under the pre-tension plus torsion composite loading",
          "journal": "Journal of Materials Research and Technology",
          "year": 2023
        }
      ]
    },
    {
      "school": "西安理工大学",
      "name": "贾磊",
      "recent": "通过合金化与复合制备兼具强度和塑性的钛基材料",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Preparation of TiCp/Ti (Cr) composites with high strength and plasticity by alloying and compositing synchronously",
          "journal": "Materials Science and Engineering A",
          "year": 2025
        }
      ]
    },
    {
      "school": "西安理工大学",
      "name": "曹飞",
      "recent": "真空热压条件下铜基复合材料的致密化与导电性能",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Densification behavior, mechanical and electrical properties of in-situ TiB2p/Cu composite powder via vacuum hot pressing",
          "journal": "Materials Characterization",
          "year": 2023
        }
      ]
    },
    {
      "school": "中央民族大学",
      "name": "冯帅",
      "recent": "法布里–珀罗极化激元谐振器的动态调控",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Reversible and dynamic tuning mechanism for Fabry-Pérot polaritonic resonators",
          "journal": "Nanophotonics",
          "year": 2026
        }
      ]
    },
    {
      "school": "东华大学",
      "name": "余诺",
      "recent": "多功能纳米酶与声动力治疗材料",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Multifunctional nanozymes for sonodynamic-enhanced immune checkpoint blockade therapy by inactivating PI3K/AKT signal pathway",
          "journal": "Biomaterials",
          "year": 2025
        }
      ]
    },
    {
      "school": "东华大学",
      "name": "陈烨",
      "recent": "熔融沉积成型中聚偏氟乙烯及其复合材料的层间结合强度预测",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Fused deposition modeling to predict inter-layer weld strength of polyvinylidene fluoride and its MWCNTs-reinforced composites",
          "journal": "Composite Structures",
          "year": 2024
        }
      ]
    },
    {
      "school": "太原理工大学",
      "name": "郭鹍鹏",
      "recent": "钙钛矿太阳能电池界面缺陷钝化与空穴传输材料",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Simultaneous Interfacial Defect Passivation and Free-Volume Reduction by Fluorinated Hole Transport Materials for High-Performance Perovskite Solar Cells",
          "journal": "Advanced Materials",
          "year": 2025,
          "doi": "10.1002/adma.202513884"
        }
      ]
    },
    {
      "school": "安徽大学",
      "name": "李广",
      "recent": "单原子催化剂负载量与性能的关系",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Revealing the correlation of loading-to-performance of single atom catalysts",
          "journal": "Angewandte Chemie International Edition",
          "year": 2025
        }
      ]
    },
    {
      "school": "昆明理工大学",
      "name": "黎振华",
      "recent": "铝锆钪合金导线加工路径与组织、强度及电导率的关系",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Effects of Different Processing Paths on the Microstructure, Mechanical Properties and Electrical Conductivity of Dilute Al-Zr-Sc Alloy Conductive Wires",
          "journal": "Journal of Materials Science & Technology",
          "year": 2024
        }
      ]
    },
    {
      "school": "昆明理工大学",
      "name": "段永华",
      "recent": "镁合金多尺度异质结构设计与强塑性平衡",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Multiscale heterostructure optimization in Mg–Pb–Al–B-Sc alloys: achieving strength-ductility balance via EX-ECAP and Sc alloying",
          "journal": "Journal of Materials Research and Technology",
          "year": 2026
        }
      ]
    },
    {
      "school": "上海科技大学",
      "name": "高得伟",
      "recent": "硼酸酯配合物的不对称催化迁移反应",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Catalytic Asymmetric 1,n-Metalate Shifts of Boronate Complexes",
          "journal": "Chemical Society Reviews",
          "year": 2026,
          "doi": "10.1039/d6cs00433d"
        }
      ]
    },
    {
      "school": "湘潭大学",
      "name": "吕蓬勃",
      "recent": "通过晶格取代调控发光亮度和发射波长",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Introducing Relatively Isolated In/Out-Gap Bands in Cs2XCl6 (X = Sn, Hf, Zr, Ti) via B-site Substitution: A Route to Brighter Luminescence and Tunable Emission Wavelengths",
          "journal": "Advanced Optical Materials",
          "year": 2023
        }
      ]
    },
    {
      "school": "东北林业大学",
      "name": "肖少良",
      "recent": "水活化与热处理用于生物质无溶剂胶接",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Polyvinyl alcohol solvent-free adhesives for biomass bonding via rapid water activation and heat treatment",
          "journal": "Green Chemistry",
          "year": 2024
        }
      ]
    },
    {
      "school": "北京理工大学",
      "name": "姚莹",
      "recent": "锂氧电池多孔空心碳壳正极与双氧化还原介体",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Dual Redox Mediators Assisted Hierarchically Porous Hollow Carbon Shell Cathode for Enhanced Performance Li-O2 Battery",
          "journal": "Advanced Energy Materials",
          "year": 2024
        }
      ]
    },
    {
      "school": "北京理工大学",
      "name": "高洪才",
      "recent": "钠离子电池蛋黄壳结构磷酸盐正极的倍率与循环性能",
      "researchAt": "2026-12-16",
      "papers": [
        {
          "title": "Yolk-Shell Construction of Na3V2(PO4)2F3 with Copper Substitution Microsphere as High-Rate and Long-Cycling Cathode Materials for Sodium-Ion Batteries",
          "journal": "Small",
          "year": 2024
        }
      ]
    },
    {
      "school": "华东师范大学",
      "name": "张琪伟",
      "researchAt": "2026-12-15",
      "recent": "用超分子探针实时追踪活细胞内的组胺变化",
      "papers": [
        {
          "title": "Sub-Second Ratiometric Fluorescence Imaging of Histamine Dynamics in Living Cells via a Supramolecular Probe",
          "year": 2026,
          "journal": "Advanced Science"
        }
      ]
    },
    {
      "school": "华东师范大学",
      "name": "陈缙泉",
      "researchAt": "2026-12-15",
      "recent": "对称性破缺电荷分离过程中的激发态手性动力学",
      "papers": [
        {
          "title": "Unravel Excited State Chirality Dynamics during Symmetry Breaking Charge Separation",
          "year": 2026,
          "journal": "SCIENCE CHINA Materials"
        }
      ]
    },
    {
      "school": "北京科技大学",
      "name": "邓世清",
      "researchAt": "2026-12-15",
      "recent": "氧化铪与氧化锆外延超晶格的铁电稳定性调控",
      "papers": [
        {
          "title": "Enhancing ferroelectric stability: wide-range of adaptive control in epitaxial HfO2/ZrO2 superlattices",
          "year": 2025,
          "journal": "Nature Communications"
        }
      ]
    },
    {
      "school": "合肥工业大学",
      "name": "姜卫东",
      "researchAt": "2026-12-15",
      "recent": "双极性输出模式下整流器的功率解耦与电流过零畸变抑制",
      "papers": [
        {
          "title": "A Novel Modulation Method to Decouple Output Power and Suppress Current Zero-Crossing Distortion for Vienna Rectifiers in Bipolar Output Mode",
          "year": 2024,
          "journal": "IEEE Transactions on Power Electronics"
        }
      ]
    },
    {
      "school": "兰州理工大学",
      "name": "刘涛",
      "researchAt": "2026-12-15",
      "recent": "压缩机微弱故障信号的特征提取与诊断",
      "papers": [
        {
          "title": "基于GST-MSSTAN的压缩机故障诊断",
          "year": 2026,
          "journal": "振动、测试与诊断",
          "doi": "10.16450/j.cnki.issn.1004-6801.2026.05.003"
        }
      ]
    },
    {
      "school": "兰州理工大学",
      "name": "赵荣珍",
      "researchAt": "2026-12-15",
      "recent": "转子故障数据降维与特征提取",
      "papers": [
        {
          "title": "基于MGCD的转子故障数据集降维方法",
          "year": 2024,
          "journal": "振动、测试与诊断",
          "doi": "10.16450/j.cnki.issn.1004-6801.2024.02.009"
        }
      ]
    },
    {
      "school": "清华大学",
      "name": "李千",
      "recent": "极性斯格明子中电场诱导的二次谐波产生",
      "papers": [
        {
          "title": "Giant electric field induced second harmonic generation in polar skyrmions",
          "year": 2024,
          "journal": "Nature Communications"
        }
      ]
    },
    {
      "school": "清华大学",
      "name": "潘峰",
      "recent": "借助晶体对称性调控 CrSb 的交错磁序",
      "papers": [
        {
          "title": "Manipulation of the altermagnetic order in CrSb via crystal symmetry",
          "year": 2025,
          "journal": "Nature"
        }
      ]
    },
    {
      "school": "北京大学",
      "name": "王永刚",
      "recent": "压力对准一维反铁磁材料磁序与光电导的影响",
      "papers": [
        {
          "title": "Concurrent Pressure-Enhanced Magnetic Order and Photoconductivity in Quasi-One-Dimensional Antiferromagnet MnSb2S4",
          "year": 2026,
          "journal": "J. Am. Chem. Soc."
        }
      ]
    },
    {
      "school": "北京大学",
      "name": "肖勋",
      "recent": "钙钛矿光伏器件的水基回收技术",
      "papers": [
        {
          "title": "Aqueous-based recycling of perovskite photovoltaics",
          "year": 2025,
          "journal": "Nature"
        }
      ]
    },
    {
      "school": "北京理工大学",
      "name": "叶玉胜",
      "recent": "电池堆叠压力对性能的影响",
      "papers": [
        {
          "title": "The Critical Importance of Stack Pressure in Batteries",
          "year": 2025,
          "journal": "Nature Energy"
        }
      ]
    },
    {
      "school": "复旦大学",
      "name": "李晓民",
      "recent": "用纳米液滴顺序融合制备枝状二氧化硅",
      "papers": [
        {
          "title": "Synthesis of branched silica nanotrees using a nanodroplet sequential fusion strategy",
          "year": 2024,
          "journal": "Nat. Synth."
        }
      ]
    },
    {
      "school": "上海交通大学",
      "name": "尚文",
      "recent": "热科学与工程中的液态金属界面调控",
      "papers": [
        {
          "title": "Interfacial Engineering of Liquid Metals in Thermal Science and Technology",
          "year": 2025,
          "journal": "ACS Nano"
        }
      ]
    },
    {
      "school": "上海交通大学",
      "name": "刘韬",
      "recent": "非水锂氧电池充电时影响氧气析出的因素",
      "papers": [
        {
          "title": "Unravelling the key factors governing O2 evolution upon charging a reversible LiOH-based nonaqueous Li||O2 battery",
          "year": 2026,
          "journal": "Nature Communications"
        }
      ]
    },
    {
      "school": "上海交通大学",
      "name": "曾小勤",
      "recent": "高温氧化计算与模拟研究进展",
      "papers": [
        {
          "title": "Review of progress in calculation and simulation of high-temperature oxidation",
          "year": 2025,
          "journal": "Progress in Materials Science"
        }
      ]
    },
    {
      "school": "山东大学",
      "name": "刘鸿志",
      "recent": "功能化杂化网络用于金回收与染料选择性吸附",
      "papers": [
        {
          "title": "Tunable sulfonate-functionalized silsesquioxane-based hybrid networks for efficient gold recovery and selective adsorption of cationic dyes",
          "year": 2026,
          "journal": "Separation and Purification Technology"
        }
      ]
    },
    {
      "school": "中南大学",
      "name": "赵明纯",
      "recent": "碳化硅增强钛铜复合材料的耐磨性和生物相容性",
      "papers": [
        {
          "title": "Microwave-sintered nano-SiC reinforced 8SiC/Ti-3Cu composite: fabrication, wear resistance, antibacterial function, and biocompatibility",
          "year": 2025,
          "journal": "Advanced Healthcare Materials"
        }
      ]
    },
    {
      "school": "郑州大学",
      "name": "郑学晶",
      "recent": "纳米甲壳素电荷状态对聚乙烯醇复合水凝胶的影响",
      "papers": [
        {
          "title": "Effects of Charge State of Nano-chitin on the Properties of Polyvinyl Alcohol Composite Hydrogel",
          "year": 2024,
          "journal": "Carbohydrate Polymers"
        }
      ]
    },
    {
      "school": "郑州大学",
      "name": "罗宁",
      "recent": "热等静压制备钼铌合金在热轧前后的组织变化",
      "papers": [
        {
          "title": "Microstructural comparison of hot isostatically pressed Mo-10Nb alloys before and after hot rolling",
          "year": 2024,
          "journal": "Materials Characterization"
        }
      ]
    },
    {
      "school": "南京工业大学",
      "name": "李银祥",
      "recent": "分子共晶在宽光谱类视网膜感知中的应用",
      "papers": [
        {
          "title": "Molecular co-crystal strategy for retinamorphic vision with UV-Vis-NIR perception and fast recognition",
          "year": 2025,
          "journal": "ACS Nano"
        }
      ]
    },
    {
      "school": "浙江工业大学",
      "name": "杜光焰",
      "recent": "利用冠醚分子的离子选择性调控太阳辐射",
      "papers": [
        {
          "title": "A Crown Ether-Based LCST Molecule with Cation Size Selective Matching Capability for Efficient Management of Solar Radiation",
          "year": 2026,
          "journal": "Chem. Eur. J."
        }
      ]
    },
    {
      "school": "深圳大学",
      "name": "胡利鹏",
      "recent": "用合金化稳定立方相硒化锗以提升热电性能",
      "papers": [
        {
          "title": "Stabilizing Cubic GeSe via Metavalent Alloying for Enhanced Thermoelectric Performance",
          "year": 2026,
          "journal": "ACS Applied Materials & Interfaces"
        }
      ]
    },
    {
      "school": "深圳大学",
      "name": "黄忠衍",
      "recent": "绿色有机发光二极管的发光材料稳定性与器件寿命",
      "papers": [
        {
          "title": "Triphenylene-involved π-extension combining with phenyl-blocking enhances the stability of MR-TADF emitter: top-emitting OLED realizes EQE approaching 60% with BT.2020 green gamut and long lifetime",
          "year": 2026,
          "journal": "Angew. Chem. Int. Ed."
        }
      ]
    },
    {
      "school": "西北工业大学",
      "name": "刘建喜",
      "recent": "金属有机框架的仿生改性与长效润滑",
      "papers": [
        {
          "title": "Dipole-charge interaction-driven biomimetic modification of MOFs for advanced anti-inflammation and sustained lubrication",
          "year": 2026,
          "journal": "Tribology International"
        }
      ]
    },
    {
      "school": "南开大学",
      "name": "王余",
      "recent": "商用锂离子电池中碳酸乙烯酯衍生界面膜的形成过程",
      "papers": [
        {
          "title": "Formation dynamics of ethylene carbonate-derived solid-electrolyte-interphase in commercial Li-ion batteries",
          "year": 2026,
          "journal": "Energy & Environmental Science"
        }
      ]
    },
    {
      "school": "南开大学",
      "name": "言天英",
      "recent": "高熵金属磷化物与氟化碳在锂硫电池正极中的应用",
      "papers": [
        {
          "title": "High Entropy Metal Phosphide Activated Fluorinated Carbon as Electroactive Host for Extra High Cathode Capacity in Lithium-Sulfur Batteries",
          "year": 2025,
          "journal": "Adv. Funct. Mater.",
          "doi": "10.1002/adfm.202502090"
        }
      ]
    },
    {
      "school": "东北大学",
      "name": "何竹风",
      "recent": "超细晶高熵合金的强度与延展性协调",
      "papers": [
        {
          "title": "Balancing strength and ductility in ultrafine-grained FeMnCoCrN high-entropy alloy",
          "year": 2026,
          "journal": "International Journal of Minerals, Metallurgy and Materials"
        }
      ]
    },
    {
      "school": "北京师范大学",
      "name": "殷志平",
      "recent": "铁基超导体的交生结构与拓扑表面态",
      "papers": [
        {
          "title": "Dirac-cone-type topological surface states in LaNa2Fe4As4: A novel intergrowth structure of iron-based superconductors",
          "year": 2025,
          "journal": "Physical Review Materials"
        }
      ]
    },
    {
      "school": "北京师范大学",
      "name": "沈卡",
      "recent": "单轴反铁磁绝缘体中磁振子的自旋弛豫",
      "papers": [
        {
          "title": "Observation of D'yakonov-Perel'-type magnon spin relaxation in uniaxial antiferromagnetic insulators",
          "year": 2026,
          "journal": "Nature Communications"
        }
      ]
    },
    {
      "school": "东南大学",
      "name": "刘诚",
      "recent": "掺氧化铅高铁水泥熟料的固化与水化行为",
      "papers": [
        {
          "title": "High ferrite cement clinker doped with PbO: Solidification and hydration behaviors",
          "year": 2024,
          "journal": "Cement and Concrete Composites"
        }
      ]
    },
    {
      "school": "东南大学",
      "name": "左文强",
      "recent": "光热复合材料打印与 3D 打印混凝土屈服应力测量",
      "papers": [
        {
          "title": "Support-free Scalable 3D Printing of Photothermal Composite Material for Robust Adaptive Construction in Extreme Conditions",
          "year": 2026,
          "journal": "Int. J. Extreme Manuf."
        },
        {
          "title": "Penetration test of sheet-like indenter for yield stress assessment of 3D-printed concrete",
          "year": 2025,
          "journal": "Cem. Concr. Res."
        }
      ]
    },
    {
      "school": "苏州大学",
      "name": "李维政",
      "recent": "纳米限域聚合对凝胶裂纹扩展的影响",
      "papers": [
        {
          "title": "Nanoconfined Polymerization Limits Crack Propagation in Hysteresis-Free Gels",
          "year": 2024,
          "journal": "Nature Materials"
        }
      ]
    },
    {
      "school": "苏州大学",
      "name": "刘琦",
      "recent": "金属有机框架中光反应活性的空间调控",
      "papers": [
        {
          "title": "Spatial modulation of photoreactivity in isoreticular metal-organic frameworks: comparative insights into single-component, multivariate, and core-shell systems",
          "year": 2026,
          "journal": "Sci. China Chem.",
          "doi": "10.1007/s11426-026-3410-x"
        }
      ]
    },
    {
      "school": "南京理工大学",
      "name": "李永胜",
      "recent": "铁铬铝合金辐照蠕变的晶体塑性与多相场模拟",
      "papers": [
        {
          "title": "Neutron irradiation and stress induced creep rafting of α′ phase in Fe-Cr-Al alloy: Crystal plasticity multi-phase-field simulation",
          "year": 2026,
          "journal": "Journal of Materials Science & Technology"
        }
      ]
    },
    {
      "school": "中国地质大学（武汉）",
      "name": "余火根",
      "recent": "光催化制氢中的硫族化合物和非晶硼化镍助催化剂",
      "papers": [
        {
          "title": "Chalcogenide cocatalysts in photocatalytic H2 production",
          "year": 2026,
          "journal": "Prog. Mater. Sci."
        },
        {
          "title": "Self-Disproportionation-Induced H-Adsorption/Desorption Zones in Amorphous Nickel Boride Cocatalyst for Efficient Photocatalytic Hydrogen Evolution",
          "year": 2026,
          "journal": "J. Am. Chem. Soc."
        }
      ]
    },
    {
      "school": "中国地质大学（武汉）",
      "name": "陈克强",
      "recent": "利用表面重构改善钙钛矿量子点发光器件性能",
      "papers": [
        {
          "title": "H2S-induced surface reconstruction enables efficient CsPbI3 QLEDs with ultralow roll-off",
          "year": 2026,
          "journal": "Nature Communications"
        }
      ]
    },
    {
      "school": "西北大学",
      "name": "田永辉",
      "recent": "等离子体与液态水反应中的硝酸盐选择性合成",
      "papers": [
        {
          "title": "Selective Nitrate Synthesis by Plasma/Liquid Water Reaction: An Enhanced Oxidative Strength Mechanism in Nitrogen Discharge",
          "year": 2024,
          "journal": "ACS Sustainable Chem. Eng.",
          "doi": "10.1021/acssuschemeng.4c03296"
        }
      ]
    },
    {
      "school": "青岛科技大学",
      "name": "刘光波",
      "recent": "海水制氢催化剂中镍位点的局部原子环境调控",
      "papers": [
        {
          "title": "Local-atomic environment engineering of Ni-sites for industrial hydrogen production from seawater",
          "year": 2026,
          "journal": "Chinese Journal of Catalysis"
        }
      ]
    },
    {
      "school": "湖北大学",
      "name": "叶刚",
      "recent": "水环境下 N 型有机电化学晶体管的稳定性与响应",
      "papers": [
        {
          "title": "Over 60h of Stable Water-Operation for N-Type Organic Electrochemical Transistors with Fast Response and Ambipolarity",
          "year": 2024,
          "journal": "Advanced Science"
        }
      ]
    },
    {
      "school": "西安理工大学",
      "name": "杨卿",
      "recent": "多尺度分级多孔铜的制备和压缩性能",
      "papers": [
        {
          "title": "Preparation and compression behavior of multiscale hierarchical porous copper with high porosity",
          "year": 2025,
          "journal": "Advanced Engineering Materials"
        }
      ]
    },
    {
      "school": "中国科学院大学",
      "name": "向军辉",
      "recent": "二氧化钛气凝胶孔径对光催化降解甲醛的影响",
      "papers": [
        {
          "title": "The Effect of the Pore Size of TiO2 Aerogel on the Photocatalytic Decomposition of Formaldehyde",
          "year": 2025,
          "journal": "Catalysts"
        }
      ]
    },
    {
      "school": "北京航空航天大学",
      "name": "朱伟军",
      "recent": "连续纤维增强复合材料打印的原位测量与变形预测",
      "papers": [
        {
          "title": "Process modeling and deformation prediction of 3D printed continuous fiber-reinforced composites based on in-situ micro-scale measuring",
          "year": 2025,
          "journal": "Composites Science and Technology"
        }
      ]
    },
    {
      "school": "东南大学",
      "name": "章寅",
      "recent": "流体离子器件在神经形态集成电路设计中的应用",
      "papers": [
        {
          "title": "Advancements in Fluidic Ionic Devices: Implications for Neuromorphic Integrated Circuit Design",
          "year": 2025,
          "journal": "ACS Sensors"
        }
      ]
    },
    {
      "school": "哈尔滨工程大学",
      "name": "武国华",
      "recent": "气凝胶与杂化钙钛矿复合材料的宽带吸波特性",
      "papers": [
        {
          "title": "rGO aerogel embedded with organic-inorganic hybrid perovskite for lightweight broadband electromagnetic wave absorption",
          "year": 2024,
          "journal": "Nano Research"
        }
      ]
    },
    {
      "school": "中国地质大学（武汉）",
      "name": "孙睿敏",
      "recent": "钠离子电池用金属硫族化合物异质结构的界面工程",
      "papers": [
        {
          "title": "Interfacial Engineering of Metal Chalcogenides-based Heterostructures for Advanced Sodium-Ion Batteries",
          "year": 2025,
          "journal": "Advanced Energy Materials"
        }
      ]
    },
    {
      "school": "新疆大学",
      "name": "张江磊",
      "recent": "钙钛矿单晶阵列用于水下 X 射线探测",
      "papers": [
        {
          "title": "Integrated Underwater X-Ray Detector Arrays Fabricated by Perovskite Single-Crystal Arrays",
          "year": 2026,
          "journal": "Advanced Functional Materials"
        }
      ]
    },
    {
      "school": "新疆大学",
      "name": "陈炯燊",
      "recent": "凝固过程中延迟锻造对微观组织的影响",
      "papers": [
        {
          "title": "An innovative thermal simulation study of microstructure improvement by delay forging during solidification",
          "year": 2024,
          "journal": "Journal of Materials Research and Technology"
        }
      ]
    },
    {
      "school": "中国科学院深圳先进技术研究院",
      "name": "唐永炳",
      "recent": "面向低温电池的高浓度电解液与钠离子储能材料",
      "papers": [
        {
          "title": "Simultaneous Tailoring of Chemical Composition and Morphology Configuration in Metal Hexacyanoferrate for Ultrafast and Durable Sodium-ion Storage",
          "journal": "Angewandte Chemie International Edition",
          "year": 2024
        },
        {
          "title": "Variant-Localized High-Concentration Electrolyte without Phase Separation for Low-Temperature Batteries",
          "journal": "Angewandte Chemie",
          "year": 2024
        }
      ]
    },
    {
      "school": "中国科学院长春应用化学研究所",
      "name": "张会良",
      "tags": ["高分子材料","复合材料"],
      "title": "研究员 · 博导",
      "dir": "生物降解高分子材料功能化",
      "unit": "高分子材料工程实验室",
      "url": "https://ciac.cas.cn/pmelab/yjdw/rcdw/zhlktz/dsjs/",
      "recent": "聚乳酸复合材料阻燃、增韧与预拉伸调控",
      "papers": [
        {
          "title": "Fire-safe and high-toughness PLA composites through Dual-Strategy: Ultralow-Loading PAPP@CoNi-LDH and uniaxial pre-stretching",
          "year": 2026,
          "journal": "Polymer"
        },
        {
          "title": "Synergistic effects of poly(propylene carbonate) content and prestretching on the strength, toughness, and heat resistance of polylactide/poly(propylene carbonate) blends",
          "year": 2026,
          "journal": "Chinese Journal of Polymer Science"
        }
      ],
      "email": "hlzhang@ciac.ac.cn"
    },
    {
      "school": "中国科学院长春应用化学研究所",
      "name": "邓鹏飏",
      "tags": ["膜材料","新能源"],
      "title": "研究员 · 博导",
      "dir": "功能防护材料与功能膜",
      "unit": "高分子材料工程实验室",
      "url": "https://ciac.cas.cn/pmelab/yjdw/rcdw/dpyktz/dsjs/",
      "recent": "光催化制氢与染料分离膜",
      "papers": [
        {
          "title": "Robust 3D Pt-MOF-CdS networks boosting efficient and ultra-long lifetime photocatalytic hydrogen evolution",
          "year": 2026,
          "journal": "Chemical Engineering Journal"
        },
        {
          "title": "A high flux continuous thin UiO-66-NH2 membrane (CTUM) for rapid dyes separation",
          "year": 2025,
          "journal": "Separation and Purification Technology"
        }
      ],
      "email": "pydeng@ciac.ac.cn"
    },
    {
      "school": "中国科学院长春应用化学研究所",
      "name": "姜治伟",
      "tags": ["高分子材料","复合材料"],
      "title": "研究员 · 博导",
      "dir": "高分子泡沫材料与结构调控",
      "unit": "高分子材料工程实验室",
      "url": "https://ciac.cas.cn/pmelab/yjdw/rcdw/jzwktz/dsjs/",
      "recent": "耐溶剂和形状记忆纳米复合泡沫",
      "papers": [
        {
          "title": "Unexpected super anti-compressive styrene-acrylonitrile copolymer/ polyurea nanocomposite foam with excellent solvent resistance, re-processability and shape memory performance",
          "year": 2023,
          "journal": "Composites Part B: Engineering"
        },
        {
          "title": "Preparing flame-retardant poly(phenylene oxide)/polyurea nanocomposite foam with excellent heat-resistance and shape memory performance",
          "year": 2023,
          "journal": "Composites Communications"
        }
      ],
      "email": "jiangzw@ciac.ac.cn"
    },
    {
      "school": "中国科学院长春应用化学研究所",
      "name": "徐昆",
      "tags": ["高分子材料"],
      "title": "正高级工程师",
      "dir": "智能凝胶与水溶性高分子",
      "unit": "高分子材料工程实验室",
      "url": "https://ciac.cas.cn/pmelab/yjdw/rcdw/xkktz/dsjs/",
      "recent": "耐盐与自修复凝胶",
      "papers": [
        {
          "title": "Salt-tolerant and self-healing hydrogel containing cationic hyperbranched poly (amido amine) as electrostatic and chemical cross-linking junctions",
          "year": 2025,
          "journal": "Polymer"
        },
        {
          "title": "H2S-responsive zwitterionic hydrogel as a self-healing agent for plugging microcracks in oil-well cement",
          "year": 2023,
          "journal": "Journal of Industrial and Engineering Chemistry"
        }
      ],
      "email": "xukun@ciac.ac.cn"
    },
    {
      "school": "深圳大学",
      "name": "曹培江",
      "tags": ["电子材料","传感器"],
      "title": "教授 · 硕导",
      "dir": "气体传感器、紫外探测器",
      "unit": "材料学院",
      "url": "https://cmse.szu.edu.cn/szdw1/jsml/clkxygcx/j_s/cpj.htm",
      "recent": "纳米结构传感与光催化",
      "papers": [
        {
          "title": "Boosted scavenger-free photocatalytic H2O2 production over alkali-doped poly(heptazine imide) under controlled solution conditions",
          "year": 2024,
          "journal": "Chemical Engineering Journal"
        },
        {
          "title": "Morphology engineering of hierarchical spinal nickel-cobaltite nanostructures for enhanced ethanol detection",
          "year": 2023,
          "journal": "Nano-Structures & Nano-Objects"
        }
      ],
      "email": "pjcao@szu.edu.cn"
    },
    {
      "school": "深圳大学",
      "name": "丁科元",
      "tags": ["电子材料","半导体材料"],
      "title": "教授 · 博导",
      "dir": "相变存储器材料与器件",
      "unit": "材料学院",
      "url": "https://cmse.szu.edu.cn/szdw1/jsml/clkxygcx/j_s/dky.htm",
      "recent": "相变薄膜刻蚀与电子激发开关机制",
      "papers": [
        {
          "title": "Low-damage dry etching process of Sc-Sb-Te phase-change memory film using a chlorine-based reactive atmosphere",
          "year": 2025,
          "journal": "Applied Physics Letters"
        },
        {
          "title": "Electronic excitation-induced semiconductor-metal transitions enabling ovonic threshold switching in boron telluride glasses",
          "year": 2023,
          "journal": "Chemistry of Materials"
        }
      ],
      "email": "kyting@szu.edu.cn"
    },
    {
      "school": "深圳大学",
      "name": "孙刚",
      "tags": ["新能源"],
      "title": "助理教授 · 硕导",
      "dir": "锂离子电池正极与成像",
      "unit": "材料学院",
      "url": "https://cmse.szu.edu.cn/szdw1/jsml/clkxygcx/j_s_zljs/sg.htm",
      "recent": "富锂正极稳定性与化学力学失效",
      "papers": [
        {
          "title": "Achieving Synergistic Kinetics and Stability in Li‐Rich Mn‐Based Oxides via AlPO4 ‐Assisted Multi‐Scale Regulation",
          "year": 2026,
          "journal": "Advanced Energy Materials"
        },
        {
          "title": "Decoupling Chemo‐Mechanical Failure for Robust Li‐Rich Cathodes",
          "year": 2026,
          "journal": "Advanced Functional Materials"
        }
      ],
      "email": "sgang2@szu.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "刘文贤",
      "tags": ["新能源","电催化"],
      "title": "副教授 · 博导",
      "dir": "电催化、水系锌基电池",
      "unit": "材料科学与工程学院",
      "url": "https://homepage.zjut.edu.cn/lwx/",
      "recent": "锌空气电池与低配位镍催化",
      "papers": [
        {
          "title": "Restricting Two-Electron Oxygen Reduction via Secondary Coordinated Sulfur Enabling Ultralong-Lifespan Zn-Air Batteries",
          "year": 2025,
          "journal": "Angewandte Chemie International Edition"
        },
        {
          "title": "Coupling Value-Added Methanol Oxidation with CO2 Electrolysis by Low-Coordinated Atomic Ni Sites",
          "year": 2025,
          "journal": "ACS Nano",
          "doi": "10.1021/acsnano.5c03677"
        }
      ],
      "email": "liuwx@zjut.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "周成双",
      "tags": ["金属材料","增材制造","氢脆"],
      "title": "教授 · 博导",
      "dir": "金属材料氢脆、增材制造",
      "unit": "材料科学与工程学院",
      "url": "https://homepage.zjut.edu.cn/zcs/",
      "recent": "高压氢环境下管线钢和中熵合金抗氢脆",
      "papers": [
        {
          "title": "The regulation of dislocation and precipitated phase improving hydrogen embrittlement resistance of pipeline steel in high pressure hydrogen environment",
          "year": 2024,
          "journal": "International Journal of Fatigue"
        },
        {
          "title": "Suppressing hydrogen embrittlement of a CrCoNi medium-entropy alloy by triggering co-segregation of carbon, boron, and Cr",
          "year": 2024,
          "journal": "Corrosion Science"
        }
      ],
      "email": "zhoucs@zjut.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "何荟文",
      "tags": ["高分子材料"],
      "title": "副教授 · 博导",
      "dir": "高分子循环利用",
      "unit": "材料科学与工程学院",
      "url": "https://homepage.zjut.edu.cn/hhw2/",
      "recent": "聚氨酯回收与纳米纤维自组装",
      "papers": [
        {
          "title": "Prospects of High Value Recycling Methods for Polyurethane Based on Selective cleavage of CO/CN Bonds",
          "year": 2025,
          "journal": "Green Chemistry"
        },
        {
          "title": "Nanotoroid Self-Weaving from Nanofibers Assembled by a Radially Symmetrical POSS-Based Dendrimer",
          "year": 2025,
          "journal": "ACS Macro Letters"
        }
      ],
      "email": "hehuiwen@zjut.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "张惠斌",
      "tags": ["粉末冶金","金属材料","表面工程"],
      "title": "教授 · 博导",
      "dir": "多孔金属功能材料、粉末冶金",
      "unit": "材料科学与工程学院",
      "url": "https://homepage.zjut.edu.cn/zhb2017/",
      "recent": "高熵合金粉体、激光沉积涂层腐蚀磨损",
      "papers": [
        {
          "title": "Low temperature CaH2-assisted molten salt synthesis of ultrafine high entropy alloy powders for CO catalytic oxidation",
          "year": 2025,
          "journal": "Journal of Alloys and Compounds"
        },
        {
          "title": "Unveiling the corrosion-wear synergy in laser-deposited AlCoCrFe2NiTixC high-entropy alloy composite coatings via in-situ triboelectrochemical techniques",
          "year": 2025,
          "journal": "Corrosion Science"
        }
      ],
      "email": "zhanghb@zjut.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "唐谊平",
      "tags": ["金属材料","新能源"],
      "title": "教授 · 博导",
      "dir": "金属功能材料、新能源材料",
      "unit": "材料科学与工程学院",
      "url": "https://homepage.zjut.edu.cn/typ2/",
      "recent": "磁场调控锂氧电池、电解铜箔集流体",
      "papers": [
        {
          "title": "Enhancing energy conversion efficiency and suppression of side reactions in Li-O2 batteries through a magnetic field strategy",
          "year": 2026,
          "journal": "Journal of the American Chemical Society"
        },
        {
          "title": "Effect of pulse electrodeposition process on the microstructure and properties of electrolytic copper foil as anode current collectors",
          "year": 2025,
          "journal": "Electrochimica Acta"
        }
      ],
      "email": "tangyiping@zjut.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "侯广亚",
      "tags": ["表面工程","金属材料","电催化"],
      "title": "副教授 · 硕导",
      "dir": "金属表面改性、多孔金属与能源材料",
      "unit": "材料科学与工程学院",
      "url": "https://homepage.zjut.edu.cn/hgy2/",
      "recent": "多孔镍基电极用于甲醇与尿素氧化",
      "papers": [
        {
          "title": "Convenient construction of porous dendritic Cu-doped Ni@PPy/stainless steel mesh electrode for oxidation of methanol and urea",
          "year": 2023,
          "journal": "Applied Surface Science"
        },
        {
          "title": "Electrooxidation performance of cotton-cloth derived Ni-based hollow microtubular weave catalytic electrode for methanol and urea",
          "year": 2023,
          "journal": "Metals"
        }
      ],
      "email": "houguangya@zjut.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "张旺",
      "tags": ["电催化","新能源"],
      "title": "副教授 · 博导",
      "dir": "电催化与金属有机框架材料",
      "unit": "材料科学与工程学院",
      "url": "https://homepage.zjut.edu.cn//zhangwang/",
      "recent": "铜基共价有机框架中的电催化硝酸盐还原",
      "papers": [
        {
          "title": "Proton-feeding dual-N claw sites in a copper-covalent organic framework promote hydrogenation kinetics for electrocatalytic nitrate reduction",
          "year": 2026,
          "journal": "Journal of the American Chemical Society"
        }
      ],
      "email": "zhangwang@zjut.edu.cn"
    },
    {
      "school": "兰州理工大学",
      "name": "李小强",
      "tags": ["塑性成形/模具","金属材料","复合材料"],
      "title": "副教授 · 硕导",
      "dir": "镁合金塑性成形与热变形行为",
      "unit": "材料科学与工程学院",
      "url": "https://cailiao.lut.edu.cn/info/1160/6639.htm",
      "recent": "用机器学习预测镁锂基复合材料的热压缩变形，研究镁锌合金管热弯曲时的组织演变",
      "papers": [
        {
          "title": "Research on predicting the thermocompression deformation behavior of Mg–Li matrix composite using machine learning and traditional techniques",
          "year": 2024,
          "journal": "Journal of Materials Research and Technology"
        },
        {
          "title": "Study on microstructure evolution and deformation behavior of Mg-Zn base alloy pipes during hot bending",
          "year": 2024,
          "journal": "Journal of Materials Research and Technology"
        }
      ],
      "email": "lixiaoqiangcn@sina.com"
    },
    {
      "school": "兰州理工大学",
      "name": "杨鹏辉",
      "tags": ["金属材料","表面工程"],
      "title": "副教授 · 研究生导师",
      "dir": "金属材料组织性能与高温腐蚀",
      "unit": "材料科学与工程学院",
      "url": "https://cailiao.lut.edu.cn/info/1184/6641.htm",
      "recent": "高钛耐磨钢组织与性能、铝对镍基合金高温熔盐腐蚀的影响",
      "papers": [
        {
          "title": "Investigation of the microstructure and properties on high titanium wear resistance steel",
          "year": 2025,
          "journal": "Journal of Materials Research and Technology"
        },
        {
          "title": "Investigation of the high temperature molten salt corrosion properties of Inconel625 alloy with Al",
          "year": 2024,
          "journal": "Materials Characterization"
        }
      ],
      "email": "yangph@lut.edu.cn"
    },
    {
      "school": "中国科学院深圳先进技术研究院",
      "name": "钟国华",
      "tags": ["计算材料学","材料物理","新能源"],
      "title": "研究员 · 博导",
      "dir": "能源材料理论计算与人工智能辅助设计",
      "unit": "光子信息与能源材料研究中心",
      "url": "https://pie.siat.ac.cn/worker/116.html",
      "recent": "常压下三维碳结构与氢掺杂氮化硼的高温超导理论研究",
      "papers": [
        {
          "title": "Ambient-pressure high-temperature superconductivity exceeding 100 K in 3D carbon structures",
          "year": 2025,
          "journal": "Physical Review B"
        },
        {
          "title": "Hydrogen-Doped c-BN as a Promising Path to High-Temperature Superconductivity Above 120 K at Ambient Pressure",
          "year": 2024,
          "journal": "Advanced Science"
        }
      ]
    },
    {
      "school": "中国科学院深圳先进技术研究院",
      "name": "丁峰",
      "tags": ["计算材料学","低维材料"],
      "title": "研究员 · 博导",
      "dir": "材料生长的微观动力学与理论机制",
      "unit": "碳中和技术研究所",
      "url": "https://itcn.siat.ac.cn/siat/2025-02/14/article_2025022702475461827.html",
      "recent": "菱方氮化硼单晶外延生长与氮化硼层间石墨烯纳米带",
      "papers": [
        {
          "title": "Bevel-Edge Epitaxy of Ferroelectric Rhombohedral Boron Nitride Single Crystal",
          "year": 2024,
          "journal": "Nature"
        },
        {
          "title": "Graphene Nanoribbons Grown in hBN Stacks for High-Performance Electronics",
          "year": 2024,
          "journal": "Nature"
        }
      ],
      "email": "f.ding@siat.ac.cn"
    },
    {
      "school": "中国科学院深圳先进技术研究院",
      "name": "孙源淼",
      "tags": ["计算材料学","新能源","电催化"],
      "title": "研究员 · 博导",
      "dir": "计算材料学、人工智能与能源转化",
      "unit": "碳中和技术研究所",
      "url": "https://cxqjzx.siat.ac.cn/siat/2025-02/14/article_2025021400341735957.html",
      "recent": "自旋相关电催化和尖晶石氧化物在电化学水氧化中的表面重构",
      "papers": [
        {
          "title": "Spin-Dependent Electrocatalysis",
          "year": 2024,
          "journal": "National Science Review"
        },
        {
          "title": "Navigating Surface Reconstruction of Spinel Oxides for Electrochemical Water Oxidation",
          "year": 2023,
          "journal": "Nature Communications"
        }
      ],
      "email": "sunym@siat.ac.cn"
    },
    {
      "school": "中国科学院深圳先进技术研究院",
      "name": "金桓宇",
      "tags": ["新能源","电催化"],
      "title": "研究员 · 博导",
      "dir": "电催化与绿色制氢",
      "unit": "碳中和技术研究所",
      "url": "https://itcn.siat.ac.cn/siat/2025-02/14/article_2025021400341679115.html",
      "recent": "电催化动态活性位点与海水直接电解制氢",
      "papers": [
        {
          "title": "Dynamic Active Sites in Electrocatalysis",
          "year": 2024,
          "journal": "Angewandte Chemie International Edition"
        },
        {
          "title": "Advancing direct seawater electrocatalysis for green and affordable hydrogen",
          "year": 2023,
          "journal": "One Earth"
        }
      ],
      "email": "hy.jin2@siat.ac.cn"
    },
    {
      "school": "中国科学院深圳先进技术研究院",
      "name": "姚文娇",
      "tags": ["新能源"],
      "title": "副研究员 · 博导",
      "dir": "储能电池材料与器件",
      "unit": "碳中和技术研究所",
      "url": "https://itcn.siat.ac.cn/siat/2025-02/14/article_2025022709131011352.html",
      "recent": "双离子掺杂改善钠离子电池层状氧化物正极的高电压倍率性能",
      "papers": [
        {
          "title": "Improving high-voltage high-rate performance of P2 layered oxide cathode by dual-ion doping strategy for sodium-ion batteries",
          "year": 2024,
          "journal": "Journal of Materials Chemistry A"
        }
      ],
      "email": "wj.yao@siat.ac.cn"
    },
    {
      "school": "中国科学院深圳先进技术研究院",
      "name": "蒋春磊",
      "tags": ["新能源"],
      "title": "正高级工程师 · 博导",
      "dir": "新型储能材料与器件",
      "unit": "碳中和技术研究所",
      "url": "https://itcn.siat.ac.cn/siat/2025-02/13/article_2025021310252955104.html",
      "recent": "双离子电池合金负极的界面应力释放与固态电解质界面设计",
      "papers": [
        {
          "title": "Interface stress relieving via plasma induced catalytic graphitization for durable alloying anodes in dual-ion batteries",
          "year": 2025,
          "journal": "Chemical Engineering Journal"
        },
        {
          "title": "Significant Strain Dissipation via Stiff-Tough Solid Electrolyte Interphase Design for Highly Stable Alloying Anodes",
          "year": 2023,
          "journal": "Angewandte Chemie International Edition"
        }
      ],
      "email": "cl.jiang@siat.ac.cn"
    },
    {
      "school": "中国科学院深圳先进技术研究院",
      "name": "王晓",
      "tags": ["低维材料","电催化"],
      "title": "研究员 · 博导",
      "dir": "低维材料生长与催化",
      "unit": "碳中和技术研究所",
      "url": "https://itcn.siat.ac.cn/siat/2025-02/14/article_2025022708505662403.html",
      "recent": "石墨烯等二维材料的褶皱形成机制与碳纳米管异质结构催化",
      "papers": [
        {
          "title": "Wrinkle formation in synthesized graphene and 2D materials",
          "year": 2024,
          "journal": "Materials Today"
        },
        {
          "title": "Biaxially-strained phthalocyanine at polyoxometalate@carbon nanotube heterostructure boosts oxygen reduction catalysis",
          "year": 2023,
          "journal": "Angewandte Chemie International Edition"
        }
      ],
      "email": "xiao.wang@siat.ac.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "王扬帆",
      "tags": ["金属材料","增材制造","激光加工"],
      "title": "讲师 · 硕导",
      "dir": "激光增材制造、高熵合金与高温合金",
      "unit": "机械工程学院",
      "url": "https://homepage.zjut.edu.cn/wyf1/",
      "recent": "钨改性铁铬钒基中熵合金的高温氧化与热压缩变形",
      "papers": [
        {
          "title": "Improving high temperature oxidation resistance via tungsten modification in FeCr2V-based low activation medium entropy alloys",
          "year": 2025,
          "journal": "Materials Characterization"
        },
        {
          "title": "Hot compressive deformation of W-modified FeCr2V-based medium entropy alloys: Microstructure and strengthening mechanism studies",
          "year": 2024,
          "journal": "Materials Characterization"
        }
      ],
      "email": "wangyangfan@zjut.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "刘少武",
      "tags": ["增材制造","激光加工","表面工程"],
      "title": "研究员 · 博导",
      "dir": "激光复合喷涂、表面制造与增材制造",
      "unit": "激光先进制造研究院",
      "url": "https://homepage.zjut.edu.cn/lsw/",
      "recent": "激光辅助冷喷涂钛合金的组织细化，以及钢铝异质界面结合",
      "papers": [
        {
          "title": "Laser-assisted cold spray additive manufacturing of Ti6Al4V: Synergistic evolution of microstructure refinement and interface bonding",
          "year": 2026,
          "journal": "Materials Science in Additive Manufacturing"
        },
        {
          "title": "Synergistic optimization of heterogeneous interface bonding and surface performance of 316 stainless steel coatings deposited on 7050Al alloy substrates via laser-assisted cold spray",
          "year": 2026,
          "journal": "Journal of Materials Research and Technology"
        }
      ],
      "email": "shaowuliu@zjut.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "吴国龙",
      "tags": ["增材制造","激光加工","表面工程"],
      "title": "教授 · 博导",
      "dir": "激光复合制造与增材制造",
      "unit": "激光先进制造研究院",
      "url": "https://homepage.zjut.edu.cn/wgl/",
      "recent": "镁合金和钛合金表面激光辅助等离子电解氧化涂层的耐腐蚀和抗热震性能",
      "papers": [
        {
          "title": "The growth mechanism and corrosion resistance of laser-assisted plasma electrolytic oxidation (PEO) composite coating on AZ31B magnesium alloy",
          "year": 2025,
          "journal": "Journal of Magnesium and Alloys",
          "doi": "10.1016/j.jma.2024.01.033"
        },
        {
          "title": "High-temperature oxidation and thermal shock resistance of laser-assisted PEO ceramic coatings on Ti6Al4V alloy",
          "year": 2025,
          "journal": "Ceramics International",
          "doi": "10.1016/j.ceramint.2025.04.419"
        }
      ],
      "email": "glwu@zjut.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "葛鸿浩",
      "tags": ["焊接/连接","增材制造","激光加工"],
      "title": "副研究员 · 硕导",
      "dir": "材料加工过程流动、传热与传质模拟",
      "unit": "激光先进制造研究院",
      "url": "https://homepage.zjut.edu.cn/ghh/",
      "recent": "钛合金原位合金化增材制造组织调控和铝合金激光焊接气孔控制",
      "papers": [
        {
          "title": "Partially-melted refractory particles as active microstructural modulators in in-situ alloying additive manufacturing of titanium alloys",
          "year": 2026,
          "journal": "Additive Manufacturing"
        },
        {
          "title": "Study on the mechanism of different heat transfer modes on porosity controlling during laser welding in aluminium alloy T-joints",
          "year": 2026,
          "journal": "Optics & Laser Technology"
        }
      ],
      "email": "gehh@zjut.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "王鹏飞",
      "tags": ["金属材料","增材制造","金属疲劳"],
      "title": "副研究员 · 硕导",
      "dir": "金属材料超高周疲劳与非线性超声检测",
      "unit": "机械工程学院",
      "url": "https://homepage.zjut.edu.cn/pfwang/",
      "recent": "电弧增材制造 316L 不锈钢的疲劳性能与裂纹尖端塑性区超声表征",
      "papers": [
        {
          "title": "Fatigue properties of wire arc additive manufactured 316L after solution treatment",
          "year": 2026,
          "journal": "Materials Testing"
        },
        {
          "title": "Experimental and simulation study on nonlinear ultrasonic characterization of crack tip plastic zone in wire arc additive manufacturing 316 L",
          "year": 2025,
          "journal": "Theoretical and Applied Fracture Mechanics"
        }
      ],
      "email": "pfwang@zjut.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "李波",
      "tags": ["激光加工","表面工程","金属材料"],
      "title": "副研究员 · 博导",
      "dir": "激光复合制造、再制造与表面强化",
      "unit": "激光先进制造研究院",
      "url": "https://homepage.zjut.edu.cn/lb2102/",
      "recent": "激光诱导界面反应和同步喷丸对冷喷涂钛合金颗粒间结合的影响",
      "papers": [
        {
          "title": "A laser-induced in-situ interfacial reaction enables inter-particle metallurgical bonding for cold sprayed Ti6Al4V",
          "year": 2026,
          "journal": "Materials Today Communications"
        },
        {
          "title": "Improved inter-particle bonding of cold sprayed Ti6Al4V coatings by synchronously coupling with laser irradiation and in-situ shot peening during deposition process",
          "year": 2026,
          "journal": "Surface and Coatings Technology"
        }
      ],
      "email": "libo1011@zjut.edu.cn"
    },
    {
      "school": "浙江工业大学",
      "name": "杨高林",
      "tags": ["增材制造","激光加工"],
      "title": "副教授 · 硕导",
      "dir": "激光增材制造与再制造",
      "unit": "激光先进制造研究院",
      "url": "https://homepage.zjut.edu.cn/ygl/",
      "recent": "激光粉末床熔融悬垂结构支撑设计与多孔钽结构力学性能",
      "papers": [
        {
          "title": "Support design of overhanging structure for laser powder bed fusion",
          "year": 2023,
          "journal": "Journal of Materials Research and Technology"
        },
        {
          "title": "Effects of Unit Cell Topology on the Mechanical Properties of Porous Tantalum Structures via Laser Powder Bed Fusion",
          "year": 2023,
          "journal": "Advanced Engineering Materials"
        }
      ]
    },
    {
      "school": "深圳大学",
      "name": "黄成鹏",
      "tags": ["金属材料","热处理"],
      "title": "助理教授 · 硕导",
      "dir": "高强钢组织调控与力学性能",
      "unit": "材料学院",
      "url": "https://cmse.szu.edu.cn/szdw1/jsml/clkxygcx/j_s_zljs/hcp.htm",
      "recent": "相变诱发塑性钢中的位错强化与淬火配分钢的应变速率敏感性",
      "papers": [
        {
          "title": "Dual role of dislocations in enhancing strength-ductility synergy in a TRIP-assisted steel",
          "year": 2025,
          "journal": "Materials Science and Engineering: A"
        },
        {
          "title": "Carbon induced negative strain-rate sensitivity of a quenching and partitioning steel",
          "year": 2023,
          "journal": "Acta Materialia"
        }
      ],
      "email": "cphuang@szu.edu.cn"
    },
    {
      "school": "上海交通大学",
      "name": "韩先洪",
      "recent": "热冲压中锰钢低温回火工艺与铝合金热冲压界面传热",
      "papers": [
        {
          "title": "Effect of low-temperature tempering parameters on hot-stamped medium-Mn steel and process optimization",
          "year": 2026,
          "journal": "Journal of Materials Science & Technology"
        },
        {
          "title": "Investigation of the interfacial heat transfer coefficient during hot stamping of aluminum alloy and its influencing factors",
          "year": 2026,
          "journal": "Applied Thermal Engineering"
        }
      ]
    },
    {
      "school": "上海交通大学",
      "name": "胡启",
      "recent": "各向异性屈服准则、畸变硬化模型与板材回弹预测",
      "papers": [
        {
          "title": "A general, flexible and analytical yield criterion framework developed from a novel strategy: Gradual surface-distortion",
          "year": 2025,
          "journal": "International Journal of Plasticity"
        },
        {
          "title": "User friendly FE Formulation for anisotropic distortional hardening model based on non-associated flow plasticity and its application to springback prediction",
          "year": 2024,
          "journal": "Thin-Walled Structures"
        }
      ]
    },
    {
      "school": "中国科学技术大学",
      "name": "刘仁慈",
      "recent": "钛铝合金硼化物调控及钼改性合金调制组织",
      "papers": [
        {
          "title": "Segregation-controlled boride regulation and its interactions with the matrix in TiAl alloys",
          "year": 2026,
          "journal": "Scripta Materialia"
        },
        {
          "title": "Formation of a novel α2 + β0 modulated microstructure in a Mo-modified γ-TiAl alloy",
          "year": 2025,
          "journal": "Rare Metals"
        }
      ]
    },
    {
      "school": "中国科学技术大学",
      "name": "雷家峰",
      "recent": "钛合金保载疲劳、织构与厚板的拉伸和蠕变性能",
      "papers": [
        {
          "title": "Effect of hold time on dwell fatigue behavior of Ti-6.5Al-3.5Mo-1.5Zr-0.3Si alloy with equiaxed microstructure",
          "year": 2025,
          "journal": "International Journal of Fatigue"
        },
        {
          "title": "Effect of texture on the room temperature tensile and creep properties of Ti-6Al-4V plate with large thickness",
          "year": 2024,
          "journal": "Journal of Materials Research and Technology"
        }
      ]
    },
    {
      "school": "厦门大学",
      "name": "白华",
      "recent": "弹性导电纤维的同轴 3D 打印与应力监测压电器件",
      "papers": [
        {
          "title": "Liquid metal organic high-internal-phase emulsion for coaxial 3D printing of elastic conductive fibers",
          "year": 2026,
          "journal": "Matter"
        },
        {
          "title": "Load-bearing piezoelectric integrated device with inherent stress monitoring capabilities",
          "year": 2025,
          "journal": "Advanced Functional Materials"
        }
      ]
    },
    {
      "school": "厦门大学",
      "name": "谢清水",
      "recent": "富锂电池正极的快速化成与厚电极制造",
      "papers": [
        {
          "title": "Fast formation to reinforce lithium-rich Cathodes",
          "year": 2026,
          "journal": "Nature"
        },
        {
          "title": "Coherent twins for manufacturing thick lithium-rich battery positive electrodes",
          "year": 2026,
          "journal": "Nature Nanotechnology"
        }
      ]
    },
    {
      "school": "山东大学",
      "name": "孔祥山",
      "recent": "铝锂合金粉末中的晶界偏析与面心立方金属纳米空洞建模",
      "papers": [
        {
          "title": "Influence of lithium addition on grain boundary behavior and segregation in gas-atomized Al–Li powders: Insights from experimental and first-principles studies",
          "year": 2026,
          "journal": "Journal of Materials Research and Technology"
        },
        {
          "title": "A robust modeling framework for predicting nanovoid structures and energetics in FCC metals",
          "year": 2025,
          "journal": "Acta Materialia"
        }
      ]
    },
    {
      "school": "西北工业大学",
      "name": "林鑫",
      "recent": "激光粉末床熔融增材制造中的凝固界面形貌与单晶外延失稳",
      "papers": [
        {
          "title": "Instability in Single-Crystal Epitaxy during Laser Powder Bed Fusion Driven by Solidification Interface Morphology",
          "year": 2026,
          "journal": "Additive Manufacturing",
          "doi": "10.1016/j.addma.2026.105339"
        }
      ]
    },
    {
      "school": "南方科技大学",
      "name": "白家鸣",
      "recent": "利用 3D 打印微毛细管控制气泡释放以提高全解水效率",
      "papers": [
        {
          "title": "Manageable Bubble Release Through 3D Printed Microcapillary for Highly Efficient Overall Water Splitting",
          "year": 2023,
          "journal": "Advanced Science"
        }
      ]
    },
    {
      "school": "武汉理工大学",
      "name": "胡楷雄",
      "recent": "通过高斯过程回归和多目标优化改进激光熔覆工艺，研究 316L 不锈钢熔覆参数",
      "papers": [
        {
          "title": "Optimization of Multi-Track, Multi-Layer Laser Cladding Process Parameters Using Gaussian Process Regression and Improved Multi-Objective Particle Swarm Optimization",
          "year": 2025,
          "journal": "The International Journal of Advanced Manufacturing Technology"
        },
        {
          "title": "Application of Taguchi-Grey Relational Analysis for Optimizing Process Parameters of Laser Cladding for 316L Stainless Steel",
          "year": 2025,
          "journal": "International Journal on Interactive Design and Manufacturing"
        }
      ]
    },
    {
      "school": "武汉理工大学",
      "name": "刘芙蓉",
      "recent": "低温下锂离子电池直流脉冲预热参数的敏感性分析",
      "papers": [
        {
          "title": "Sensitivity Analysis on the Parameters of Lithium-ion Battery DC Pulse Preheating under Low Temperature",
          "year": 2023,
          "journal": "International Journal of Energy Research"
        }
      ]
    }
  ];
  const schools = new Set(data.schools.map(s=>s.name));
  const seen = new Set();
  for (const {school, papers, recent, researchAt = checkedAt, ...profile} of records) {
    const id = school + '|' + profile.name;
    if (!schools.has(school) || seen.has(id)) throw Error('单位无效或导师重复 ' + id);
    seen.add(id);
    const dest = data.schoolExtra[school] ||= {};
    const mentors = dest.mentors ||= [];
    let person = mentors.find(m=>m.name === profile.name);
    if (!person) {
      if (!profile.url) throw Error('缺少导师原档 ' + id);
      person = {...profile, checkedAt};
      mentors.push(person);
    } else if (profile.url) {
      throw Error('新增导师与原档重复 ' + id);
    }
    person.recent = recent;
    person.researchAt = researchAt;
    person.papers = papers.map(p=>({...p, url:p.doi ? 'https://doi.org/' + p.doi : p.url || person.url}));
  }
  data.mentorUpdatedAt = '2026-12-16';
})();
