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

/* 院系名录和个人主页交叉整理。论文依据个人主页 DOI 或作者全名、署名单位和研究领域核对。
   programs 仅表示博士生导师名录列出的专业，不表示硕士招生计划。 */
(() => {
  'use strict';
  const data = window.SITE_DATA;
  const checkedAt = '2026-12-23';
  const profiles = [
    {"name":"白鹏鹏","title":"助理研究员","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1096/2260.htm","dir":"极端工况下表面/界面科学与技术","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"曹安源","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"北京大学","url":"https://www.mse.pku.edu.cn/info/1200/1321.htm","dir":"纳米科技及应用研究","sourceUrl":"https://www.mse.pku.edu.cn/jzyg/zzjs.htm","sourceLabel":"院系名录","email":"anyuan@pku.edu.cn"},
    {"name":"杜建忠","title":"教授","unit":"材料科学与工程学院","school":"同济大学","url":"https://smse.tongji.edu.cn/info/2176/7614.htm","dir":"高分子化学","sourceUrl":"https://smse.tongji.edu.cn/sy_xb/szdw/jsjj/rcjh.htm","sourceLabel":"院系名录"},
    {"name":"缪昌文","title":"教授","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2025/0410/c2590a524484/page.htm","dir":"混凝土微结构调控机理","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"马来鹏","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068567.html","dir":"石墨烯的CVD制备与柔性光/电器件应用","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"lpma@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"白玉俊","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1591/25597.htm","dir":"先进功能材料的设计、制备、性能及应用研究","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"byj97@sdu.edu.cn"},
    {"name":"陈重学","title":"教授 · 博导","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1033/172261.htm","dir":"电化学储能","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"杨劼人","title":"教授","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/5415.htm","dir":"先进稀有金属材料及其高性能制备技术研究","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"yangjieren@scu.edu.cn"},
    {"name":"陈秀华","title":"教授","unit":"材料与能源学院","school":"云南大学","url":"https://sme.ynu.edu.cn/info/1004/1166.htm","dir":"新能源科学领域：光伏产业太阳能硅基材料与器件研究","sourceUrl":"http://sme.ynu.edu.cn/szdw/zgzc.htm","sourceLabel":"院系名录"},
    {"name":"安钧鸿","title":"教授 · 博士生导师","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=58","dir":"量子物理基础问题研究","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"富忠恒","title":"特聘副研究员","unit":"高精尖学院","school":"北京科技大学","url":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/2025-06-20/362.html","dir":"基于原子尺度计算与人工智能的有机缓蚀剂智能设计","sourceUrl":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/","sourceLabel":"导师介绍","email":"fuzhongheng@ustb.edu.cn"},
    {"name":"白秀琴","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202109/t20210913_851432.shtml","dir":"船舶动力系统可靠性","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"陈启宏","title":"教授","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358648.shtml","dir":"新能源系统感知与控制","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录","email":"chenqh@whut.edu.cn","recent":"在线电化学阻抗测量的谐振控制","papers":[{"title":"Multiple Resonant Control With Noise-Aware Multisine Excitation for Online EIS Measurement of Lithium-Ion Batteries","journal":"IEEE Transactions on Instrumentation and Measurement","year":2026,"doi":"10.1109/tim.2026.3746813"}]},
    {"name":"蔡正国","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2018/0521/c14707a195946/page.htm","dir":"配位聚合与大分子设计","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"卞梦颖","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1372.htm","dir":"低维磁性异质结构的构建及性能调控","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"bianmy@bjut.edu.cn"},
    {"name":"曹东兴","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://msm.bjut.edu.cn/info/1140/3243.htm","dir":"非线性动力学","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）","机械（0855）"],"email":"caostar@bjut.edu.cn"},
    {"name":"吴鑫华","title":"院系师资","unit":"沙钢钢铁学院","school":"苏州大学","url":"https://ssis.suda.edu.cn/01/7c/c34992a655740/page.htm","dir":"金属材料与增材制造","sourceUrl":"https://ssis.suda.edu.cn/jswyjy/list.htm","sourceLabel":"院系名录","email":"xwu@suda.edu.cn"},
    {"name":"郭文跃","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2018/1212/c13592a187739/page.htm","dir":"重质油结构分析","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"邓意达","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1335/14513.htm","dir":"微纳材料制备与表界面调控、燃料电池/金属空气电池、金属材料腐蚀防护","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"yd_deng@hainanu.edu.cn"},
    {"name":"杨然兵","title":"研究生导师","unit":"机电工程学院","school":"海南大学","url":"https://smee.hainanu.edu.cn/info/1111/9423.htm","dir":"智能农机装备","sourceUrl":"https://smee.hainanu.edu.cn/yjspy/yjsds/js.htm","sourceLabel":"研究生导师名录","email":"yangranbing@hainanu.edu.cn"},
    {"name":"麻生明","title":"院系师资","unit":"化学系","school":"复旦大学","url":"https://chemistry.fudan.edu.cn/64/17/c45147a680983/page.htm","dir":"联烯及其类似物的研究","sourceUrl":"https://chemistry.fudan.edu.cn/_s169/45118/list.psp","sourceLabel":"院系名录"},
    {"name":"陈泽国","title":"副教授 · 博士生导师","unit":"先进制造学院","school":"南京大学","url":"https://same.nju.edu.cn/info/1014/1070.htm","dir":"人工微结构材料","sourceUrl":"https://same.nju.edu.cn/szdw/wzmd.htm","sourceLabel":"院系名录","email":"zeguoc@nju.edu.cn"},
    {"name":"刘加平","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2017/0507/c2590a188782/page.htm","dir":"AI算法与先进智能建造","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"李照东","title":"教授","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1017/168801.htm","dir":"半导体先进原子级制造工艺与装备","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"黄雪飞","title":"教授","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/7212.htm","dir":"材料在变形及热机械处理中的组织演化与理论模拟","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"huangxf08@scu.edu.cn"},
    {"name":"管洪涛","title":"教授 · 博士生导师","unit":"材料与能源学院","school":"云南大学","url":"https://sme.ynu.edu.cn/info/1004/1165.htm","dir":"金属氧化物及其碳复合材料的制备","sourceUrl":"http://sme.ynu.edu.cn/szdw/zgzc.htm","sourceLabel":"院系名录"},
    {"name":"杜光源","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/174464.htm","dir":"植物水分关系、植物水力学与植物核磁共振成像","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录","recent":"深层土壤水分消耗与植物水力调节","papers":[{"title":"Direct characterization of deep soil water depletion reveals hydraulic adjustment of apple trees to edaphic changes","journal":"Agricultural and Forest Meteorology","year":2024,"doi":"10.1016/j.agrformet.2024.109932"}]},
    {"name":"柴国志","title":"院系师资","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=14","dir":"基于布里渊散射的磁振子行为研究","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"马菱薇","title":"研究员","unit":"高精尖学院","school":"北京科技大学","url":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/2025-03-25/357.html","dir":"智能防腐涂层及表面防护技术","sourceUrl":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/","sourceLabel":"导师介绍","email":"mlw1215@ustb.edu.cn"},
    {"name":"陈德山","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202109/t20210913_851753.shtml","dir":"无人船自主航行、水下探测与成像","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"陈子勇","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1406.htm","dir":"轻质耐高温难变形特种结构材料的研究","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"czy@bjut.edu.cn"},
    {"name":"陈芳萍","title":"研究员","unit":"材料科学与工程学院","school":"华东理工大学","url":"https://clxy.ecust.edu.cn/2013/1106/c4926a39718/page.htm","dir":"老龄骨缺损修复材料及其生物学效应研究","sourceUrl":"https://clxy.ecust.edu.cn/4640/list.htm","sourceLabel":"院系名录","email":"fpchen@ecust.edu.cn"},
    {"name":"王德永","title":"教授","unit":"沙钢钢铁学院","school":"苏州大学","url":"https://ssis.suda.edu.cn/03/bc/c34992a656316/page.htm","dir":"低碳冶金新流程与新技术","sourceUrl":"https://ssis.suda.edu.cn/jswyjy/list.htm","sourceLabel":"院系名录","email":"dywang@suda.edu.cn"},
    {"name":"马培勇","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3977.htm","dir":"热流体过程装备与节能环保工程","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","project":{"topic":"农林生物质热解制备2D超薄碳材料反应机制与结构调控","start":2024,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"杨晓伟","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1101/16295.htm","dir":"二次电池关键材料","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","project":{"topic":"镁离子电池高导离子固体电解质界面膜原位构筑及电化学性能研究","start":2022,"end":2025,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"董德华","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1335/14503.htm","dir":"燃料电池/电解电池","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"dongdh7@hainanu.edu.cn"},
    {"name":"张喜瑞","title":"研究生导师","unit":"机电工程学院","school":"海南大学","url":"https://smee.hainanu.edu.cn/info/1111/3897.htm","dir":"热带天然橡胶智能化生产、热带智能农业装备设计理论、技术与机具研究","sourceUrl":"https://smee.hainanu.edu.cn/yjspy/yjsds/js.htm","sourceLabel":"研究生导师名录","email":"zhangxr@hainanu.edu.cn"},
    {"name":"傅晓阳","title":"研究员 · 博士生导师","unit":"材料科学与工程学院","school":"北京大学","url":"https://www.mse.pku.edu.cn/info/1203/3631.htm","dir":"烯碳复合材料的制备","sourceUrl":"https://www.mse.pku.edu.cn/jzyg/zzjs.htm","sourceLabel":"院系名录","email":"fuxy@pku.edu.cn"},
    {"name":"陈召宪","title":"副教授 · 博士生导师","unit":"先进制造学院","school":"南京大学","url":"https://same.nju.edu.cn/info/1014/1069.htm","dir":"可编程声学与电磁超构材料","sourceUrl":"https://same.nju.edu.cn/szdw/wzmd.htm","sourceLabel":"院系名录","email":"zhaoxianchen@nju.edu.cn"},
    {"name":"沈宝龙","title":"教授","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2018/1023/c2590a243876/page.htm","dir":"铁磁性软磁与磁热无序合金结构调控及性能研究","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录","email":"blshen@seu.edu.cn"},
    {"name":"马宗义","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068570.html","dir":"金属基复合材料","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"zyma@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"郭胜平","title":"教授 · 博士生导师","unit":"材料与能源学院","school":"云南大学","url":"https://sme.ynu.edu.cn/info/1004/1164.htm","dir":"无机硫属晶态功能材料的创制、结构及二阶非线性光学性能的研究","sourceUrl":"http://sme.ynu.edu.cn/szdw/zgzc.htm","sourceLabel":"院系名录","email":"spguo@ynu.edu.cn","recent":"卤素配位、晶格调控与非线性光学","papers":[{"title":"Heavy‐Halide Coordination and Lattice‐Confined Molecular Alignment Enable Giant Birefringence in Hybrid Metal Halides","journal":"Advanced Functional Materials","year":2026,"doi":"10.1002/adfm.77568"},{"title":"Entropy‐Driven Structural Modulation Enables High‐Efficiency Nonlinear Optical Performance in Defective Wurtzite Selenides","journal":"Laser &amp; Photonics Reviews","year":2026,"doi":"10.1002/lpor.71266"}],"project":{"topic":"稀土硫属代磷酸盐红外非线性光学晶体的设计合成及性能研究","start":2024,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"党亚爱","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/174373.htm","dir":"环境生物物理方向研究","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录"},
    {"name":"靳志文","title":"院系师资","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=53","dir":"基于金属卤化物的电离辐射防护、智能探测与成像技术、人工智能模型与算法研究","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"李传波","title":"教授 · 博士生导师","unit":"理学院","school":"中央民族大学","url":"https://lxy.muc.edu.cn/info/1039/1237.htm","dir":"硅基异质材料与器件","sourceUrl":"https://lxy.muc.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"王冠杰","title":"副教授","unit":"高精尖学院","school":"北京科技大学","url":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/2025-03-25/356.html","dir":"材料基因工程","sourceUrl":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/","sourceLabel":"导师介绍","email":"gjwang@ustb.edu.cn"},
    {"name":"曹小华","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202108/t20210823_849758.shtml","dir":"AI智能感知与机器人技术","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"熊斌宇","title":"教授","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358588.shtml","dir":"储能系统运行与控制、人工智能","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录","project":{"topic":"规模化多堆全钒液流电池储能系统容量失衡机理与非对称协同抑制方法研究","start":2022,"end":2025,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"马敬红","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2018/0521/c14707a195991/page.htm","dir":"纳米复合材料及智能材料","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"崔素萍","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1458.htm","dir":"高性能水泥、生态建筑材料、材料LCA、环境材料","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"cuisuping@bjut.edu.cn"},
    {"name":"陈树君","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2482.htm","dir":"先进焊接方法与智能装备","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）","机械（0855）"],"email":"sjchen@bjut.edu.cn","project":{"topic":"大型密封舱原位变力场穿孔焊接熔池稳定机制及控制方法","start":2020,"end":2023,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"程起林","title":"教授 · 博导","unit":"材料科学与工程学院","school":"华东理工大学","url":"https://clxy.ecust.edu.cn/2013/1031/c4880a41888/page.htm","dir":"无机纳米材料","sourceUrl":"https://clxy.ecust.edu.cn/4640/list.htm","sourceLabel":"院系名录","email":"chengql@ecust.edu.cn"},
    {"name":"丁汉林","title":"教授","unit":"沙钢钢铁学院","school":"苏州大学","url":"https://ssis.suda.edu.cn/18/f1/c34992a661745/page.htm","dir":"结构功能一体化镁合金材料","sourceUrl":"https://ssis.suda.edu.cn/jswyjy/list.htm","sourceLabel":"院系名录","email":"dinghanlin@suda.edu.cn"},
    {"name":"毕传兴","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4168.htm","dir":"噪声测试、分析与控制、近场声全息","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"叶亚楠","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1101/4066.htm","dir":"凝胶及弹性体流变学、水凝胶复合材料增韧机理及其功能化研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"yeyanan@tyut.edu.cn"},
    {"name":"石志强","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2018/1202/c13591a187725/page.htm","dir":"表面工程与金属热处理","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"李运勇","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1205/8443.htm","dir":"高容量硅、磷、硫等纳米活性材料的三维致密结构组装与界面调控研究","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"yyli@hainanu.edu.cn"},
    {"name":"刘世豪","title":"研究生导师","unit":"机电工程学院","school":"海南大学","url":"https://smee.hainanu.edu.cn/info/1111/7253.htm","dir":"机械优化设计方法、数控机床动力学建模及优化、机械结构仿生设计","sourceUrl":"https://smee.hainanu.edu.cn/yjspy/yjsds/js.htm","sourceLabel":"研究生导师名录","project":{"topic":"热带海洋环境下风电设备传动系统失效机理及孪生体系研究","start":2026,"end":2029,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"陈皓生","title":"教授","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1094/2239.htm","dir":"微流体理论与技术","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"郭少军","title":"长聘教授","unit":"材料科学与工程学院","school":"北京大学","url":"https://www.mse.pku.edu.cn/info/1204/1242.htm","dir":"电催化、氢能、二次电池、光催化与电分析化学","sourceUrl":"https://www.mse.pku.edu.cn/jzyg/zzjs.htm","sourceLabel":"院系名录","email":"guosj@pku.edu.cn"},
    {"name":"马吉伟","title":"院系师资","unit":"材料科学与工程学院","school":"同济大学","url":"https://mif.tongji.edu.cn/info/1378/1029.htm","dir":"缺陷化学和能源电化学研究","sourceUrl":"https://smse.tongji.edu.cn/sy_xb/szdw/jsjj/rcjh.htm","sourceLabel":"院系名录","email":"jiwei.ma@tongji.edu.cn","recent":"非贵金属锰氧化物与阴离子交换膜","papers":[{"title":"Precious metal free tunable manganese oxides for sustainable anion exchange membrane fuel cells","journal":"Nature Communications","year":2026,"doi":"10.1038/s41467-026-78358-3"}]},
    {"name":"费付聪","title":"助理教授 · 博士生导师","unit":"先进制造学院","school":"南京大学","url":"https://same.nju.edu.cn/info/1014/1068.htm","dir":"拓扑量子材料晶体制备与物性调控","sourceUrl":"https://same.nju.edu.cn/szdw/wzmd.htm","sourceLabel":"院系名录","email":"feifucong@nju.edu.cn"},
    {"name":"冉千平","title":"院系师资","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2019/0510/c2590a271920/page.htm","dir":"建筑高分子功能材料与水泥基材料流变调控","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"马颖澈","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068568.html","dir":"先进核能系统用结构材料研发","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"ycma@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"彭洪尚","title":"教授","unit":"理学院","school":"中央民族大学","url":"https://lxy.muc.edu.cn/info/1039/1225.htm","dir":"生物荧光纳米传感器","sourceUrl":"https://lxy.muc.edu.cn/szdw.htm","sourceLabel":"院系名录","email":"hshpeng@muc.edu.cn"},
    {"name":"王志磊","title":"副研究员","unit":"高精尖学院","school":"北京科技大学","url":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/2025-06-20/360.html","dir":"知识与数据驱动的材料智能设计方法","sourceUrl":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/","sourceLabel":"导师介绍"},
    {"name":"初秀民","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202109/t20210913_851719.shtml","dir":"交通安全与信息化、智能船舶","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"廖耀祖","title":"教授","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2018/0711/c14707a198850/page.htm","dir":"功能纤维与有机多孔材料及其传感检测、吸附分离、清洁能源等能源环境应用研究","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"顾金楼","title":"院系师资","unit":"材料科学与工程学院","school":"华东理工大学","url":"https://clxy.ecust.edu.cn/2012/0223/c4884a54908/page.htm","dir":"多孔材料的可控制备及其在生物分子的分析与分离、生物与仿生催化","sourceUrl":"https://clxy.ecust.edu.cn/4640/list.htm","sourceLabel":"院系名录"},
    {"name":"徐艳辉","title":"研究员","unit":"沙钢钢铁学院","school":"苏州大学","url":"https://ssis.suda.edu.cn/16/ab/c34992a661163/page.htm","dir":"材料电化学、电化学振荡、冶金物理化学、金属腐蚀与防护、化学电源","sourceUrl":"https://ssis.suda.edu.cn/jswyjy/list.htm","sourceLabel":"院系名录","email":"xuyanhui@suda.edu.cn"},
    {"name":"崔接武","title":"教授","unit":"材料科学与工程学院","school":"合肥工业大学","url":"https://mse.hfut.edu.cn/info/1016/6302.htm","dir":"电化学储能材料和电磁吸波材料","sourceUrl":"https://mse.hfut.edu.cn/szdw/jsml.htm","sourceLabel":"院系名录","email":"jwcui@hfut.edu.cn"},
    {"name":"田晓青","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3359.htm","dir":"智能数控技术、系统及装备","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"tianxiaoqing@hfut.edu.cn","project":{"topic":"高速低噪声传动齿轮柔性拓扑修形精度与纹理协同控制机理研究","start":2023,"end":2026,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"吴传德","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2023/0908/c13593a411253/page.htm","dir":"仿生框架材料的制备与催化性质研究","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"廖宇兰","title":"研究生导师","unit":"机电工程学院","school":"海南大学","url":"https://smee.hainanu.edu.cn/info/1111/6723.htm","dir":"智能农机装备与技术、机电一体化技术","sourceUrl":"https://smee.hainanu.edu.cn/yjspy/yjsds/js.htm","sourceLabel":"研究生导师名录","email":"liaoyulan@hainanu.edu.cn","project":{"topic":"木薯收获机仿生收获机理及自适应控制机制研究","start":2021,"end":2024,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"侯仰龙","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"北京大学","url":"https://www.mse.pku.edu.cn/info/1205/1243.htm","dir":"材料设计合成：维数可控（异质）纳米材料的化学合成及其磁学、电磁吸波性能","sourceUrl":"https://www.mse.pku.edu.cn/jzyg/zzjs.htm","sourceLabel":"院系名录","email":"hou@pku.edu.cn"},
    {"name":"董安钢","title":"院系师资","unit":"化学系","school":"复旦大学","url":"https://chemistry.fudan.edu.cn/63/e7/c45148a680935/page.htm","dir":"纳米晶体自组装化学与功能纳米晶超晶体材料","sourceUrl":"https://chemistry.fudan.edu.cn/_s169/45118/list.psp","sourceLabel":"院系名录"},
    {"name":"张祖华","title":"教授","unit":"材料科学与工程学院","school":"同济大学","url":"https://smse.tongji.edu.cn/info/2176/7554.htm","dir":"人工智能材料设计","sourceUrl":"https://smse.tongji.edu.cn/sy_xb/szdw/jsjj/rcjh.htm","sourceLabel":"院系名录"},
    {"name":"孙正明","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2018/1007/c2590a242137/page.htm","dir":"无铅锡基焊料","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录","project":{"topic":"无铅锡基焊料的无晶须化研究","start":2025,"end":2029,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"黄志锋","title":"教授 · 博士生导师","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1025/146871.htm","dir":"燃烧温度场检测：传统燃料以及氨氢等新型燃料燃烧三维温度场和介质浓度场测量","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"廖梦舟","title":"特聘研究员 · 博导","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/6683.htm","dir":"跨尺度摩擦原理","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"mengzliao@scu.edu.cn"},
    {"name":"柳清菊","title":"教授","unit":"材料与能源学院","school":"云南大学","url":"https://sme.ynu.edu.cn/info/1004/1288.htm","dir":"新型能源材料、光催化材料等的研究","sourceUrl":"http://sme.ynu.edu.cn/szdw/zgzc.htm","sourceLabel":"院系名录"},
    {"name":"解迎革","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/272623.htm","dir":"环境生物物理、土壤物理学、农田土壤修复","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录"},
    {"name":"刘玉孝","title":"院系师资","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=71","dir":"广义相对论、高维时空引力、黑洞物理和引力波","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录","project":{"topic":"银河系内致密双星系统的引力波模板和信号识别研究","start":2021,"end":2026,"fund":"国家重点研发计划","checkedAt":"2026-12-23"}},
    {"name":"付玉彬","title":"院系师资","unit":"材料科学与工程学院","school":"中国海洋大学","url":"https://mse.ouc.edu.cn/2014/0916/c32459a495289/page.htm","dir":"新能源技术和海洋新型装备研究","sourceUrl":"https://mse.ouc.edu.cn/28552/list.htm","sourceLabel":"院系名录"},
    {"name":"谢建新","title":"教授","unit":"高精尖学院","school":"北京科技大学","url":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/2025-08-27/363.html","dir":"金属控制凝固与控制成形","sourceUrl":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/","sourceLabel":"导师介绍"},
    {"name":"秦宗益","title":"研究员 · 博士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2018/0521/c14707a195993/page.htm","dir":"功能材料及传感纤维","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"范爱玲","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1409.htm","dir":"金属基复合功能材料、合金电催化材料及异型器件表面改性研究","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"fanailing@bjut.edu.cn"},
    {"name":"程慧明","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/3349.htm","dir":"机器人关节测试技术与装备","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"chenghuiming295@bjut.edu.cn"},
    {"name":"国宏伟","title":"教授","unit":"沙钢钢铁学院","school":"苏州大学","url":"https://ssis.suda.edu.cn/01/88/c34992a655752/page.htm","dir":"智能冶金、绿色冶金智能系统与装备、冶金固废资源高效清洁利用","sourceUrl":"https://ssis.suda.edu.cn/jswyjy/list.htm","sourceLabel":"院系名录","email":"guohongwei@suda.edu.cn"},
    {"name":"杜晓东","title":"教授","unit":"材料科学与工程学院","school":"合肥工业大学","url":"https://mse.hfut.edu.cn/info/1016/1038.htm","dir":"高性能铝合金材料开发与强韧化","sourceUrl":"https://mse.hfut.edu.cn/szdw/jsml.htm","sourceLabel":"院系名录"},
    {"name":"王永祯","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1101/2051.htm","dir":"基于材料基因组学的功能材料智能设计","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"wangyongzhen@tyut.edu.cn","project":{"topic":"质子交换膜燃料电池双位点催化剂可控设计及衰减机理研究","start":2024,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"陈拥军","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1205/8853.htm","dir":"高性能陶瓷材料、电解水制氢、锂离子电池材料","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录"},
    {"name":"甄海生","title":"研究生导师","unit":"机电工程学院","school":"海南大学","url":"https://smee.hainanu.edu.cn/info/1111/3898.htm","dir":"清洁能源高效利用与能量转换","sourceUrl":"https://smee.hainanu.edu.cn/yjspy/yjsds/js.htm","sourceLabel":"研究生导师名录"},
    {"name":"黄泽寰","title":"研究员 · 博士生导师","unit":"材料科学与工程学院","school":"北京大学","url":"https://www.mse.pku.edu.cn/info/1205/2393.htm","dir":"超分子生物材料、软组织医学工程、骨科治疗学、柔性生物电子学和高性能动态聚合物","sourceUrl":"https://www.mse.pku.edu.cn/jzyg/zzjs.htm","sourceLabel":"院系名录","email":"zehuan@pku.edu.cn"},
    {"name":"邓勇辉","title":"院系师资","unit":"化学系","school":"复旦大学","url":"https://chemistry.fudan.edu.cn/63/e6/c45148a680934/page.htm","dir":"气敏传感功能导向的介孔金属氧化物半导体纳米材料：剪裁设计、化学合成及性能研究","sourceUrl":"https://chemistry.fudan.edu.cn/_s169/45118/list.psp","sourceLabel":"院系名录"},
    {"name":"李超禹","title":"教授","unit":"材料科学与工程学院","school":"同济大学","url":"https://smse.tongji.edu.cn/info/1824/7418.htm","dir":"谱学电化学、能源电化学、表面增强拉曼光谱、单分子光谱","sourceUrl":"https://smse.tongji.edu.cn/sy_xb/szdw/jsjj/rcjh.htm","sourceLabel":"院系名录"},
    {"name":"胡志明","title":"助理教授 · 博士生导师","unit":"先进制造学院","school":"南京大学","url":"https://same.nju.edu.cn/info/1014/1064.htm","dir":"柔性智能材料","sourceUrl":"https://same.nju.edu.cn/szdw/wzmd.htm","sourceLabel":"院系名录","email":"zhiminghu@nju.edu.cn"},
    {"name":"蒋金洋","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2026/0709/c2590a576305/page.htm","dir":"严酷环境结构混凝土耐久性","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"符向前","title":"教授","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1025/13533.htm","dir":"流体机械故障诊断、水力机械过渡过程及其控制","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"施奇武","title":"教授","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/6482.htm","dir":"面向毫米波通信的功能材料设计、制备及物性研究","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"shiqiwu@scu.edu.cn"},
    {"name":"万艳芬","title":"教授","unit":"材料与能源学院","school":"云南大学","url":"https://sme.ynu.edu.cn/info/1004/1160.htm","dir":"新能源纳米材料：聚焦光热能源材料","sourceUrl":"http://sme.ynu.edu.cn/szdw/zgzc.htm","sourceLabel":"院系名录"},
    {"name":"罗洪刚","title":"教授 · 博士生导师","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=75","dir":"强关联电子系统与高温超导","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"郑金龙","title":"副教授","unit":"高精尖学院","school":"北京科技大学","url":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/2024-04-25/352.html","dir":"运用表面与界面工程技术开发高性能的电催化剂","sourceUrl":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/","sourceLabel":"导师介绍","email":"zhengjinlong@ustb.edu.cn"},
    {"name":"董从林","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202109/t20210913_851369.shtml","dir":"船舶摩擦学、减振降噪、船舶机械设备可靠性分析与智能运维","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"赵东琦","title":"院系师资","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358611.shtml","dir":"燃料电池系统健康感知与控制、电解制氢系统健康感知与控制","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录","email":"dongqi_zhao@whut.edu.cn","project":{"topic":"基于全状态感知的电氢能源系统多源异质能流协同管控研究","start":2026,"end":2028,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"王雪芬","title":"研究员 · 博士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2018/0521/c14707a196001/page.htm","dir":"纤维材料功能化","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"初红艳","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2940.htm","dir":"高端数控机床精度保持与服役性能衰退分析","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）"],"email":"chuhongyan@bjut.edu.cn"},
    {"name":"盛敏奇","title":"教授","unit":"沙钢钢铁学院","school":"苏州大学","url":"https://ssis.suda.edu.cn/01/91/c34992a655761/page.htm","dir":"金属基功能材料、金属腐蚀电化学与电极过程动力学","sourceUrl":"https://ssis.suda.edu.cn/jswyjy/list.htm","sourceLabel":"院系名录","email":"shengminqi@suda.edu.cn"},
    {"name":"江树勇","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1101/3764.htm","dir":"金属塑性成形理论、工艺与设备","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"jiangshuyong@tyut.edu.cn"},
    {"name":"孙道峰","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2018/0904/c13594a187927/page.htm","dir":"晶态多孔材料结构设计与组装","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"张宝珍","title":"研究生导师","unit":"机电工程学院","school":"海南大学","url":"https://smee.hainanu.edu.cn/info/1111/3896.htm","dir":"电力系统稳定性","sourceUrl":"https://smee.hainanu.edu.cn/yjspy/yjsds/js.htm","sourceLabel":"研究生导师名录"},
    {"name":"金国新","title":"院系师资","unit":"化学系","school":"复旦大学","url":"https://chemistry.fudan.edu.cn/63/ea/c45148a680938/page.htm","dir":"金属有机化学、有机金属大环和笼状结构化合物、碳硼烷化学","sourceUrl":"https://chemistry.fudan.edu.cn/_s169/45118/list.psp","sourceLabel":"院系名录"},
    {"name":"韩海祥","title":"副教授","unit":"材料科学与工程学院","school":"同济大学","url":"https://smse.tongji.edu.cn/info/1824/7432.htm","dir":"无机功能分子的结构设计和X-射线衍射及吸收等结构表征技术和方法","sourceUrl":"https://smse.tongji.edu.cn/sy_xb/szdw/jsjj/rcjh.htm","sourceLabel":"院系名录"},
    {"name":"李细锋","title":"研究员","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20112","dir":"轻质高强板材精密成形技术研究","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录","email":"lixifeng@sjtu.edu.cn"},
    {"name":"张云升","title":"教授","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2024/0830/c2590a521946/page.htm","dir":"固废资源化利用","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"司鹏超","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1591/28211.htm","dir":"新型纳米复合材料的合成","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"pcsi@sdu.edu.cn"},
    {"name":"侯佑民","title":"教授","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1025/14561.htm","dir":"热科学理论、多相流技术、可再生能源、智慧能源、储能技术","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"康逢文","title":"院系师资","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/6438.htm","dir":"研究与“光”有关的新材料、新技术与新应用","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录"},
    {"name":"王家强","title":"院系师资","unit":"材料与能源学院","school":"云南大学","url":"https://sme.ynu.edu.cn/info/1004/1158.htm","dir":"催化（光催化）、精细化学品合成","sourceUrl":"http://sme.ynu.edu.cn/szdw/zgzc.htm","sourceLabel":"院系名录","email":"jqwang@ynu.edu.cn"},
    {"name":"单敏捷","title":"院系师资","unit":"理学院","school":"中央民族大学","url":"https://lxy.muc.edu.cn/info/1037/2643.htm","dir":"调和分析及其在非线性偏微分方程中的应用","sourceUrl":"https://lxy.muc.edu.cn/szdw.htm","sourceLabel":"院系名录","email":"smj@muc.edu.cn"},
    {"name":"张达威","title":"教授","unit":"高精尖学院","school":"北京科技大学","url":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/2025-06-20/359.html","dir":"智能防腐涂层","sourceUrl":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/","sourceLabel":"导师介绍","email":"dzhang@ustb.edu.cn"},
    {"name":"邓翔天","title":"副教授","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358786.shtml","dir":"新能源机组与场站优化控制","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录"},
    {"name":"成艳华","title":"研究员 · 博士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2019/0227/c14707a209539/page.htm","dir":"空间环境纤维极限制造：自主研制微重力、高真空纺丝装备","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录","recent":"月壤纤维的原位资源利用","papers":[{"title":"Lunar Regolith Fibers for In-Situ Resource Utilization","journal":"Journal of Physics: Conference Series","year":2026,"doi":"10.1088/1742-6596/3350/1/012052"}]},
    {"name":"黄发荣","title":"教授","unit":"材料科学与工程学院","school":"华东理工大学","url":"https://clxy.ecust.edu.cn/2011/1222/c4845a53881/page.htm","dir":"特种树脂及复合材料","sourceUrl":"https://clxy.ecust.edu.cn/4640/list.htm","sourceLabel":"院系名录"},
    {"name":"夏志新","title":"教授","unit":"沙钢钢铁学院","school":"苏州大学","url":"https://ssis.suda.edu.cn/10/36/c34992a659510/page.htm","dir":"异种金属材料增材制造","sourceUrl":"https://ssis.suda.edu.cn/jswyjy/list.htm","sourceLabel":"院系名录"},
    {"name":"王小巧","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4960.htm","dir":"制造过程监测与控制","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"李天保","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1101/3096.htm","dir":"光电半导体器件及制备工艺研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"litianbao@tyut.edu.cn"},
    {"name":"胡松青","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2018/1204/c13592a187741/page.htm","dir":"新型缓蚀剂分子的设计及缓蚀机理研究","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录","project":{"topic":"改性壳聚糖负载碳点类耐温抗H2S/CO2靶向缓蚀剂研发与作用机制研究","start":2025,"end":2028,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"唐荣年","title":"研究生导师","unit":"机电工程学院","school":"海南大学","url":"https://smee.hainanu.edu.cn/info/1111/3895.htm","dir":"人工智能、物联网技术、光谱检测技术、检测技术与自动化装置","sourceUrl":"https://smee.hainanu.edu.cn/yjspy/yjsds/js.htm","sourceLabel":"研究生导师名录","email":"RN.Tang@hainanu.edu.cn","project":{"topic":"多源多时相高光谱信息融合的橡胶树养分诊断与机理研究","start":2021,"end":2024,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"王育江","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2024/0830/c2590a521906/page.htm","dir":"严酷环境下（高原、高温、极端干燥等）工程材料服役性能表征与计算模拟","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"龙新平","title":"教授","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1025/13543.htm","dir":"喷射技术、空化与多相流、流体机械内流理论","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"邹海洋","title":"特聘研究员 · 博导","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/6432.htm","dir":"半导体与集成电路","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"zhy@scu.edu.cn"},
    {"name":"王毓德","title":"院系师资","unit":"材料与能源学院","school":"云南大学","url":"https://sme.ynu.edu.cn/info/1004/1157.htm","dir":"胶体量子点红外探测器","sourceUrl":"http://sme.ynu.edu.cn/szdw/zgzc.htm","sourceLabel":"院系名录"},
    {"name":"崔二亮","title":"副教授","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/438154.htm","dir":"粒子物理与原子核物理","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录","project":{"topic":"重味重子的理论研究","start":2021,"end":2023,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"魏少文","title":"院系师资","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=156","dir":"广义相对论","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"赵明岗","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"中国海洋大学","url":"https://mse.ouc.edu.cn/2020/1120/c32459a495267/page.htm","dir":"半导体材料与器件、纳米复合材料","sourceUrl":"https://mse.ouc.edu.cn/28552/list.htm","sourceLabel":"院系名录"},
    {"name":"张洪涛","title":"副教授","unit":"高精尖学院","school":"北京科技大学","url":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/2025-08-28/365.html","dir":"“人工智能+金属材料”领域的材料智能化设计与数字化加工研究","sourceUrl":"https://bjmge.ustb.edu.cn/rencaipeiyang/shizixinxi/","sourceLabel":"导师介绍","email":"zht@ustb.edu.cn"},
    {"name":"黄中杰","title":"研究员 · 博士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2021/0910/c14707a285565/page.htm","dir":"表界面分子科学与微纳技术研究","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"丁华锋","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/1980.htm","dir":"机器人机构分析与综合","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"]},
    {"name":"郎美东","title":"教授","unit":"材料科学与工程学院","school":"华东理工大学","url":"https://clxy.ecust.edu.cn/2012/0326/c4938a39632/page.htm","dir":"材料官能团化和生物活性化修饰","sourceUrl":"https://clxy.ecust.edu.cn/4640/list.htm","sourceLabel":"院系名录","email":"mdlang@ecust.edu.cn"},
    {"name":"章顺虎","title":"教授","unit":"沙钢钢铁学院","school":"苏州大学","url":"https://ssis.suda.edu.cn/01/93/c34992a655763/page.htm","dir":"先进航空材料与智能增材制造","sourceUrl":"https://ssis.suda.edu.cn/jswyjy/list.htm","sourceLabel":"院系名录","email":"shzhang@suda.edu.cn"},
    {"name":"董方方","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3371.htm","dir":"智能机器人、数控技术与装备、现代控制理论","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"fangfangdong@hfut.edu.cn","project":{"topic":"大型薄壁件机器人随动支撑加工多源约束动力学解析建模与协同控制","start":2023,"end":2026,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"王孝广","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1101/5155.htm","dir":"高活性析氢电极材料、纳米多孔金属材料、低（非）铂电催化材料、材料表面功能化改性","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"wangxiaoguang@tyut.edu.cn"},
    {"name":"贺贝贝","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1205/8453.htm","dir":"固体氧化物燃料电池、固体氧化物电解池等新型能源器件和系统开发","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"hebb@hainanu.edu.cn"},
    {"name":"史留勇","title":"研究生导师","unit":"机电工程学院","school":"海南大学","url":"https://smee.hainanu.edu.cn/info/1111/3894.htm","dir":"微流控芯片、计算流体力学及粉末冶金材料","sourceUrl":"https://smee.hainanu.edu.cn/yjspy/yjsds/js.htm","sourceLabel":"研究生导师名录","email":"shiliuyong@hainanu.edu.cn"},
    {"name":"康飞宇","title":"教授 · 博士生导师","unit":"材料学院","school":"清华大学","url":"https://www.mse.tsinghua.edu.cn/info/1024/1640.htm","dir":"新型碳材料的制备、表征和应用研究","sourceUrl":"https://www.mse.tsinghua.edu.cn/szqk/jsdw1.htm","sourceLabel":"院系名录","email":"fykang@tsinghua.edu.cn"},
    {"name":"费成斌","title":"副教授","unit":"材料科学与工程学院","school":"同济大学","url":"https://smse.tongji.edu.cn/info/1824/7450.htm","dir":"钙钛矿模组","sourceUrl":"https://smse.tongji.edu.cn/sy_xb/szdw/jsjj/rcjh.htm","sourceLabel":"院系名录"},
    {"name":"吴松竹","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2025/0908/c2516a538549/page.htm","dir":"汽车及电气零部件的功能性表面处理","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"王宇佳","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068564.html","dir":"铁电材料中的极性拓扑结构及物性","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"yjwang@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。","project":{"topic":"铁电薄膜中极性斯格明子动力学的相场模拟与原位透射电子显微学研究","start":2025,"end":2028,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"巫世晶","title":"院系师资","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1017/13521.htm","dir":"智能工程机器人","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"张传芳","title":"特聘研究员 · 博导","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/6334.htm","dir":"高质量 MXene 的精准合成","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录"},
    {"name":"肖雪春","title":"院系师资","unit":"材料与能源学院","school":"云南大学","url":"https://sme.ynu.edu.cn/info/1004/1344.htm","dir":"纳米功能材料与多孔材料制备、结构及催化性能","sourceUrl":"http://sme.ynu.edu.cn/szdw/zgzc.htm","sourceLabel":"院系名录","email":"xchxiao@ynu.edu.cn"},
    {"name":"徐洪亚","title":"教授 · 博士生导师","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=351","dir":"非线性动力学、量子混沌","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"李显强","title":"副教授","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358802.shtml","dir":"雷电防护与接地技术","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录","email":"lxq@whut.edu.cn"},
    {"name":"朱丽萍","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2022/0307/c14707a294109/page.htm","dir":"绿色可降解高分子材料的合成改性及其在能源环境领域的应用研究","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录","recent":"改性纳米二氧化钛与聚乙烯醇复合纳米纤维隔膜","papers":[{"title":"Sustainable APTES‐Modified Nano‐TiO2/PVA Composite Nanofibrous Separators for Thermally Stable Lithium‐Ion Battery","journal":"Advanced Functional Materials","year":2025,"doi":"10.1002/adfm.202504826"}]},
    {"name":"郭红霞","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1418.htm","dir":"高分子二维膜材料结构设计与调控","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"]},
    {"name":"董明杰","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2492.htm","dir":"康复机器人、助力外骨骼","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）"],"email":"dongmj@bjut.edu.cn","recent":"个体化腰椎建模与脊柱侧弯动态评估","papers":[{"title":"Personalized Lumbar Vertebrae Modeling for Dynamic Assessment of Idiopathic Scoliosis","journal":"IEEE Journal of Biomedical and Health Informatics","year":2026,"doi":"10.1109/jbhi.2025.3634506"}]},
    {"name":"屈天鹏","title":"教授","unit":"沙钢钢铁学院","school":"苏州大学","url":"https://ssis.suda.edu.cn/01/8f/c34992a655759/page.htm","dir":"连铸工艺原理与铸坯质量控制","sourceUrl":"https://ssis.suda.edu.cn/jswyjy/list.htm","sourceLabel":"院系名录","email":"qutianpeng@suda.edu.cn"},
    {"name":"毕海林","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3470.htm","dir":"真空技术及应用、等离子体与材料相互作用、传热与传质","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"bi.hailin@hfut.edu.cn"},
    {"name":"马庆芬","title":"研究生导师","unit":"机电工程学院","school":"海南大学","url":"https://smee.hainanu.edu.cn/info/1111/3893.htm","dir":"海洋温差能利用装备与节能海水淡化装备","sourceUrl":"https://smee.hainanu.edu.cn/yjspy/yjsds/js.htm","sourceLabel":"研究生导师名录","email":"mqf0920@hainanu.edu.cn"},
    {"name":"韩天翼","title":"助理研究员","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1096/3312.htm","dir":"液体超滑、水合润滑、分子间力和表面力","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"戴小迪","title":"副教授","unit":"材料科学与工程学院","school":"同济大学","url":"https://smse.tongji.edu.cn/info/1823/7581.htm","dir":"低碳水泥基材料、极端环境智能建造与碳矿化","sourceUrl":"https://smse.tongji.edu.cn/sy_xb/szdw/jsjj/rcjh.htm","sourceLabel":"院系名录"},
    {"name":"刘鹏展","title":"助理教授 · 博士生导师","unit":"先进制造学院","school":"南京大学","url":"https://same.nju.edu.cn/info/1014/1061.htm","dir":"超声操控与声流控、声学/压电多物理场耦合器件及其在先进制造中的应用","sourceUrl":"https://same.nju.edu.cn/szdw/wzmd.htm","sourceLabel":"院系名录","email":"pengzhanliu@nju.edu.cn"},
    {"name":"王绍钢","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068563.html","dir":"材料科学三维表征技术的开发及应用","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"wangshaogang@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"王儒涛","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1591/25607.htm","dir":"全固态锂离子电池基础研究与技术开发","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","recent":"赝电容行为、钠储存合金负极与硫化物固态电池","papers":[{"title":"Uncovering the Effect of Crystallinity on the Pseudocapacitive Behavior of Li+ Storage on Disordered Rock-Salt Vanadium Oxide","journal":"ACS Nano","year":2025,"doi":"10.1021/acsnano.5c10683"},{"title":"Wood's Alloy Film Anode with Fast and Durable Na+ Storage","journal":"Advanced Functional Materials","year":2025,"doi":"10.1002/adfm.202517951"},{"title":"Melt-Infusion-Induced Electrolyte Surface Coating Stabilized Sulfide-Based All-Solid-State Lithium Metal Batteries","journal":"ACS Nano","year":2025,"doi":"10.1021/acsnano.4c15706"}]},
    {"name":"王晓笋","title":"教授","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1017/13522.htm","dir":"高端装备智能运维系统","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录","recent":"宽带减振、切缝加工与面齿轮传动","papers":[{"title":"Chiral self-compression-torsion coupling-induced low-frequency broadband vibration suppression","journal":"International Journal of Engineering Science","year":2026,"doi":"10.1016/j.ijengsci.2026.104558"},{"title":"Investigation of kerf characteristics, machining performance, and material removal mechanisms in titanium alloy cutting using steel slag abrasive jet","journal":"The International Journal of Advanced Manufacturing Technology","year":2026,"doi":"10.1007/s00170-026-18058-w"},{"title":"Targeted enhancement in modified non-orthogonal offset face gear drives","journal":"International Journal of Mechanical Sciences","year":2026,"doi":"10.1016/j.ijmecsci.2026.111684"}]},
    {"name":"袁青梅","title":"教授 · 硕士生导师","unit":"材料与能源学院","school":"云南大学","url":"https://sme.ynu.edu.cn/info/1004/1336.htm","dir":"两亲性多肽的合成和自组装","sourceUrl":"http://sme.ynu.edu.cn/szdw/zgzc.htm","sourceLabel":"院系名录","email":"qmyuan@ynu.edu.cn"},
    {"name":"姜建刚","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/7564fa3f2acc49669ad31e735a002002.htm","dir":"光电材料、低维材料清洁能源转化","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录"},
    {"name":"薛德胜","title":"教授 · 博士生导师","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=87","dir":"高频软磁材料、磁电耦合效应和自旋动力学测试方法","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"田进涛","title":"副教授 · 硕士生导师","unit":"材料科学与工程学院","school":"中国海洋大学","url":"https://mse.ouc.edu.cn/2014/0916/c32459a495273/page.htm","dir":"光功能分子设计与合成","sourceUrl":"https://mse.ouc.edu.cn/28552/list.htm","sourceLabel":"院系名录"},
    {"name":"范世东","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202302/t20230217_896941.shtml","dir":"设备可靠性及运维保障、疏浚技术与装备、船机修造工艺及作业支持智能化","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"董明利","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2029.htm","dir":"光电与视觉测量","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"]},
    {"name":"甄圣超","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4673.htm","dir":"协作机器人研发与应用","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"zhenshengchao@hfut.edu.cn","project":{"topic":"多机械臂协作系统动力学层级解析建模与协调柔顺控制理论及实验研究","start":2022,"end":2025,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"乔珺威","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1101/5705.htm","dir":"特种金属材料设计、力学性能和功能性能等相关研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","project":{"topic":"面心立方结构高熵合金在低温高速动态拉伸加载下的变形机理","start":2023,"end":2026,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"孙建波","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2018/1221/c13590a187677/page.htm","dir":"油气田高温高压H2S/CO2腐蚀","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"李纪红","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1205/13413.htm","dir":"能源转换与催化材料、表面处理","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"jihong_18@hainanu.edu.cn"},
    {"name":"樊军庆","title":"研究生导师","unit":"机电工程学院","school":"海南大学","url":"https://smee.hainanu.edu.cn/info/1111/3892.htm","dir":"农产品加工智能装备","sourceUrl":"https://smee.hainanu.edu.cn/yjspy/yjsds/js.htm","sourceLabel":"研究生导师名录"},
    {"name":"黄祎萌","title":"副教授","unit":"材料科学与工程学院","school":"同济大学","url":"https://smse.tongji.edu.cn/info/1824/7470.htm","dir":"锂离子电池","sourceUrl":"https://smse.tongji.edu.cn/sy_xb/szdw/jsjj/rcjh.htm","sourceLabel":"院系名录"},
    {"name":"王春阳","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068546.html","dir":"透射电子显微学","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"wangchunyang@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"陈君泽","title":"特聘研究员","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/5977.htm","dir":"纳米异质结构的液相制备与性能研究","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"jzchen@scu.edu.cn"},
    {"name":"范诗琪","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202407/t20240719_1009150.shtml","dir":"海事人因工程、脑机接口、智能航运、交通大模型","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"唐爱红","title":"教授","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358687.shtml","dir":"综合能源互联网、智能电网运行与稳定控制","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录"},
    {"name":"左伟伟","title":"研究员 · 博士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2018/0521/c14707a196018/page.htm","dir":"功能性聚烯烃催化剂设计与开发","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"韩铁龙","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1373.htm","dir":"金属基复合材料的结构设计和性能优化","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"tlhan@bjut.edu.cn","recent":"自组装层状结构的强度与导电性调控","papers":[{"title":"Simultaneous enhancement of strength and conductivity via self-assembled lamellar architecture","journal":"Nature Communications","year":2024,"doi":"10.1038/s41467-024-46029-w"}],"project":{"topic":"高强韧高电导纳米层状钨铜复合材料的制备及强韧化机制","start":2022,"end":2024,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"范晋伟","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2020.htm","dir":"数控技术、精密加工、伺服控制","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","机械（0855）"]},
    {"name":"王慧华","title":"教授","unit":"沙钢钢铁学院","school":"苏州大学","url":"https://ssis.suda.edu.cn/01/8a/c34992a655754/page.htm","dir":"新能源储能器件开发","sourceUrl":"https://ssis.suda.edu.cn/jswyjy/list.htm","sourceLabel":"院系名录","email":"hhwang@suda.edu.cn"},
    {"name":"刘节华","title":"教授","unit":"材料科学与工程学院","school":"合肥工业大学","url":"https://mse.hfut.edu.cn/info/1016/1035.htm","dir":"新型半导体材料与器件、新型能源材料与器件","sourceUrl":"https://mse.hfut.edu.cn/szdw/jsml.htm","sourceLabel":"院系名录","email":"liujh@hfut.edu.cn"},
    {"name":"马亚凯","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4499.htm","dir":"生物质热解气选择性冷凝技术","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"胡利方","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1101/7135.htm","dir":"先进材料的连接","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"hulifang@tyut.edu.cn","project":{"topic":"玻璃表面电致调控润湿机制及其与金属的连接界面行为研究","start":2024,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"张晓云","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2018/1203/c13593a187755/page.htm","dir":"功能高分子材料与油田化学","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"陈振斌","title":"研究生导师","unit":"机电工程学院","school":"海南大学","url":"https://smee.hainanu.edu.cn/info/1111/3887.htm","dir":"低碳和智能汽车","sourceUrl":"https://smee.hainanu.edu.cn/yjspy/yjsds/js.htm","sourceLabel":"研究生导师名录","email":"zhenbin1208@hainanu.edu.cn"},
    {"name":"胡楚雄","title":"长聘教授","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1100/3355.htm","dir":"高端装备与机器人","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"乔行都","title":"助理教授 · 博士生导师","unit":"先进制造学院","school":"南京大学","url":"https://same.nju.edu.cn/info/1014/1056.htm","dir":"微纳与集成光子学","sourceUrl":"https://same.nju.edu.cn/szdw/wzmd.htm","sourceLabel":"院系名录","email":"xingdu@nju.edu.cn"},
    {"name":"王凤娟","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2025/0322/c2590a522561/page.htm","dir":"混凝土多目标性能预测与耐久性提升","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"王政彬","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068549.html","dir":"冲刷腐蚀机理、预测及防护技术研究","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"zbwang12s@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"尹龙卫","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1591/25596.htm","dir":"功能材料可控制备及其在光伏与储能领域的应用","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"yinlw@sdu.edu.cn"},
    {"name":"谢学军","title":"院系师资","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1033/13553.htm","dir":"金属腐蚀与防护","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"李高仁","title":"教授","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/5800.htm","dir":"新型能源材料的设计、制备及应用研究","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录"},
    {"name":"张文华","title":"院系师资","unit":"材料与能源学院","school":"云南大学","url":"https://sme.ynu.edu.cn/info/1004/1292.htm","dir":"钙钛矿光电材料与器件研究","sourceUrl":"http://sme.ynu.edu.cn/szdw/zgzc.htm","sourceLabel":"院系名录","email":"wenhuazhang@ynu.edu.cn"},
    {"name":"柳牧龙","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/fc65ddc3f26540c4850d0f6cdd6ce3ae.htm","dir":"非线性光学、微纳光子学、孤子动力学等相关研究","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录"},
    {"name":"曹江伟","title":"教授","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=74","dir":"自旋电子学和磁记录材料的研究","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"郭智威","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202109/t20210913_851370.shtml","dir":"船舶动力系统摩擦学及表/界面技术","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"唐金锐","title":"副教授","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358740.shtml","dir":"配电网故障消弧、故障定位、继电保护与自动装置的研究","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录","email":"tangjinrui@whut.edu.cn"},
    {"name":"杨曙光","title":"院系师资","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2018/0521/c14707a196010/page.htm","dir":"自适应纤维材料","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"林乃明","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1101/15615.htm","dir":"金属材料使役行为与表面工程","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"鲁效庆","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2018/1204/c13592a187736/page.htm","dir":"多孔材料设计及气体吸附与分离","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"林仕伟","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1205/8363.htm","dir":"光电催化材料：量子设计、可控制备及结构调控","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"linsw@hainanu.edu.cn"},
    {"name":"胡可辉","title":"助理研究员","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1105/3305.htm","dir":"陶瓷增材制造","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"周鸣飞","title":"院系师资","unit":"化学系","school":"复旦大学","url":"https://chemistry.fudan.edu.cn/65/25/c45148a681253/page.htm","dir":"化学反应动力学","sourceUrl":"https://chemistry.fudan.edu.cn/_s169/45118/list.psp","sourceLabel":"院系名录"},
    {"name":"王保明","title":"副教授 · 博士生导师","unit":"先进制造学院","school":"南京大学","url":"https://same.nju.edu.cn/info/1014/1054.htm","dir":"微纳材料与微纳系统","sourceUrl":"https://same.nju.edu.cn/szdw/wzmd.htm","sourceLabel":"院系名录","email":"baoming@nju.edu.cn"},
    {"name":"孙文文","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2019/1224/c2590a303688/page.htm","dir":"先进高强钢的组织演化及强韧化机制、高熵合金的合金设计与耐磨性能","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"张建新","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1591/25598.htm","dir":"先进能源材料与器件","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"jianxin@sdu.edu.cn"},
    {"name":"肖志怀","title":"教授","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1025/13544.htm","dir":"发电系统建模仿真与优化控制","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"赵德超","title":"副教授 · 硕士生导师","unit":"材料科学与工程学院","school":"中国海洋大学","url":"https://mse.ouc.edu.cn/2025/0113/c32459a495281/page.htm","dir":"极端环境用结构功能一体化涂层","sourceUrl":"https://mse.ouc.edu.cn/28552/list.htm","sourceLabel":"院系名录"},
    {"name":"何雄君","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202109/t20210913_851647.shtml","dir":"桥梁耐久性、安全评估与快速施工","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍","recent":"聚丙烯纤维增强混凝土的拉伸断裂","papers":[{"title":"A study on the tensile fracture behavior of polypropylene fiber reinforced concrete based on a microscale model","journal":"Construction and Building Materials","year":2024,"doi":"10.1016/j.conbuildmat.2024.135291"}]},
    {"name":"徐洪耀","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2018/0521/c14707a196007/page.htm","dir":"新型光学传感探针材料的制备及其在疾病诊疗与环境中应用","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"侯育冬","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1428.htm","dir":"新型电子信息材料与器件","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"ydhou@bjut.edu.cn"},
    {"name":"刘昌胜","title":"院系师资","unit":"材料科学与工程学院","school":"华东理工大学","url":"https://clxy.ecust.edu.cn/2012/0328/c4918a39699/page.htm","dir":"生物材料的研究","sourceUrl":"https://clxy.ecust.edu.cn/4640/list.htm","sourceLabel":"院系名录","email":"liucs@ecust.edu.cn"},
    {"name":"罗来马","title":"教授","unit":"材料科学与工程学院","school":"合肥工业大学","url":"https://mse.hfut.edu.cn/info/1016/1045.htm","dir":"核聚变材料、粉末冶金与高导热铜基材料研究","sourceUrl":"https://mse.hfut.edu.cn/szdw/jsml.htm","sourceLabel":"院系名录"},
    {"name":"赵昌方","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/5003.htm","dir":"纤维增强聚合物基复合材料的跨多尺度力学行为研究","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","project":{"topic":"压-剪相变可编程拉胀超材料的三维构筑及力学性能研究","start":2025,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"王美玲","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1101/15775.htm","dir":"水凝胶限域材料电控提锂研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"燕友果","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2018/1204/c13593a187756/page.htm","dir":"分子模拟在石油工程中的应用","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录","project":{"topic":"基于分子模拟的CO2分离用二维材料支撑离子液体膜优化设计","start":2021,"end":2024,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"涂进春","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1205/8383.htm","dir":"光/电/热催化材料的界面设计与合成制备","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"tujinchun@hainanu.edu.cn"},
    {"name":"黄利平","title":"副教授","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1098/1597.htm","dir":"产品数据管理、数据挖掘与计算机辅助设计","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"芦泽宇","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2021/0314/c2590a364183/page.htm","dir":"海洋防护涂层材料","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"周玉凤","title":"特聘研究员 · 硕导","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/5792.htm","dir":"无机低维半导体材料制备","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"yfzhou@scu.edu.cn"},
    {"name":"赵景畅","title":"教授 · 硕士生导师","unit":"材料与能源学院","school":"云南大学","url":"https://sme.ynu.edu.cn/info/1004/1346.htm","dir":"无机非金属材料的合成与表征、功能陶瓷","sourceUrl":"http://sme.ynu.edu.cn/szdw/zgzc.htm","sourceLabel":"院系名录","email":"jchzhao@ynu.edu.cn"},
    {"name":"汪自庆","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/174374.htm","dir":"理论生物物理学","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录","email":"zqwang@nwsuaf.edu.cn"},
    {"name":"刘飞亚","title":"副教授 · 硕士生导师","unit":"材料科学与工程学院","school":"中国海洋大学","url":"https://mse.ouc.edu.cn/2022/1211/c32459a495283/page.htm","dir":"高性能镁合金开发与强韧化","sourceUrl":"https://mse.ouc.edu.cn/28552/list.htm","sourceLabel":"院系名录"},
    {"name":"胡欣珏","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202408/t20240829_1208835.shtml","dir":"船舶通信与信息系统、船舶远程驾控通信仿真、船舶网络化控制技术研究","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"陈亚红","title":"院系师资","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202609/t20260920_1418566.shtml","dir":"双馈电机与变流器建模及控制","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录","email":"yahongchen@whut.edu.cn","project":{"topic":"抽水工况双馈可变速抽蓄机组多时间尺度建模与鲁棒控制研究","start":2024,"end":2025,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"陈义旺","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2018/0929/c14707a200905/page.htm","dir":"聚合物太阳能电池溶液加工和可打印性","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"郭铁能","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/3080.htm","dir":"采运装备高寒矿区力学性能分析","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"gtn@bjut.edu.cn","recent":"机床结构刚度薄弱部位识别","papers":[{"title":"Identification method for the weak parts of structural stiffness of machine tool with nonuniform measuring point distribution","journal":"Journal of Mechanical Science and Technology","year":2025,"doi":"10.1007/s12206-024-1246-y"}]},
    {"name":"闫炳基","title":"教授","unit":"沙钢钢铁学院","school":"苏州大学","url":"https://ssis.suda.edu.cn/01/a5/c34992a655781/page.htm","dir":"智能化炼铁","sourceUrl":"https://ssis.suda.edu.cn/jswyjy/list.htm","sourceLabel":"院系名录","email":"bjyan@suda.edu.cn"},
    {"name":"罗派峰","title":"教授","unit":"材料科学与工程学院","school":"合肥工业大学","url":"https://mse.hfut.edu.cn/info/1016/1046.htm","dir":"太阳能电池、新型光电薄膜材料、无机功能材料研究","sourceUrl":"https://mse.hfut.edu.cn/szdw/jsml.htm","sourceLabel":"院系名录","email":"lpfeng@hfut.edu.cn"},
    {"name":"张元瑞","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/5013.htm","dir":"结构冲击动力学","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"yrzhang@hfut.edu.cn"},
    {"name":"王永胜","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1101/15645.htm","dir":"航空发动机部件涂层防护技术","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"wangyongsheng@tyut.edu.cn"},
    {"name":"戴昉纳","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2018/1202/c13594a187768/page.htm","dir":"能源气体、电子特气吸附分离","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"王同洲","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1205/13423.htm","dir":"新能源的高效储存与电催化转化","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"wangtz@hainanu.edu.cn"},
    {"name":"向菲菲","title":"副教授 · 博士生导师","unit":"先进制造学院","school":"南京大学","url":"https://same.nju.edu.cn/info/1014/1053.htm","dir":"表界面原子级制造","sourceUrl":"https://same.nju.edu.cn/szdw/wzmd.htm","sourceLabel":"院系名录","email":"feifei.xiang@nju.edu.cn"},
    {"name":"张嘉文","title":"教授","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2021/1227/c2590a395870/page.htm","dir":"压电、渗透和摩擦发电材料","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录","email":"jwzhang@seu.edu.cn"},
    {"name":"王振华","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068555.html","dir":"功能材料的制备及物理、化学特性研究","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"zhwang@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"亓永新","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1593/25632.htm","dir":"材料微观结构表征","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"qyx66@sdu.edu.cn"},
    {"name":"吴朝玲","title":"教授","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/5419.htm","dir":"氢能与储能技术","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"wuchaoling@scu.edu.cn"},
    {"name":"吴素芝","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/174394.htm","dir":"粒子物理学的研究","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录"},
    {"name":"傅杰财","title":"教授","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=224","dir":"电化学储能材料与器件、软磁材料高频电感与电源应用","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"贺小燕","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202109/t20210913_851364.shtml","dir":"船舶新能源与节能减排技术、船舶防污减阻技术、腐蚀机理与防腐技术","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"吉亚丽","title":"教授 · 硕士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2018/0521/c14707a195985/page.htm","dir":"生物医用高分子材料","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"瞿志学","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1401.htm","dir":"先进陶瓷材料的制备与性能研究","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"quzhixue@bjut.edu.cn"},
    {"name":"胡绍岩","title":"教授","unit":"沙钢钢铁学院","school":"苏州大学","url":"https://ssis.suda.edu.cn/01/9e/c34992a655774/page.htm","dir":"先进钢铁材料低碳短流程制备","sourceUrl":"https://ssis.suda.edu.cn/jswyjy/list.htm","sourceLabel":"院系名录","email":"syhu616@suda.edu.cn"},
    {"name":"秦永强","title":"教授","unit":"材料科学与工程学院","school":"合肥工业大学","url":"https://mse.hfut.edu.cn/info/1016/7104.htm","dir":"高性能金属材料和功能纳米材料相关研究","sourceUrl":"https://mse.hfut.edu.cn/szdw/jsml.htm","sourceLabel":"院系名录"},
    {"name":"夏定国","title":"教授","unit":"材料科学与工程学院","school":"北京大学","url":"https://www.mse.pku.edu.cn/info/1221/1248.htm","dir":"低铂及非铂催化剂","sourceUrl":"https://www.mse.pku.edu.cn/jzyg/zzjs.htm","sourceLabel":"院系名录","email":"dgxia@pku.edu.cn"},
    {"name":"安大勇","title":"院系师资","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20052","dir":"金属增材制造高强韧性及疲劳失效等关键服役性能微观机理研究","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录"},
    {"name":"胡张莉","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2021/0513/c2590a371197/page.htm","dir":"水泥基复合材料强韧性能优化","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"毕见强","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1586/25501.htm","dir":"新型无机非金属材料及其复合材料","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录"},
    {"name":"赵文胜","title":"教授","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1025/16380.htm","dir":"流体机械流动理论与关键技术","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"吴艳萍","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/348214.htm","dir":"生物物理研究","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录"},
    {"name":"关剑月","title":"教授","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=10079","dir":"统计物理与复杂系统方向的研究","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录","project":{"topic":"高阶耦合与环境反馈对干旱荒漠地区植物多样性的影响效应研究","start":2026,"end":2029,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"黄云辉","title":"教授","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358795.shtml","dir":"电力电子化电力系统、构网型储能与新能源并网","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录","project":{"topic":"计及电-热能量耦合的构网型储能多机系统稳定机理及控制研究","start":2026,"end":2029,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"孙俊芬","title":"研究员 · 博士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2018/0521/c14707a195998/page.htm","dir":"生物医用材料","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"柯小行","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1392.htm","dir":"超高分辨透射电子显微学","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"kexiaoxing@bjut.edu.cn"},
    {"name":"沈建华","title":"教授","unit":"材料科学与工程学院","school":"华东理工大学","url":"https://clxy.ecust.edu.cn/2018/0515/c4954a75992/page.htm","dir":"多级结构纳米材料及其在新能源领域中的应用研究","sourceUrl":"https://clxy.ecust.edu.cn/4640/list.htm","sourceLabel":"院系名录","email":"jianhuashen@ecust.edu.cn"},
    {"name":"苏海林","title":"教授","unit":"材料科学与工程学院","school":"合肥工业大学","url":"https://mse.hfut.edu.cn/info/1016/1058.htm","dir":"磁性材料与器件","sourceUrl":"https://mse.hfut.edu.cn/szdw/jsml.htm","sourceLabel":"院系名录","email":"hailinsu@hfut.edu.cn"},
    {"name":"谢方涛","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4240.htm","dir":"结构-流体声场耦合非线性动力学","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"侯赵平","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1101/10795.htm","dir":"功能-结构一体化多孔陶瓷设计及制备","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"houzhaoping@tyut.edu.cn"},
    {"name":"李炳燃","title":"助理研究员","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1099/2727.htm","dir":"智能数控系统技术","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"许审镇","title":"特聘研究员","unit":"材料科学与工程学院","school":"北京大学","url":"https://www.mse.pku.edu.cn/info/1221/1273.htm","dir":"电化学系统中质子与电子耦合表面反应的理论模拟","sourceUrl":"https://www.mse.pku.edu.cn/jzyg/zzjs.htm","sourceLabel":"院系名录","email":"xushenzhen@pku.edu.cn"},
    {"name":"孔继烈","title":"院系师资","unit":"化学系","school":"复旦大学","url":"https://chemistry.fudan.edu.cn/65/32/c45148a681266/page.htm","dir":"微纳生化分析、微分析仪器、疾病分子诊断新方法新技术","sourceUrl":"https://chemistry.fudan.edu.cn/_s169/45118/list.psp","sourceLabel":"院系名录"},
    {"name":"杨思勰","title":"助理教授 · 博士生导师","unit":"先进制造学院","school":"南京大学","url":"https://same.nju.edu.cn/info/1014/1050.htm","dir":"高比能量锂电池、锂空气电池与固态电池","sourceUrl":"https://same.nju.edu.cn/szdw/wzmd.htm","sourceLabel":"院系名录","email":"yangsixie@nju.edu.cn"},
    {"name":"王泓民","title":"教授 · 博导","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2024/0909/c2590a502394/page.htm","dir":"高力学性能电极材料","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录","email":"hongminwang@seu.edu.cn"},
    {"name":"王爱民","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202603/t20260326_8177946.html","dir":"非晶合金及其复合材料","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"amwang@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"陈传忠","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1585/25482.htm","dir":"金属材料与热处理","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"czchen@sdu.edu.cn"},
    {"name":"曾玉彬","title":"教授","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1033/16675.htm","dir":"能源工业污水处理与资源化","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"罗江水","title":"长聘研究员 · 博导","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/4822.htm","dir":"质子交换膜燃料电池关键材料（电解质、电催化剂等）和全固态电池研究","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"Jiangshui.Luo@scu.edu.cn"},
    {"name":"周文权","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/6b01d81de8d848288d441cbd45fb0b3c.htm","dir":"动态光催化反应动力学计算模拟研究","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录"},
    {"name":"韩卫华","title":"教授","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=282","dir":"载流子的输运行为研究","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"胡志辉","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202108/t20210823_849701.shtml","dir":"港口物流装备智能运维及安全防控关键技术","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"李维波","title":"教授","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358647.shtml","dir":"船综合电力系统与新型电力系统","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录","email":"liweibo@whut.edu.cn","project":{"topic":"微网条件下氢电混合储能与氢能综合利用技术","start":2020,"end":2023,"fund":"国家重点研发计划","checkedAt":"2026-12-23"}},
    {"name":"汪济奎","title":"教授","unit":"材料科学与工程学院","school":"华东理工大学","url":"https://clxy.ecust.edu.cn/2013/0305/c4860a54188/page.htm","dir":"高分子材料改性与加工","sourceUrl":"https://clxy.ecust.edu.cn/4640/list.htm","sourceLabel":"院系名录"},
    {"name":"郑昌军","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4186.htm","dir":"汽车、家电、船舶和飞机等复杂机械装备的振动噪声分析与控制技术研究","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","project":{"topic":"大规模声振耦合系统特征频率的灵敏度分析与优化设计方法研究","start":2023,"end":2026,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"郭俊杰","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/2316/16465.htm","dir":"新型二维材料的结构调控、原子结构解析及其在能源环境领域的应用","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"guojunjie@tyut.edu.cn"},
    {"name":"孙海翔","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2022/0905/c13593a383286/page.htm","dir":"先进高分子膜分离材料的制备及应用","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"邓春晖","title":"教授","unit":"化学系","school":"复旦大学","url":"https://chemistry.fudan.edu.cn/65/2a/c45148a681258/page.htm","dir":"纳米生命分离分析","sourceUrl":"https://chemistry.fudan.edu.cn/_s169/45118/list.psp","sourceLabel":"院系名录"},
    {"name":"常志东","title":"助理研究员","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/44981","dir":"金属薄板柔性渐进成形方向的研究","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录"},
    {"name":"姚云焱","title":"助理教授 · 博士生导师","unit":"先进制造学院","school":"南京大学","url":"https://same.nju.edu.cn/info/1014/1049.htm","dir":"超导自旋电子学和磁子量子调控","sourceUrl":"https://same.nju.edu.cn/szdw/wzmd.htm","sourceLabel":"院系名录","email":"yyyao@nju.edu.cn"},
    {"name":"王新广","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202603/t20260326_8178030.html","dir":"航空发动机等高端动力装备用新型高温合金材料的设计、制造及工程化应用研究","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"xgwang11b@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"陈国文","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1712/28202.htm","dir":"功能高分子材料","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"cgw@sdu.edu.cn"},
    {"name":"王泽高","title":"教授","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/3841.htm","dir":"新型二维半导体晶圆制备与高性能传感器件研究","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"zegao@scu.edu.cn"},
    {"name":"滑时佳","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/672ae7d4004a45c28022ad78c42dd6e2.htm","dir":"非线性动力学、统计物理与复杂生物系统","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录"},
    {"name":"贾成龙","title":"教授","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=288","dir":"凝聚态理论","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录","recent":"铱酸锶薄膜中的挠曲磁电效应","papers":[{"title":"Flexomagnetoelectric Effect in Sr2IrO4 Thin Films","journal":"Physical Review Letters","year":2024,"doi":"10.1103/physrevlett.133.156505"}]},
    {"name":"林德焱","title":"教授","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358640.shtml","dir":"无线电能传输","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录"},
    {"name":"叶长怀","title":"研究员","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2019/0311/c14707a210189/page.htm","dir":"导电/吸波杂化纤维与复合材料及其电磁屏蔽、吸波隐身等应用","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"刘丹敏","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1448.htm","dir":"材料微观结构表征","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"]},
    {"name":"何广平","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2028.htm","dir":"先进机器人技术","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"]},
    {"name":"陈泽霖","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1053/7763.htm","dir":"金属基微纳材料的可控制备、表界面调控、电催化小分子燃料氧化以及燃料电池器件设计","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"zelinchen@hainanu.edu.cn"},
    {"name":"李津津","title":"院系师资","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1095/2367.htm","dir":"机械表面润滑理论、纳米添加剂和超滑技术的研究","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"赵长欣","title":"副教授 · 博士生导师","unit":"材料科学与工程学院","school":"北京大学","url":"https://www.mse.pku.edu.cn/info/1223/7924.htm","dir":"二次电池、非共价化学、电分析化学、电催化、人工智能","sourceUrl":"https://www.mse.pku.edu.cn/jzyg/zzjs.htm","sourceLabel":"院系名录","email":"zhaocx@pku.edu.cn"},
    {"name":"王雪思","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2023/0718/c2590a455527/page.htm","dir":"电化学表界面的相关研究","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"安鸿昌","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/66df677bb1704dcaab505626e36d6ef5.htm","dir":"表面等离激元光子学与电磁散射的研究","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录","email":"anhch@nwsuaf.edu.cn"},
    {"name":"蒋长军","title":"教授","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=10005","dir":"高频磁性材料","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"胡钊政","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202109/t20210913_851776.shtml","dir":"计算机视觉、智能车路系统与视觉和激光定位","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"张建辉","title":"院系师资","unit":"机械工程学院","school":"河北工业大学","url":"https://mes.hebut.edu.cn/szdw/jsml/jxx/42f13a7dc5c0484b8b8b7d37466957d8.htm","dir":"产品创新设计、AI驱动创新设计、数字孪生、智能感知与人机协同","sourceUrl":"https://mes.hebut.edu.cn/szdw/jsml/index.htm","sourceLabel":"院系名录","email":"zhjh@hebut.edu.cn","recent":"产品突破性创新过程建模","papers":[{"title":"A process model for achieving product radical innovation driven by creative tension","journal":"Journal of Engineering Design","year":2026,"doi":"10.1080/09544828.2025.2610793"}]},
    {"name":"刘卫强","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1412.htm","dir":"稀土永磁材料、纳米磁性材料、稀土永磁二次资源回收","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"liuwq@bjut.edu.cn"},
    {"name":"纪姝婷","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2509.htm","dir":"机器人关节新型齿轮传动方式及啮合理论研究","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"jishuting@bjut.edu.cn"},
    {"name":"王贵友","title":"教授","unit":"材料科学与工程学院","school":"华东理工大学","url":"https://clxy.ecust.edu.cn/2013/0411/c4826a53786/page.htm","dir":"聚氨酯材料、阻燃高分子材料、高分子合成和胶黏剂","sourceUrl":"https://clxy.ecust.edu.cn/4640/list.htm","sourceLabel":"院系名录","email":"guiyouwang@ecust.edu.cn"},
    {"name":"黄晓勇","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3465.htm","dir":"工业机器人/电子制造数控装备轨迹规划与高速抑振技术","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"xyhuang@hfut.edu.cn"},
    {"name":"程伟丽","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/2236.htm","dir":"先进镁基材料变形机制研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"凌翠翠","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2018/1202/c13594a187764/page.htm","dir":"红外敏感材料及芯片","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"韩兴琪","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1215/13493.htm","dir":"基于第一性原理计算的高效二氧化碳还原催化剂的设计","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"hanxq@hainanu.edu.cn"},
    {"name":"吕瑞涛","title":"教授 · 博士生导师","unit":"材料学院","school":"清华大学","url":"https://www.mse.tsinghua.edu.cn/info/1024/1621.htm","dir":"低维材料缺陷调控及功能创制研究","sourceUrl":"https://www.mse.tsinghua.edu.cn/szqk/jsdw1.htm","sourceLabel":"院系名录","email":"lvruitao@tsinghua.edu.cn"},
    {"name":"赵晓续","title":"研究员 · 博士生导师","unit":"材料科学与工程学院","school":"北京大学","url":"https://www.mse.pku.edu.cn/info/1223/1761.htm","dir":"球差扫描透射电镜技术和低维材料生长","sourceUrl":"https://www.mse.pku.edu.cn/jzyg/zzjs.htm","sourceLabel":"院系名录","email":"xiaoxuzhao@pku.edu.cn","recent":"超洁净单层非晶碳材料","papers":[{"title":"Ultraclean monolayer amorphous carbon yields a high-precision proton beam","journal":"Nature Nanotechnology","year":2025,"doi":"10.1038/s41565-025-01968-3"}]},
    {"name":"陈昭男","title":"院系师资","unit":"先进制造学院","school":"南京大学","url":"https://same.nju.edu.cn/info/1015/3131.htm","dir":"智能声传感器设计、数学-物理一致的生成式模型","sourceUrl":"https://same.nju.edu.cn/szdw/wzmd.htm","sourceLabel":"院系名录","email":"chenzhaonan@nju.edu.cn"},
    {"name":"尹利长","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068544.html","dir":"绿色能源材料的第一性原理研究","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"lcyin@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"陈燕鸣","title":"副教授","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1018/172271.htm","dir":"表面工程、失效分析、传感涂层及器件","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"张静全","title":"教授","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/1040.htm","dir":"硫族薄膜太阳电池材料与器件","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","recent":"层状钙钛矿单晶材料与 X 射线探测","papers":[{"title":"Hydrochloric Acid-Assisted Layered Perovskite CsMnCl3·2H2O Single Crystals for Sensitive and Stable X-ray Detection with Anisotropic Response","journal":"ACS Applied Materials &amp; Interfaces","year":2025,"doi":"10.1021/acsami.5c02253"}]},
    {"name":"雷东升","title":"教授","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=326","dir":"冷冻电镜三维重构技术及其应用","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录","recent":"CB2 受体的正向变构调节机制","papers":[{"title":"Structural basis for positive allosteric regulation of CB2 receptor","journal":"Nature Communications","year":2026,"doi":"10.1038/s41467-026-72923-6"}]},
    {"name":"孟培培","title":"副教授","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358754.shtml","dir":"能量传输与存储技术","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录"},
    {"name":"孙恒达","title":"研究员 · 博士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2020/1223/c14707a272077/page.htm","dir":"柔性电子、人机界面与具身感知","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"陈甦欣","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4078.htm","dir":"具身智能机器人的工业场景应用开发","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"刘和元","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2022/1202/c13594a391134/page.htm","dir":"新型光/电功能半导体材料设计研发与“构-性”关系","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"张兰英","title":"院系师资","unit":"材料科学与工程学院","school":"北京大学","url":"https://www.mse.pku.edu.cn/info/1223/1275.htm","dir":"显示与建筑节能用高分子复合材料","sourceUrl":"https://www.mse.pku.edu.cn/jzyg/zzjs.htm","sourceLabel":"院系名录","email":"zhanglanying@pku.edu.cn"},
    {"name":"范同祥","title":"教授","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20137","dir":"功能金属基复合材料、智能超材料与超结构、生物启迪与仿生材料研究","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录","email":"txfan@sjtu.edu.cn"},
    {"name":"於孝牛","title":"研究员 · 博士生导师","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2024/0830/c2590a521943/page.htm","dir":"无机功能材料、光电磁材料、固碳与胶凝材料","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"文晓刚","title":"教授","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/1038.htm","dir":"纳米材料与技术","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录"},
    {"name":"樊彬彬","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/174488.htm","dir":"凝聚态物理学的研究","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录","email":"fanbin@nwsuaf.edu.cn"},
    {"name":"蒋仲廉","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202109/t20210913_851770.shtml","dir":"水路交通安全与环境保护、数字生态交通基础设施","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"唐晓梅","title":"讲师","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202611/t20261105_1426742.shtml","dir":"电力电子与电力传动、控制理论及新能源开发","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录"},
    {"name":"张静宇","title":"院系师资","unit":"机械工程学院","school":"河北工业大学","url":"https://mes.hebut.edu.cn/szdw/jsml/jxx/b81db8ea59544d9dad923ca243acc872.htm","dir":"非线性振动理论","sourceUrl":"https://mes.hebut.edu.cn/szdw/jsml/index.htm","sourceLabel":"院系名录","email":"zhangjingyu_bf@hebut.edu.cn"},
    {"name":"刘雪梅","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1456.htm","dir":"硬质合金的力学行为研究","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"liuxuemei@bjut.edu.cn"},
    {"name":"李剑锋","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/3042.htm","dir":"机器人机构学与康复医疗机器人技术研究","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","机械（0855）"],"email":"lijianfeng@bjut.edu.cn","recent":"速度规划与等速肌力训练","papers":[{"title":"Isokinetic Muscle Strength Training Based on Optimal Speed Planning","journal":"IEEE Transactions on Cognitive and Developmental Systems","year":2026,"doi":"10.1109/tcds.2025.3581925"}],"project":{"topic":"足踝畸形矫治并联外固定器的构型综合、精度设计及矫治路径规划方法与辅助矫治技术研究","start":2022,"end":2025,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"萧雨芬","title":"院系师资","unit":"材料科学与工程学院","school":"华东理工大学","url":"https://clxy.ecust.edu.cn/2026/0320/c16469a188677/page.htm","dir":"生物医用高分子、核酸递送与代谢性疾病治疗","sourceUrl":"https://clxy.ecust.edu.cn/4640/list.htm","sourceLabel":"院系名录","email":"yufenxiao@ecust.edu.cn","recent":"人工智能辅助脂质纳米颗粒高通量筛选","papers":[{"title":"AI meets high-throughput screening of LNPs","journal":"Nature Biomedical Engineering","year":2026,"doi":"10.1038/s41551-026-01737-0"}]},
    {"name":"范爱兰","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/5475.htm","dir":"钛合金表面改性","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"任耀宇","title":"副研究员 · 硕士生导师","unit":"材料学院","school":"清华大学","url":"https://www.mse.tsinghua.edu.cn/info/1024/2752.htm","dir":"固态(锂、钠)电池","sourceUrl":"https://www.mse.tsinghua.edu.cn/szqk/jsdw1.htm","sourceLabel":"院系名录","email":"renyaoyu@mail.tsinghua.edu.cn"},
    {"name":"李曙光","title":"长聘副教授","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1098/2726.htm","dir":"“类生命具身智能与机器人技术”","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"侯军利","title":"院系师资","unit":"化学系","school":"复旦大学","url":"https://chemistry.fudan.edu.cn/64/0c/c45148a680972/page.htm","dir":"物理有机化学","sourceUrl":"https://chemistry.fudan.edu.cn/_s169/45118/list.psp","sourceLabel":"院系名录"},
    {"name":"汤金辉","title":"教授 · 博导","unit":"材料科学与工程学院","school":"东南大学","url":"https://smse.seu.edu.cn/2022/0327/c2516a402780/page.htm","dir":"混凝土微结构精细构筑与强韧协同设计理论与关键技术","sourceUrl":"https://smse.seu.edu.cn/2580/list.htm","sourceLabel":"院系名录"},
    {"name":"卢玉章","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068542.html","dir":"航空发动机以及燃气轮机用单晶、定向高温合金叶片的制备工艺优化与工程应用","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"yzlu@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"郝春喜","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/03dcd59df13249f2865d727bce93d81b.htm","dir":"铁磁形状记忆合金的相变行为及其磁致伸缩效应的研究","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录","email":"haocx@nwsuaf.edu.cn"},
    {"name":"李颖弢","title":"教授","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=99","dir":"新型阻变存储技术及其集成应用","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"许湘莲","title":"副教授","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358827.shtml","dir":"智能电网相关理论与应用技术研究","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录"},
    {"name":"林家春","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2518.htm","dir":"智能机电系统设计与控制","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）"],"email":"linjc@bjut.edu.cn","recent":"齿轮磨损预测与退化熵","papers":[{"title":"Gear wear prediction based on the theorem of degradation entropy generation","journal":"Tribology International","year":2024,"doi":"10.1016/j.triboint.2023.109175"}]},
    {"name":"徐光青","title":"教授","unit":"材料科学与工程学院","school":"合肥工业大学","url":"https://mse.hfut.edu.cn/info/1016/1060.htm","dir":"材料表面防护、金属强韧化及微纳粉体的制备及表征","sourceUrl":"https://mse.hfut.edu.cn/szdw/jsml.htm","sourceLabel":"院系名录","email":"gqxu1979@hfut.edu.cn"},
    {"name":"郭瑞鹏","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/7385.htm","dir":"高性能钛合金","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"韩俊伟","title":"教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2023/0913/c13590a411610/page.htm","dir":"固态体系锂/钠离子电池硅碳、磷碳负极材料","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录","project":{"topic":"低外压固态电池中硅碳负极的应力传导和缓冲网络构建及机制研究","start":2026,"end":2029,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"李威威","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1215/9973.htm","dir":"热带海洋环境下的新型亚稳态高性能服役材料","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"weiwei.li@hainanu.edu.cn"},
    {"name":"李永健","title":"长聘副教授","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1092/2069.htm","dir":"流体密封与润滑、微流体与微流控技术、生医机械与生物流体","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"张艳锋","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"北京大学","url":"https://www.mse.pku.edu.cn/info/1223/1258.htm","dir":"晶圆级二维半导体材料及其异质结构的可控制备","sourceUrl":"https://www.mse.pku.edu.cn/jzyg/zzjs.htm","sourceLabel":"院系名录","email":"Yanfengzhang@pku.edu.cn"},
    {"name":"史亦农","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202603/t20260326_8177929.html","dir":"纳米金属材料的制备、微观结构表征、变形机制及力学行为、结构稳定性研究","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"yinongshi@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"杜富滢","title":"副教授","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1034/156491.htm","dir":"光催化制氢","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"武莉莉","title":"教授","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/1060.htm","dir":"化合物半导体薄膜太阳电池的基础研究及产业化技术","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"wulili@scu.edu.cn"},
    {"name":"刘青芳","title":"教授","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=89","dir":"磁学与磁性材料、穆斯堡尔效应","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"刘佳仑","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202109/t20210913_851755.shtml","dir":"船舶智能驾驶系统研发与测试","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"刘海滨","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2974.htm","dir":"增材制造（3D打印）中的摩擦搅拌增材制造","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）","机械（0855）"],"email":"liuhb@bjut.edu.cn"},
    {"name":"许婷婷","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"合肥工业大学","url":"https://mse.hfut.edu.cn/info/1016/7137.htm","dir":"功能有机材料","sourceUrl":"https://mse.hfut.edu.cn/szdw/jsml.htm","sourceLabel":"院系名录"},
    {"name":"陈栾霞","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3966.htm","dir":"功能性表面的设计、制造及性能研究","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"chenlx@hfut.edu.cn"},
    {"name":"韩富银","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/2329.htm","dir":"金属材料的成分、组织结构及性能","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"龙国文","title":"副教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2018/1204/c13590a187692/page.htm","dir":"焊接材料、焊接冶金与工艺","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"刘一蒲","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1215/9903.htm","dir":"能源领域电催化材料设计合成、理论计算","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"liuyp@hainanu.edu.cn"},
    {"name":"赵斌元","title":"副教授","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20136","dir":"新型碳质纳米材料、功能复合材料制备及应用","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录","email":"byzhao@sjtu.edu.cn"},
    {"name":"耿志明","title":"院系师资","unit":"先进制造学院","school":"南京大学","url":"https://same.nju.edu.cn/info/1016/1042.htm","dir":"半导体微纳结构热、电输运","sourceUrl":"https://same.nju.edu.cn/szdw/wzmd.htm","sourceLabel":"院系名录","email":"zmgeng@nju.edu.cn"},
    {"name":"叶恒强","title":"研究员","unit":"中国科学院金属研究所","school":"中国科学技术大学","url":"https://imr.cas.cn/sourcedb/zw/rck/yjy_imr/202512/t20251228_8068539.html","dir":"材料学的电子显微学研究","sourceUrl":"https://imr.cas.cn/rcjy/zgjgwry/","sourceLabel":"院系名录","email":"hqye@imr.ac.cn","note":"研究所师资。培养单位及当届报名渠道请以研究所招生简章为准。"},
    {"name":"张祖提","title":"副研究员 · 博士生导师","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1026/13479.htm","dir":"流体机械、高压水射流、水液压传动及控制、振动噪声","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"王一平","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/ac30efb61e6840a0b99dc5258e7437f8.htm","dir":"量子光学与量子信息处理","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录"},
    {"name":"刘占伟","title":"教授","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=129","dir":"粒子物理与核物理、有效场论、强子唯象模型","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"吕能超","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202109/t20210913_851729.shtml","dir":"辅助驾驶与自动驾驶、智慧公路融合感知、智能网联交通控制、道路交通安全","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"周克亮","title":"教授","unit":"新能源与电气工程学院","school":"武汉理工大学","url":"https://sneee.whut.edu.cn/dsdw/202511/t20251128_1358606.shtml","dir":"电力电子系统与装备","sourceUrl":"https://sneee.whut.edu.cn/dsdw/","sourceLabel":"院系名录"},
    {"name":"刘婧芳","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2008.htm","dir":"机构学及机器人学","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"jfliu@bjut.edu.cn","project":{"topic":"柔顺并联机构结构综合与设计的理论和方法研究","start":2020,"end":2023,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"张大朋","title":"教授","unit":"材料科学与工程学院","school":"华东理工大学","url":"https://clxy.ecust.edu.cn/2022/1115/c14234a150725/page.htm","dir":"生物医用高分子与 mRNA 递送载体材料","sourceUrl":"https://clxy.ecust.edu.cn/4640/list.htm","sourceLabel":"院系名录","email":"dapengzhang@ecust.edu.cn"},
    {"name":"余其俊","title":"教授 · 博士生导师","unit":"材料科学与工程学院","school":"合肥工业大学","url":"https://mse.hfut.edu.cn/info/1016/1047.htm","dir":"水泥和混凝土工学、混凝土耐久性、建筑材料的环境影响和废弃物的再利用与再资源化","sourceUrl":"https://mse.hfut.edu.cn/szdw/jsml.htm","sourceLabel":"院系名录"},
    {"name":"周立川","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4747.htm","dir":"机械仿生与设计","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"zhoulc@hfut.edu.cn","project":{"topic":"仿贝壳结构陶瓷的多层级梯度设计及冲击吸能强化机理研究","start":2025,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"杭瑞强","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/15795.htm","dir":"医用钛合金的表面改性研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"hangruiqiang@tyut.edu.cn"},
    {"name":"骆丽杰","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1215/9803.htm","dir":"高性能陶瓷材料设计","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","email":"luolijie013@hainanu.edu.cn","project":{"topic":"利用海南废弃椰子壳设计制备BCN多孔材料及其吸附重金属离子的研究","start":2024,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"刘辛军","title":"长聘教授","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1091/3535.htm","dir":"机构学与机器人","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"邹如强","title":"教授","unit":"材料科学与工程学院","school":"北京大学","url":"https://www.mse.pku.edu.cn/info/1223/1254.htm","dir":"功能多孔能源材料","sourceUrl":"https://www.mse.pku.edu.cn/jzyg/zzjs.htm","sourceLabel":"院系名录","email":"rzou@pku.edu.cn"},
    {"name":"吕宇鹏","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1585/25483.htm","dir":"金属材料的相变控制与热处理新工艺","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录"},
    {"name":"朱逸颖","title":"副教授 · 硕士生导师","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1018/17630.htm","dir":"高密度封装技术、微结构加工与视觉检测、多场多尺度模拟计算","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录","project":{"topic":"光电互连结构跨尺度建模与协同优化","start":2025,"end":2029,"fund":"国家重点研发计划","checkedAt":"2026-12-23"}},
    {"name":"朱达川","title":"教授","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/1072.htm","dir":"稀土发光材料、特种铜合金及钛合金","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"zhudachuan@scu.edu.cn"},
    {"name":"王文伟","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/174393.htm","dir":"材料物理学、应用物理学","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录"},
    {"name":"陆汉涛","title":"教授","unit":"物理科学与技术学院","school":"兰州大学","url":"https://physz.lzu.edu.cn/system/phyqt/content.jsp?id=62","dir":"凝聚态物理中低维强关联系统及其相关的非平衡动力学性质","sourceUrl":"https://physz.lzu.edu.cn/system/phyqt/teacher-list.jsp","sourceLabel":"院系名录"},
    {"name":"陈克新","title":"研究生导师","unit":"新金属材料全国重点实验室","school":"北京科技大学","url":"https://skl.ustb.edu.cn/rcdw/zjxqy/6302068b85c44ef1b05a814a41695b87.htm","dir":"特种结构陶瓷材料的微观结构调控及应用性能优化","sourceUrl":"https://skl.ustb.edu.cn/yjspy/dsjs/index.htm","sourceLabel":"院系名录"},
    {"name":"刘少博","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202109/t20210913_851698.shtml","dir":"行人交通、交通仿真、安全应急、交通规划与管理、交通系统数字化与智慧化应用","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍"},
    {"name":"张哲绎","title":"副教授 · 硕士生导师","unit":"机械工程学院","school":"河北工业大学","url":"https://mes.hebut.edu.cn/szdw/jsml/jxx/6bf4e84299534ec88433efd1b9f9aa1d.htm","dir":"先进复合材料结构设计与分析","sourceUrl":"https://mes.hebut.edu.cn/szdw/jsml/index.htm","sourceLabel":"院系名录","email":"zyzhang@hebut.edu.cn"},
    {"name":"马立民","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/2108.htm","dir":"电子封装互连材料与可靠性","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"malimin@bjut.edu.cn"},
    {"name":"刘靖博","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/3352.htm","dir":"电弧焊接/增材制造机理与形性调控","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"liujingbo@bjut.edu.cn","project":{"topic":"旁路耦合等离子弧增材过程气泡演化机理及多尺度孔隙结构成形调控","start":2026,"end":2028,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"张晓博","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4746.htm","dir":"机械可靠性工程、不确定性量化及智能优化设计","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"zhangxiaobo@hfut.edu.cn","project":{"topic":"高维复杂失效域下飞行器结构可靠性分析的双层自适应学习方法研究","start":2024,"end":2026,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"郝晓虎","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/7615.htm","dir":"铝合金、镁合金和高熵合金的 3D 打印","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"haoxiaohu@tyut.edu.cn"},
    {"name":"马闻达","title":"院系师资","unit":"材料科学与工程学院","school":"海南大学","url":"https://mse.hainanu.edu.cn/info/1215/8833.htm","dir":"钠电池（或锂电池）的电极材料","sourceUrl":"https://mse.hainanu.edu.cn/dw/dw1.htm","sourceLabel":"院系名录","project":{"topic":"二维CdS多功能器件及其力电光耦合机制研究","start":2026,"end":2029,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"李明洙","title":"院系师资","unit":"化学系","school":"复旦大学","url":"https://chemistry.fudan.edu.cn/64/11/c45149a680977/page.htm","dir":"合成自组装体系","sourceUrl":"https://chemistry.fudan.edu.cn/_s169/45118/list.psp","sourceLabel":"院系名录"},
    {"name":"李小勇","title":"副教授","unit":"动力与机械学院","school":"武汉大学","url":"https://pmc.whu.edu.cn/info/1018/16894.htm","dir":"机电一体化、机械摩擦学","sourceUrl":"https://pmc.whu.edu.cn/szdw.htm","sourceLabel":"院系名录"},
    {"name":"黄婉霞","title":"教授","unit":"材料科学与工程学院","school":"四川大学","url":"https://mse.scu.edu.cn/info/1017/1071.htm","dir":"纳米粉体、薄膜、复合材料与相变材料","sourceUrl":"https://mse.scu.edu.cn/szdw/js.htm","sourceLabel":"院系名录","email":"huangwanxia@scu.edu.cn"},
    {"name":"王元元","title":"院系师资","unit":"理学院","school":"西北农林科技大学","url":"https://lxy.nwsuaf.edu.cn/szdw/01ba8e54266f4ee7b5d2fa0b72beccc2.htm","dir":"光学工程相关的仿生复眼成像系统的研究","sourceUrl":"https://lxy.nwsuaf.edu.cn/szdw/wlxk/index.htm","sourceLabel":"院系名录","email":"wangyuanyuanlzu@nwsuaf.edu.cn"},
    {"name":"王荣明","title":"研究生导师","unit":"新金属材料全国重点实验室","school":"北京科技大学","url":"https://skl.ustb.edu.cn/rcdw/zjxqy/b0cae2443767492b8109ce543050b734.htm","dir":"低维与纳米材料的结构、形成机制与功能特性研究","sourceUrl":"https://skl.ustb.edu.cn/yjspy/dsjs/index.htm","sourceLabel":"院系名录"},
    {"name":"李诗杰","title":"研究生导师","unit":"交通与物流工程学院","school":"武汉理工大学","url":"https://stle.whut.edu.cn/xygk/szdw/jgml/202108/t20210823_849694.shtml","dir":"船舶自动驾驶决策控制、系统仿真优化的相关研究","sourceUrl":"https://stle.whut.edu.cn/yjsjx/dsdw/","sourceLabel":"导师队伍","recent":"自主航行船舶的运动规划与轨迹跟踪","papers":[{"title":"Minimum jerk motion planning for maritime autonomous surface ships based on Bézier curves","journal":"Journal of Marine Engineering &amp; Technology","year":2024,"doi":"10.1080/20464177.2024.2434331"},{"title":"Trajectory tracking for autonomous surface ships using Gaussian process regression and model predictive control with BVS strategy","journal":"Journal of Marine Engineering &amp; Technology","year":2024,"doi":"10.1080/20464177.2024.2423418"}]},
    {"name":"江晓泽","title":"副教授 · 硕士生导师","unit":"材料科学与工程学院","school":"东华大学","url":"https://cmse.dhu.edu.cn/2018/0521/c14707a195987/page.htm","dir":"功能高分子生物医用材料","sourceUrl":"https://cmse.dhu.edu.cn/jsml/list.htm","sourceLabel":"院系名录"},
    {"name":"刘水清","title":"院系师资","unit":"机械工程学院","school":"河北工业大学","url":"https://mes.hebut.edu.cn/szdw/jsml/jxx/016fec8277f642e5a6e2802452718eb0.htm","dir":"核电材料/结构可靠性与失效机理","sourceUrl":"https://mes.hebut.edu.cn/szdw/jsml/index.htm","sourceLabel":"院系名录","email":"shqliu@hebut.edu.cn"},
    {"name":"张久兴","title":"教授","unit":"材料科学与工程学院","school":"合肥工业大学","url":"https://mse.hfut.edu.cn/info/1016/1053.htm","dir":"六硼化物单晶生长及发射性能","sourceUrl":"https://mse.hfut.edu.cn/szdw/jsml.htm","sourceLabel":"院系名录","email":"zjiuxing@hfut.edu.cn"},
    {"name":"张俊生","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3579.htm","dir":"新金属材料的切削加工机理","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"何宏伟","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/3813.htm","dir":"高性能聚合物基复合材料成形理论与技术研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"温福山","title":"副教授","unit":"材料科学与工程学院","school":"中国石油大学（华东）","url":"https://mse.upc.edu.cn/2018/1203/c13593a187757/page.htm","dir":"新能源材料与光电催化","sourceUrl":"https://mse.upc.edu.cn/17618/list.htm","sourceLabel":"院系名录"},
    {"name":"陈庭贵","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4095.htm","dir":"微弱信号增强检测、动态信号测试与分析","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"黑鸿君","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/5415.htm","dir":"高技术功能薄膜的制备及应用研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"heihongjun@tyut.edu.cn"},
    {"name":"刘庆雷","title":"研究员","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20175","dir":"新型碳材料锂电池","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录","email":"liuqinglei@sjtu.edu.cn"},
    {"name":"肖飞云","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3575.htm","dir":"上肢、下肢与手部外骨骼机器人机构设计优化","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"吕志刚","title":"院系师资","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1103/2468.htm","dir":"材料加工、熔模铸造、陶瓷增材制造","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"王伟礼","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1586/25512.htm","dir":"新型氮/碳化物材料的智能设计及结构-功能一体化","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"wangweili@sdu.edu.cn"},
    {"name":"宋晓艳","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1425.htm","dir":"计算材料学、硬质合金、稀土功能材料、难熔金属基复合材料等基础研究与应用开发","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"xysong@bjut.edu.cn"},
    {"name":"刘志峰","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2949.htm","dir":"高端数控机床、智能制造与数控装备可靠性","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）","机械（0855）"],"email":"lzf@bjut.edu.cn","project":{"topic":"面向重型数控机床精度保持的栓接结构松动机理及优化策略研究","start":2019,"end":2023,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"赵流现","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3573.htm","dir":"智能材料与结构","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"马天宝","title":"长聘教授","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1094/2934.htm","dir":"摩擦机理与超滑","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"王延相","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1592/25613.htm","dir":"高分子材料在复合材料中的应用","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"wyx079@sdu.edu.cn"},
    {"name":"隋曼龄","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1403.htm","dir":"高性能材料的结构基础","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"mlsui@bjut.edu.cn"},
    {"name":"马仲海","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2525.htm","dir":"流体传动与控制","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）"]},
    {"name":"孟冠军","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3569.htm","dir":"数字化设计、制造","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"黄晓波","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/5395.htm","dir":"光固化3D打印弹性体材料的研发","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","recent":"黏附抗菌水凝胶的三维生物打印","papers":[{"title":"3D bioprinting of adhesive, anti-bacterial alginate/polyacrylamide-based customized boluses using digital light processing for radiotherapy applications","journal":"International Journal of Bioprinting","year":2024,"doi":"10.36922/ijb.1589"}]},
    {"name":"王秀梅","title":"研究员","unit":"材料学院","school":"清华大学","url":"https://www.mse.tsinghua.edu.cn/info/1024/1601.htm","dir":"生物材料基础研究及生物医用材料产品开发","sourceUrl":"https://www.mse.tsinghua.edu.cn/szqk/jsdw1.htm","sourceLabel":"院系名录","email":"wxm@mail.tsinghua.edu.cn","recent":"亲水聚合物泡沫与界面太阳能蒸发","papers":[{"title":"Hydrophilic Polymer Foam as a Monolithic Interfacial Solar Evaporator With Rapid Self‐Cleaning, High Evaporation Efficiency, and Salt Resistance","journal":"Advanced Functional Materials","year":2024,"doi":"10.1002/adfm.202410729"}]},
    {"name":"于美杰","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1592/25620.htm","dir":"高性能碳纤维的制备及碳纤维的表面改性","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"yumeijie@sdu.edu.cn"},
    {"name":"张伟彬","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1586/25510.htm","dir":"先进粉体与特种陶瓷——半导体、新能源应用","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"zhangweibin@sdu.edu.cn"},
    {"name":"孙大伟","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/2102.htm","dir":"自修复水泥基材料","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"sundawei@bjut.edu.cn"},
    {"name":"聂松林","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2528.htm","dir":"水液压传动技术","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）","机械（0855）"],"email":"niesonglin@bjut.edu.cn","project":{"topic":"基于荷电水雾-高压水射流的耦合激光稳定传导机理及关键技术研究","start":2025,"end":2028,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"岳小康","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4239.htm","dir":"电解放电复合加工技术","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"xkyue@hfut.edu.cn"},
    {"name":"兰爱东","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/2323.htm","dir":"非晶复合材料和高熵合金材料耐蚀性能","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"张希华","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1604/25668.htm","dir":"高性能结构陶瓷材料、生物材料","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"zhangxh@sdu.edu.cn"},
    {"name":"孙诗兵","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1459.htm","dir":"建筑围护结构节能材料及其工程应用技术","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"sunshibing@bjut.edu.cn"},
    {"name":"齐元胜","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2034.htm","dir":"数字化制造与智能制造","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"]},
    {"name":"李克伟","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/3088.htm","dir":"光热转换涂层功能化调控与应用研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"likewei@tyut.edu.cn"},
    {"name":"张子栋","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1590/28181.htm","dir":"电磁超材料","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"zhangzidong@sdu.edu.cn"},
    {"name":"阮嘉赓","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2662.htm","dir":"基于机器学习与大数据的多动力系统能量管理与优化","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）","机械（0855）"],"email":"ruanjiageng@bjut.edu.cn","recent":"多模式驱动系统能量管理与强化学习决策","papers":[{"title":"MADDPG-based energy management strategy for multi-mode distributed drive electric bus","journal":"Mechanism and Machine Theory","year":2025,"doi":"10.1016/j.mechmachtheory.2025.106284"},{"title":"The continuous training of machine learning-based energy management strategy for plug-in hybrid electric vehicle, part I: electric driving mode","journal":"Energy","year":2025,"doi":"10.1016/j.energy.2025.137467"},{"title":"The investigation of reinforcement learning-based end-to-end decision-making algorithms for autonomous driving on the road with consecutive sharp turns","journal":"Green Energy and Intelligent Transportation","year":2025,"doi":"10.1016/j.geits.2025.100288"}]},
    {"name":"董玉德","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3558.htm","dir":"计算机辅助机械产品设计、机电产品嵌入式开发、管理信息系统与物联网的设计与开发","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"yddong@hfut.edu.cn"},
    {"name":"周传健","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1592/25615.htm","dir":"有机硅弹性体设计与环硅氧烷合成","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"Zhouchuanjian@sdu.edu.cn","recent":"有机硅增强的光致发光聚乙烯醇水凝胶","papers":[{"title":"Silicone-Enhanced Polyvinyl Alcohol Hydrogels with Intrinsic Photoluminescence and High Mechanical Intensity","journal":"ACS Sustainable Chemistry &amp; Engineering","year":2024,"doi":"10.1021/acssuschemeng.4c00624"}]},
    {"name":"柴立平","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3562.htm","dir":"军品泵、石化泵","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"常丽丽","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1585/25491.htm","dir":"新型镁合金设计与开发","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录"},
    {"name":"石照耀","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2537.htm","dir":"精密测试技术与仪器","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）","机械（0855）"],"email":"shizhaoyao@bjut.edu.cn"},
    {"name":"常伟杰","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3561.htm","dir":"图形学与反求工程研究","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"Changwj1981@hfut.edu.cn"},
    {"name":"林万明","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/2315.htm","dir":"冶金新材料的制备与研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"宋爱生","title":"助理研究员","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1096/3578.htm","dir":"超滑机理和载流摩擦领域研究","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"谷国超","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1585/25493.htm","dir":"金属材料的相变控制与热处理新工艺","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"guochaogu@sdu.edu.cn"},
    {"name":"孙国芹","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2017.htm","dir":"机械结构强度","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"sguoq@bjut.edu.cn"},
    {"name":"董伯麟","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3560.htm","dir":"数控系统、机器人控制系统、机器视觉、实时通讯系统","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"刘付永","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/3923.htm","dir":"功能高分子复合材料","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"liufuyong@tyut.edu.cn"},
    {"name":"李爱民","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1586/25504.htm","dir":"生物医学材料、陶瓷基复合材料、纳米材料","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"liaimin@sdu.edu.cn"},
    {"name":"王金淑","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1436.htm","dir":"难熔金属阴极材料、能源及环境治理材料","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"wangjsh@bjut.edu.cn"},
    {"name":"王立勇","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2022.htm","dir":"机电系统测控与故障诊断技术","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"]},
    {"name":"董玉革","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3557.htm","dir":"机械可靠性理论与方法、机械产品可靠性、机械产品开发、机械设计及自动化","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"刘亮亮","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/4299.htm","dir":"无铅铁电、压电陶瓷材料","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"liuliangliang@tyut.edu.cn"},
    {"name":"韩远飞","title":"研究员","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20182","dir":"钛及钛基复合材料、金属基复合材料增材制造","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录","email":"hyuf1@sjtu.edu.cn"},
    {"name":"方应翠","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3556.htm","dir":"薄膜和纳米颗粒的真空制备、表征和性能研究","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"ycfang@hfut.edu.cn"},
    {"name":"林盼栋","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1585/26536.htm","dir":"材料在极端条件下的性能演化规律与力学理论计算","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"linpd@email.sdu.edu.cn"},
    {"name":"王如志","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1421.htm","dir":"新型半导体光电功能材料的设计、制备与器件应用","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"wrz@bjut.edu.cn"},
    {"name":"王跃宗","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2047.htm","dir":"微操作机器人学及应用技术","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"yaozongw@bjut.edu.cn","project":{"topic":"面向任意形姿小尺度柔性导线的理线微操作机理及技术研究","start":2020,"end":2023,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"葛茂根","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4600.htm","dir":"智能制造和服务系统","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"罗居杰","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/2216.htm","dir":"高分子膜材料","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"刘东明","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1585/25485.htm","dir":"纳米金属材料、金属基复合材料和粉末冶金","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录"},
    {"name":"王亚丽","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1426.htm","dir":"生态环境材料","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"wangyali1978@bjut.edu.cn"},
    {"name":"谢瑞山","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/1987.htm","dir":"焊接与增材制造领域的研究","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）"],"email":"xiers@bjut.edu.cn"},
    {"name":"贺良国","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3549.htm","dir":"基于压电智能材料的驱动器、传感器和换能器的设计、分析和优化及应用研究","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"helg@hfut.edu.cn"},
    {"name":"赵凌云","title":"硕士生导师","unit":"材料学院","school":"清华大学","url":"https://www.mse.tsinghua.edu.cn/info/1024/4029.htm","dir":"纳米材料、生物材料、肿瘤综合诊疗、药物递送","sourceUrl":"https://www.mse.tsinghua.edu.cn/szqk/jsdw1.htm","sourceLabel":"院系名录","email":"lyzhao@mail.tsinghua.edu.cn","recent":"双硫仑载药体系诱导的细胞死亡","papers":[{"title":"Apoptosis and Paraptosis Induced by Disulfiram-Loaded Ca2+/Cu2+ Dual-Ions Nano Trap for Breast Cancer Treatment","journal":"ACS Nano","year":2024,"doi":"10.1021/acsnano.3c10173"}]},
    {"name":"崔可航","title":"长聘副教授","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20169","dir":"复合材料微尺度结构的光学、热物理性能","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录","email":"cuikehang@sjtu.edu.cn"},
    {"name":"胥永刚","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/3088.htm","dir":"机电设备智能运维、巡检机器人、现代信号处理、人工智能","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"xyg@bjut.edu.cn"},
    {"name":"牛宝龙","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/4127.htm","dir":"生物医用材料","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"窦晓秋","title":"研究员","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20152","dir":"手性水凝胶生物材料的设计构筑、手性结构可控调节、手性结构的生物性能探索","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录","email":"douxiaoqiu@sjtu.edu.cn"},
    {"name":"许静静","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2472.htm","dir":"工业机器人智能控制、制造装备可靠性及精度保持性等技术研究","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）"],"email":"xujj0908@bjut.edu.cn"},
    {"name":"胡兆稳","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3544.htm","dir":"制冷及低温技术、摩擦学及表面工程技术","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"潘少鹏","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/3086.htm","dir":"金属熔体的原子结构","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"赵冰冰","title":"讲师","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20272","dir":"金属的微观结构","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录","email":"zhao.bb@sjtu.edu.cn"},
    {"name":"孙国勋","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1593/25638.htm","dir":"二维纳米材料的制备及其在陶瓷材料中的应用","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"sunguoxun@sdu.edu.cn"},
    {"name":"尉海军","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1393.htm","dir":"重点研究动力电池和储能电池等关键材料","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"]},
    {"name":"闫朝阳","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2738.htm","dir":"电弧增材制造、高效焊接方法、等离子弧焊接、焊接物理、熔滴过渡","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"yanzy@bjut.edu.cn","project":{"topic":"极性变换自适应分流交替电弧熔丝增材制造方法与机理研究","start":2023,"end":2025,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"潘跃德","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/7575.htm","dir":"无机硫化学及二次电池应用研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"panyuede@tyut.edu.cn"},
    {"name":"孙晓宁","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1712/28204.htm","dir":"先进陶瓷基复合材料的制备与性能研究","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录"},
    {"name":"文胜平","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1408.htm","dir":"先进铝合金材料研究与开发","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"wensp@bjut.edu.cn"},
    {"name":"闫志鸿","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2741.htm","dir":"机器视觉、工业产品智能检测与机器人视觉引导","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"yanzhihong@bjut.edu.cn"},
    {"name":"王佃刚","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1585/28169.htm","dir":"材料表面与界面：材料表面激光强化与改性以及微纳米薄膜的制备","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"wangdg@sdu.edu.cn"},
    {"name":"杨春靓","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/3281.htm","dir":"外场辅助焊接、超声辅助搅拌摩擦焊","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"chunliang.yang@bjut.edu.cn"},
    {"name":"申艳艳","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/5285.htm","dir":"离子注入材料表面改性","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"shenyanyan@tyut.edu.cn"},
    {"name":"徐田超","title":"助理研究员","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1099/3684.htm","dir":"等离子体装备设计与搭建和等离子体诊断方法研究","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"吴晓蓝","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/2104.htm","dir":"高性能结构材料","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"xiaolan.wu@bjut.edu.cn"},
    {"name":"石晓辉","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/4386.htm","dir":"钛及钛合金","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"shixiaohui@tyut.edu.cn"},
    {"name":"闫剑锋","title":"长聘副教授","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1104/2038.htm","dir":"超快激光、微纳制造","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"肖桂勇","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1585/25488.htm","dir":"材料表面改性、生物医用材料、金属材料热处理及固态相变","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"xiaoguiyong@sdu.edu.cn"},
    {"name":"杨晓东","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://msm.bjut.edu.cn/info/1140/3245.htm","dir":"轴向运动连续介质的非线性动力学特性及非线性系统的摄动方法、数值方法","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","机械（0855）"]},
    {"name":"曾亿山","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3339.htm","dir":"流体传动与控制","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"ysz33@hfut.edu.cn"},
    {"name":"史慧贤","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/5265.htm","dir":"碳点纳米材料的制备及其生物应用","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"shihuixian@tyut.edu.cn"},
    {"name":"杨东超","title":"副研究员","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1101/1624.htm","dir":"机器人设计与仿真、车间自动化技术和仿生机器人","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"袁晓敏","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1592/25630.htm","dir":"碳纤维及其功能复合材料研发","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"yuanxiaomin@sdu.edu.cn","recent":"碳纤维复合材料的功能界面构筑","papers":[{"title":"Effective Construction of Functional Interfaces for CF Composites Based on In Situ Growth Technology","journal":"Polymer Composites","year":2026,"doi":"10.1002/pc.71046"}]},
    {"name":"席晓丽","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1419.htm","dir":"资源循环再利用、熔盐电化学、材料化学计算、钨基材料制备与性能调控","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"xixiaoli@bjut.edu.cn"},
    {"name":"常龙飞","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/4003.htm","dir":"智能材料与结构、凝聚态物理、软机械、柔性机器人","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","project":{"topic":"吸声特性可调的IPMC周期性低频吸声结构换能机理及其优化设计与调控","start":2021,"end":2024,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"吕维洁","title":"研究员","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20139","dir":"钛基复合材料及稀有金属制备科学","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录","email":"luweijie@sjtu.edu.cn"},
    {"name":"翟继强","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1712/28209.htm","dir":"包装容器塑性成形工艺仿真与结构轻量化设计","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"zjq@sdu.edu.cn"},
    {"name":"夏志东","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1437.htm","dir":"材料加工技术","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0805J2 资源环境与循环经济"],"email":"xiazhd@bjut.edu.cn"},
    {"name":"尹方龙","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2553.htm","dir":"海/淡水液压传动","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）","机械（0855）"],"email":"yfl@bjut.edu.cn"},
    {"name":"于振华","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3303.htm","dir":"真空制造装备设计、智慧制造人机交互设计、数字化设计与制造","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"张国芳","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1585/28166.htm","dir":"塑性成形新技术/新工艺：激光诱导金属薄板塑性成形过程变形与强化机理","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"zhanggf@sdu.edu.cn"},
    {"name":"肖家文","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1380.htm","dir":"金属卤化物闪烁体的溶液法制备及X射线探测与成像","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"xiaojw@bjut.edu.cn","recent":"锰掺杂卤化物的余辉调制","papers":[{"title":"Sequential Phase‐Engineered Afterglow Modulation in Mn‐Doped Cs‐Cd‐Cl Perovskites for X‐ray Time‐Lapse Flexible Imaging","journal":"Angewandte Chemie International Edition","year":2025,"doi":"10.1002/anie.202523858"}],"project":{"topic":"新型近红外发光稀土闪烁晶体研制及应用研究","start":2023,"end":2026,"fund":"国家重点研发计划","checkedAt":"2026-12-23"}},
    {"name":"李新宇","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3531.htm","dir":"绿色设计、再资源化技术与装备","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"lixinyu@hfut.edu.cn"},
    {"name":"王雪姣","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/10815.htm","dir":"核材料开发","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"wangxuejiao@tyut.edu.cn","project":{"topic":"反应堆压力容器钢辐照损伤的磁性无损评估机理研究","start":2025,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"张景德","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1586/25500.htm","dir":"气体敏感陶瓷材料","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"zhangjingde@sdu.edu.cn"},
    {"name":"谢峻林","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1371.htm","dir":"环境协调型无机材料制备、热工过程数值模拟、燃料燃烧及污染物控制研究","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"xjl09532@bjut.edu.cn"},
    {"name":"张彩霞","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2578.htm","dir":"摩擦润滑及智能调控、高端机床装备与智能制造","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）","机械（0855）"],"email":"zhang-cx15@bjut.edu.cn","project":{"topic":"基于摩擦突变机理的聚合物涂层水基超滑多样化精准调控","start":2022,"end":2025,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"陈恩伟","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3529.htm","dir":"轴向移动材料振动","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"王忠阳","title":"副研究员","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20437","dir":"空天光热调控超材料研究","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录","email":"zy_wang@sjtu.edu.cn"},
    {"name":"赵圣尧","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1592/25625.htm","dir":"高性能碳纤维及其原丝","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"zhaoshengyao@sdu.edu.cn"},
    {"name":"严铮洸","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1441.htm","dir":"半导体光电材料和电子显微学研究","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"yanzg@bjut.edu.cn"},
    {"name":"肖献强","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3327.htm","dir":"嵌入式系统及控制、机器人及系统集成、人工智能","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"张建宇","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2581.htm","dir":"风电机组的结构动力学分析","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"zhjy_1999@bjut.edu.cn"},
    {"name":"张小正","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3300.htm","dir":"汽车、家电、船舶和无人机等复杂机械装备的振动噪声测试、分析与控制技术研究","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"吴艳霞","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/5225.htm","dir":"纳米复合非晶碳基薄膜相关结构设计及摩擦学性能研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"wuyanxia01@tyut.edu.cn"},
    {"name":"庄光山","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1592/25617.htm","dir":"聚合物基复合材料、碳基复合材料、金属材料表面改性","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"guangshanzh@sdu.edu.cn"},
    {"name":"张雷雨","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2751.htm","dir":"上肢/腕康复外骨骼机器人的构型综合与舒适度数值化评价","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）"],"email":"zhangleiyu@bjut.edu.cn","project":{"topic":"仿生张拉整体柔性腕外骨骼的设计理论与协同康复策略研究","start":2024,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"刘明周","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3486.htm","dir":"制造系统运行优化理论与关键技术研究","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"张自强","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2566.htm","dir":"机构学与机器人学","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）"]},
    {"name":"沈维蕾","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3366.htm","dir":"质量管理与可靠性、制造过程监测与控制","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"张立峰","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1447.htm","dir":"洁净钢和钢中非金属夹杂物及冶金过程模拟仿真研究","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"]},
    {"name":"赵德尊","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/3082.htm","dir":"高端装备智能运维","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）"],"email":"dzzhao0903@bjut.edu.cn"},
    {"name":"刘小君","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3485.htm","dir":"汽车摩擦、润滑及其延寿的关键技术","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"轩海成","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/2753.htm","dir":"金属材料的设计、成型及其力学、磁学等功能性质","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"xuanhaicheng@tyut.edu.cn"},
    {"name":"张建富","title":"长聘教授","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1097/3149.htm","dir":"智能制造产线集成与数字孪生","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"程冠桦","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1587/25542.htm","dir":"纳米材料的制备与结构调控","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"guanhua.cheng@sdu.edu.cn"},
    {"name":"张倩倩","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1383.htm","dir":"离子膜材料与离子调控技术","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"zhangqianqian@bjut.edu.cn"},
    {"name":"薛凤梅","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/3439.htm","dir":"金属材料塑性成形过程中的损伤与断裂及数值模拟研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"xuefengmei@tyut.edu.cn"},
    {"name":"张力飞","title":"助理研究员","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1096/3314.htm","dir":"微纳制造摩擦学","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"付邦龙","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1589/27516.htm","dir":"高端制造业关键零部件摩擦固相焊接加工制造","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录"},
    {"name":"张生俊","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1445.htm","dir":"电磁波及其界面效应、散射效应及其控制","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"]},
    {"name":"赵永胜","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/2968.htm","dir":"机床动力学、非线性系统辨识、系统仿真与控制","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）","低空技术与工程（0802J1）","机械（0855）"],"email":"yszhao@bjut.edu.cn"},
    {"name":"许吉敏","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3322.htm","dir":"航空航天战略装备新型基础件研发","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","project":{"topic":"弹支自适应超导磁液双浮轴承低温低粘极端工况摩擦学研究","start":2022,"end":2025,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"name":"高进强","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1589/25571.htm","dir":"自动化、智能化焊接：机器人自动化焊接、机器学习、焊接熔透控制、焊缝跟踪","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录"},
    {"name":"张晓娜","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1417.htm","dir":"高温合金显微结构分析","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"xnzhang@bjut.edu.cn"},
    {"name":"左世平","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://jxny.bjut.edu.cn/info/1160/3343.htm","dir":"机器人与机构学","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["机械工程（0802）"],"email":"zuoshiping@bjut.edu.cn"},
    {"name":"张聚臣","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3296.htm","dir":"特种与精密加工成形机理与装备研发","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"zhangjuchen@hfut.edu.cn"},
    {"name":"闫志峰","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/3092.htm","dir":"先进材料连接及其服役安全行为研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"yanzhifeng@tyut.edu.cn"},
    {"name":"管延锦","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1588/25546.htm","dir":"金属塑性成形数值模拟、结构分析与优化以及成形新技术/新工艺及其成形装备","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"guan_yanjin@sdu.edu.cn"},
    {"name":"郑木鹏","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1391.htm","dir":"压电陶瓷材料","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"],"email":"mpzheng@bjut.edu.cn"},
    {"name":"陆益民","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3483.htm","dir":"机器动态特性","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"杨慧君","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/5185.htm","dir":"高熵合金的摩擦磨损性能、高温抗氧化性能及耐腐蚀性能","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录"},
    {"name":"胡丽娜","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1587/25525.htm","dir":"功能材料设计与应用","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"hulina0614@sdu.edu.cn"},
    {"name":"郑子龙","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1381.htm","dir":"太阳电池材料与器件设计、跨尺度模型理论计算、电荷转移与输运机理","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程","0856 材料与化工"],"email":"zilong.zheng@bjut.edu.cn"},
    {"name":"赵慧婵","title":"长聘副教授","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1092/1821.htm","dir":"机器人技术","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"贾传宝","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1589/25580.htm","dir":"智能化、自动化的特种约束电弧焊接/增材制造基础理论与成套装备","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录"},
    {"name":"朱华炳","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3277.htm","dir":"机器人系统集成技术","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"zhuhuabing@hfut.edu.cn"},
    {"name":"杨哲伟","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/4116.htm","dir":"多孔碳、石墨化碳与硬碳","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"yangzhewei@tyut.edu.cn"},
    {"name":"周梦然","title":"副研究员","unit":"机械工程系","school":"清华大学","url":"https://me.tsinghua.edu.cn/info/1104/3766.htm","dir":"基于热塑性变形条件下轻合金材料的组织性能调控及其功能性改善与开发","sourceUrl":"https://me.tsinghua.edu.cn/szdw/zzjs.htm","sourceLabel":"院系名录"},
    {"name":"王乐耘","title":"研究员","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20202","dir":"同步辐射材料表征、镁合金强韧化与钛合金 3D 打印","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录","email":"leyunwang@sjtu.edu.cn"},
    {"name":"蒋妍彦","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1587/25537.htm","dir":"生物医药功能材料的智能设计、可控合成及生物效应研究","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"yanyan.jiang@sdu.edu.cn"},
    {"name":"朱满康","title":"博士生导师","unit":"材料科学与工程学院","school":"北京工业大学","url":"https://clxy.bjut.edu.cn/info/1089/1434.htm","dir":"新型无铅铁电材料的研究","sourceUrl":"https://clxy.bjut.edu.cn/szdw/bss.htm","sourceLabel":"博士生导师专业名录","programs":["0805 材料科学与工程"]},
    {"name":"任永强","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3368.htm","dir":"试验装备及其机电控制","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录","email":"ryqiang@hfut.edu.cn"},
    {"name":"王甫霖","title":"副教授","unit":"材料科学与工程学院","school":"上海交通大学","url":"https://smse.sjtu.edu.cn/people/detail_new/20040","dir":"金属塑性变形与位错理论、原位电镜与背散射电子衍射","sourceUrl":"https://smse.sjtu.edu.cn/people/staff_new/department","sourceLabel":"院系名录","email":"fulinwang@sjtu.edu.cn"},
    {"name":"刘相法","title":"研究生导师","unit":"材料科学与工程学院","school":"山东大学","url":"https://www.cmse.sdu.edu.cn/info/1587/25519.htm","dir":"液态金属结构、性质及其演变机制","sourceUrl":"https://www.cmse.sdu.edu.cn/szll_new25/dsjs.htm","sourceLabel":"学院导师名录","email":"xfliu@sdu.edu.cn"},
    {"name":"屈新怀","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3479.htm","dir":"生产系统建模优化仿真","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"游志勇","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/7965.htm","dir":"高强韧、高耐磨球墨铸铁的研究","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","recent":"弹性各向异性与热力学稳定性","papers":[{"title":"Unveiling the origins of elastic anisotropy and thermodynamic stability in Mg Zn alloy strengthening phases via first principles","journal":"Scientific Reports","year":2025,"doi":"10.1038/s41598-025-96708-x"}]},
    {"name":"代岩伟","title":"博士生导师","unit":"机械工程学院","school":"北京工业大学","url":"https://msm.bjut.edu.cn/info/1096/2402.htm","dir":"集成电路制造中的工艺力学问题","sourceUrl":"https://jxny.bjut.edu.cn/szdw/dsd/bssds.htm","sourceLabel":"博士生导师专业名录","programs":["低空技术与工程（0802J1）","机械（0855）"],"email":"ywdai@bjut.edu.cn","recent":"晶圆翘曲预测与力学建模","papers":[{"title":"A Novel Wafer Warpage Prediction Method Considering Characteristics of Back-End-of-Line Layers and Nonlinear Stress–Strain Relation of Cu Under Large Temperature Variations","journal":"IEEE Transactions on Components, Packaging and Manufacturing Technology","year":2026,"doi":"10.1109/tcpmt.2025.3645192"}]},
    {"name":"王玉琳","title":"硕士生导师","unit":"机械工程学院","school":"合肥工业大学","url":"https://jxxy.hfut.edu.cn/info/1009/3355.htm","dir":"数控技术与数控系统、机电控制与自动化、机电产品回收与再利用、电子废弃物处理技术","sourceUrl":"https://jxxy.hfut.edu.cn/szdw/sssds.htm","sourceLabel":"硕士生导师名录"},
    {"name":"于彦冲","title":"研究生导师","unit":"材料科学与工程学院","school":"太原理工大学","url":"https://cl.tyut.edu.cn/info/1102/4295.htm","dir":"高品质钢质量控制与品种开发","sourceUrl":"https://cl.tyut.edu.cn/szdw/dsdw.htm","sourceLabel":"学院导师名录","email":"yuyanchong@tyut.edu.cn"}
  ];
  const studies = [
    {"school":"清华大学","name":"张政军","recent":"金属离子检测、便携式表面增强拉曼传感与激子耦合","papers":[{"title":"Highly Sensitive Metal Ion Detection Using Tetraphenylporphyrin-Functionalized Graphene Field-Effect Transistors","journal":"ACS Applied Electronic Materials","year":2025,"doi":"10.1021/acsaelm.5c01839"},{"title":"Near-Field Mapping and Modulation of Dark Exciton–Plasmon Hybrid States on Planar Open Cavity","journal":"ACS Nano","year":2025,"doi":"10.1021/acsnano.5c08684"},{"title":"Portable Copper-Based Electrochemical SERS Sensor for Point-of-Care Testing of Paraquat and Diquat by On-Site Electrostatic Preconcentration","journal":"Langmuir","year":2024,"doi":"10.1021/acs.langmuir.4c01437"}],"team":"教育部先进材料重点实验室","checkedAt":"2026-12-23"},
    {"school":"北京大学","name":"占肖卫","recent":"有机太阳能电池建模、非富勒烯受体与三元异质结","papers":[{"title":"Enhancing photovoltaic performance by modulating fractal dimensions of non-fullerene acceptors","journal":"Journal of Materials Chemistry C","year":2026,"doi":"10.1039/d5tc04292e"},{"title":"The Role of the Third Component in a Ternary Organic Donor–Acceptor Heterojunction Blend Based on Large-Size Fused-Ring Electron Acceptors","journal":"The Journal of Physical Chemistry C","year":2025,"doi":"10.1021/acs.jpcc.5c03127"},{"title":"Determining shunt resistances via modeling the photovoltaic performance of organic solar cells","journal":"Journal of Materials Chemistry A","year":2024,"doi":"10.1039/d3ta08029c"}],"team":"光电子材料研究所","checkedAt":"2026-12-23"},
    {"school":"北京航空航天大学","name":"王华明","recent":"金属结构材料激光增材制造与镁合金沉积后的时效处理","papers":[{"title":"On conventional versus direct aging of laser-directed energy deposited Mg–6Gd–3Y–0.5Zr alloy","journal":"Materials Research Letters","year":2024,"doi":"10.1080/21663831.2024.2415897"},{"title":"高性能金属结构材料激光增材制造技术研究进展","journal":"钢铁钒钛","year":2024,"doi":"10.7513/j.issn.1004-7638.2024.06.001"}],"team":"国防科技工业激光增材制造技术研究应用中心","title":"院士 · 教授","note":"学校人物页标注资料更新至 2025 年 11 月。联系前请确认团队当前培养分工。","checkedAt":"2026-12-23"},
    {"school":"北京航空航天大学","name":"宫声凯","recent":"热障涂层的服役失效、腐蚀与磷光测温","papers":[{"title":"Study on the Corrosion Behavior of YSZ Thermal Barrier Coatings by CMAS Composition","journal":"Coatings","year":2026,"doi":"10.3390/coatings16070789"},{"title":"Failure Mechanism Analysis of Thermal Barrier Coatings Under a Service Simulation Environment","journal":"Coatings","year":2025,"doi":"10.3390/coatings15010078"},{"title":"基于磷光测温技术的智能热障涂层研究进展","journal":"航空学报","year":2024,"doi":"10.7527/S1000-6893.2023.29341"}],"unit":"材料科学与工程学院","note":"校方人物页标注资料更新至 2025 年 11 月。","checkedAt":"2026-12-23"},
    {"school":"哈尔滨工业大学","name":"费维栋","recent":"铁电陶瓷的机电响应与弱铁电薄膜的光伏效应","papers":[{"title":"Large Photovoltaic Current in Weak Ferroelectric Bi2MoO6 Films","journal":"ACS Applied Materials &amp; Interfaces","year":2026,"doi":"10.1021/acsami.6c19054"},{"title":"Large Electromechanical Response and Field‐Induced Shape Memory Effect in Ferroelectric Ceramics","journal":"Advanced Science","year":2025,"doi":"10.1002/advs.202410580"}],"checkedAt":"2026-12-23"},
    {"school":"复旦大学","name":"赵东元","recent":"空心介孔结构烧结、介孔二氧化钛与储能用介孔碳","papers":[{"title":"Pursuing fragile hollow mesoporous structure for low-temperature sintering","journal":"National Science Review","year":2026,"doi":"10.1093/nsr/nwag678"},{"title":"Saddle-Shaped Mesoporous Titania with Negative Curvature by Precursor-Induced Deformation Assembly for Efficient Photocatalytic Hydrogen Evolution","journal":"ACS Nano","year":2026,"doi":"10.1021/acsnano.6c08675"},{"title":"Monomicelle‐Directed Synthesis of Mesoporous Carbon Nanomaterials for Energy Storage and Conversion","journal":"Advanced Materials Interfaces","year":2024,"doi":"10.1002/admi.202400358"}],"team":"复旦大学先进材料实验室","checkedAt":"2026-12-23"},
    {"school":"山东大学","name":"赵国群","recent":"铝合金挤压型材表层粗晶的形成与演化","papers":[{"title":"Formation and evolution mechanisms of the peripheral coarse-grain layer in Al-Zn-Mg-Cu alloy extrusion profile: Synergistic effects of strain, stored energy, and grain boundary","journal":"Journal of Materials Science & Technology","year":2026,"doi":"10.1016/j.jmst.2025.07.025"}],"team":"山东省塑性成形仿真与模具工程技术研究中心","checkedAt":"2026-12-23"},
    {"school":"西安交通大学","name":"高义民","recent":"陶瓷颗粒增强铁基复合材料的界面设计与磨粒磨损","papers":[{"title":"Achieving the Superior Abrasive Wear Resistance in ZTAP/Fe Composites from the Theoretical Calculations Guided Designing of Metallurgical Interface Transition Layer","journal":"Acta Materialia","year":2024,"doi":"10.1016/j.actamat.2024.120286"}],"unit":"材料科学与工程学院","note":"学院页面包含往年项目及履历，请另行核实当前职务与招生状态。","checkedAt":"2026-12-23"},
    {"school":"东华大学","name":"朱美芳","recent":"功能纤维、月壤纤维及可穿戴交互系统中的纤维电子学","papers":[{"title":"Lunar Regolith Fibers for In-Situ Resource Utilization","journal":"Journal of Physics: Conference Series","year":2026,"doi":"10.1088/1742-6596/3350/1/012052"},{"title":"Fiber electronics for wearable interactive systems","journal":"Journal of Materials Chemistry C","year":2025,"doi":"10.1039/d5tc01895a"},{"title":"Shaping the future of fiber technology: exploring functional and smart innovations","journal":"National Science Review","year":2024,"doi":"10.1093/nsr/nwae373"}],"team":"先进纤维材料全国重点实验室","checkedAt":"2026-12-23"},
    {"school":"上海大学","name":"钟云波","recent":"磁场除锌渣、中间包感应加热与板坯连铸流场","papers":[{"title":"Optimization of Power Curve in Induction Heating Tundish During Multi‐Ladle Teeming","journal":"steel research international","year":2025,"doi":"10.1002/srin.202500682"},{"title":"Study of Flow and Zinc Dross Removal in Hot-Dip Galvanizing with Combined Traveling Magnetic Field","journal":"Materials","year":2024,"doi":"10.3390/ma17194799"},{"title":"Analysis of Flow Pattern and Bubble Behavior in Slab Continuous Casting with Mold Electromagnetic Stirring","journal":"steel research international","year":2024,"doi":"10.1002/srin.202400591"}],"team":"高性能结构功能材料超常冶金与制备团队","title":"教授","note":"校方介绍列有以往科研项目，未据此推断当前招生计划。","checkedAt":"2026-12-23"},
    {"school":"安徽大学","name":"朱满洲","recent":"金纳米团簇的生长机制、超晶格组装与导电纳米线","papers":[{"title":"Structural Evolution in Transition-Size Gold Nanoclusters: Insights into Nucleation and Growth through the Insertion–Collapse Mechanism","journal":"Accounts of Materials Research","year":2026,"doi":"10.1021/accountsmr.6c00224"},{"title":"Atomic Bridges Directionally Assemble Nanoclusters into Conductive Nanowires for Enhanced CO2 Electroreduction","journal":"ACS Nano","year":2026,"doi":"10.1021/acsnano.6c17388"},{"title":"Superlattice Assembly for Empowering Metal Nanoclusters","journal":"Accounts of Chemical Research","year":2024,"doi":"10.1021/acs.accounts.4c00521"}],"team":"杂化材料结构与功能调控教育部重点实验室","checkedAt":"2026-12-23"},
    {"school":"北京理工大学","name":"穆道斌","recent":"锂金属负极沉积与氧化物正极中的锂离子迁移","papers":[{"title":"High Specific Area Composite Carbon Cloth Induced Li Interior Growth for Stabilizing the Li Metal Anode","journal":"ACS Applied Materials &amp; Interfaces","year":2025,"doi":"10.1021/acsami.4c18163"},{"title":"Sulfur element achieves rapid and stable migration of Li+ in oxide cathode materials","journal":"Journal of Materials Chemistry A","year":2025,"doi":"10.1039/d4ta09238d"}]},
    {"school":"北京理工大学","name":"苏岳锋","recent":"电池隔膜界面润湿与混合磷酸盐中的钠位点调控","papers":[{"title":"Harmonized Na-Site Occupancy and Fe Local Structure in a Mixed-Phosphate Cathode for All-Climate Sodium-Ion Batteries","journal":"ACS Applied Materials &amp; Interfaces","year":2026,"doi":"10.1021/acsami.6c17252"},{"title":"Enhanced Interfacial Wettability and Retardancy of Cellulose Acetate/Ammonium Polyphosphate/Polyvinylidene Fluoride Ternary Composites Fabricated by One-Step Electrospinning","journal":"ACS Omega","year":2025,"doi":"10.1021/acsomega.5c04122"}]},
    {"school":"南开大学","name":"陈闪山","recent":"人工光合与光催化制过氧化氢的表面工程","papers":[{"title":"Reaction-Oriented Surface Engineering over (Photo)electrodes toward Promoted Artificial Photosynthesis","journal":"Chemistry of Materials","year":2026,"doi":"10.1021/acs.chemmater.5c02752"},{"title":"Surface engineering strategies for particulate photocatalysts toward photocatalytic H2O2 production","journal":"Materials Horizons","year":2025,"doi":"10.1039/d5mh00697j"}]},
    {"school":"大连理工大学","name":"董红刚","recent":"异种金属接头组织与夹层辅助瞬态液相连接","papers":[{"title":"A novel sandwich-structured interlayer enabled high-performance GH4169D TLP bonded joint","journal":"Science and Technology of Welding and Joining","year":2025,"doi":"10.1177/13621718251394862"},{"title":"Microstructure and Mechanical Properties of IN690 Ni-Based Alloy/316LN Stainless-Steel Dissimilar Ring Joint Welded by Inertia Friction Welding","journal":"Materials","year":2024,"doi":"10.3390/ma17030695"}]},
    {"school":"大连理工大学","name":"王红阳","recent":"高速双激光焊与钛合金窄间隙焊接","papers":[{"title":"Process Optimization and Microstructure in High-Speed Coaxial Dual-Laser Welding of SUS301 Thin Sheets Using an SSA-BP Model","journal":"Materials","year":2026,"doi":"10.3390/ma19122451"},{"title":"A Laser-Induced TIG Arc Narrow-Gap Welding Technique for TC4 Titanium Alloy Thick Plates Based on the Spatial Position Control of Laser, Arc and Filler Wire","journal":"Metals","year":2024,"doi":"10.3390/met14050510"}]},
    {"school":"吉林大学","name":"鄢俊敏","recent":"锌铁液流电池中的螯合与电子转移","papers":[{"title":"Chelation Mediated Outer‐Sphere Electron Transfer for High‐Voltage and Long‐Lifespan Neutral Zinc‐Iron Flow Batteries","journal":"Advanced Energy Materials","year":2026,"doi":"10.1002/aenm.70849"}]},
    {"school":"东北大学","name":"李长生","recent":"低磁不锈钢热变形与合金结构稳定性","papers":[{"title":"Hot Deformation Behavior and Processing Map Analysis of As‐Cast Fe–Cr–Ni–Al–Ti Low‐Magnetic Stainless Steel","journal":"steel research international","year":2026,"doi":"10.1002/srin.70696"},{"title":"Effect of Ti/Al on Structural Stability and Mechanical Properties of Fe–Cr–Ni–Al–Ti Alloy","journal":"steel research international","year":2025,"doi":"10.1002/srin.202500445"}]},
    {"school":"东北大学","name":"吴思炜","recent":"微观组织演变与力学性能变化建模","papers":[{"title":"A Multimodal Dynamic Cross‐Attention Feature Fusion Network for Mechanical Property Prediction of Hot‐Rolled Steels","journal":"steel research international","year":2026,"doi":"10.1002/srin.202501285"},{"title":"Progress in Modelling Microstructural Evolution and Changes of Mechanical Properties for Hot Rolled Steels -The Path from Semi-empirical through Machine Learning to Industrial Foundation Models","journal":"ISIJ International","year":2025,"doi":"10.2355/isijinternational.isijint-2024-359"}]},
    {"school":"哈尔滨工业大学","name":"陈彦宾","recent":"激光焊接缺陷抑制与钛合金疲劳","papers":[{"title":"Combined effect of beam oscillation and adjustable ring beam on defect suppression in laser welding of 5A06 aluminum alloy bottom-locking joints","journal":"Science and Technology of Welding and Joining","year":2026,"doi":"10.1177/13621718261488693"},{"title":"Effect of Heat Input on Microstructure Evolution and High-Cycle Fatigue Behavior of Ti-6Al-4V Fabricated by Wire-Laser Directed Energy Deposition","journal":"Materials","year":2026,"doi":"10.3390/ma19183885"}]},
    {"school":"哈尔滨工业大学","name":"董志波","recent":"塑性应变演化的传热与热力耦合分析","papers":[{"title":"Heat Transfer and Thermo-Mechanical Analysis of Plastic-Strain Evolution in Laser-Welded Thin-Walled Laminated Cooling Plates with Non-Uniform Stiffness","journal":"Energies","year":2026,"doi":"10.3390/en19061536"}]},
    {"school":"复旦大学","name":"于志强","recent":"氮化硼填料网络与电子封装材料翘曲","papers":[{"title":"Warpage Mechanics of Electronic Packaging Molding Compounds: From Material Evolution to Predictive Control","journal":"Journal of Electronic Packaging","year":2026,"doi":"10.1002/joep.70014"},{"title":"Sugar‐template method to construct a boron nitride filler network to enhance the thermal conductivity of epoxy composites","journal":"Journal of Applied Polymer Science","year":2024,"doi":"10.1002/app.55612"}]},
    {"school":"同济大学","name":"刘冠宇","recent":"极化引导的纳米通道与压电光催化海水提铀","papers":[{"title":"Bioinspired Polarization-Guided Nanochannels for Piezo-Photocatalytic Uranium Extraction from Seawater","journal":"ACS Applied Materials &amp; Interfaces","year":2026,"doi":"10.1021/acsami.6c20480"}]},
    {"school":"同济大学","name":"程洪飞","recent":"锂二氧化碳电池液态金属催化剂与碱性析氢电催化","papers":[{"title":"A Liquid Metal‐Enabled Catalyst for Li‐CO2 Battery","journal":"Advanced Energy Materials","year":2025,"doi":"10.1002/aenm.202500590"},{"title":"Alkaline Hydrogen Evolution Reaction Electrocatalysts for Anion Exchange Membrane Water Electrolyzers: Progress and Perspective","journal":"JACS Au","year":2024,"doi":"10.1021/jacsau.4c00898"}]},
    {"school":"华东师范大学","name":"胡志高","recent":"光激发二维材料相变与超快非晶化","papers":[{"title":"Microscopic pathway of ultrafast amorphization in Sb2Se3 driven by antibonding-state excitation","journal":"Physical Review B","year":2026,"doi":"10.1103/3scl-5r78"},{"title":"Multistage phase transitions in photoexcited ReS2 monolayer: Real-time time-dependent density functional theory calculations","journal":"Physical Review B","year":2025,"doi":"10.1103/physrevb.111.024111"}]},
    {"school":"浙江大学","name":"范修林","recent":"高比能锂电池的聚合物电解质与抗氧化设计","papers":[{"title":"600 Wh kg –1 Lithium Batteries Unlocked by Polymer Electrolytes","journal":"Chem &amp; Bio Engineering","year":2025,"doi":"10.1021/cbe.5c00127"},{"title":"Upgrading Electrolyte Antioxidant Chemistry by Constructing Potential Scaling Relationship","journal":"Angewandte Chemie","year":2024,"doi":"10.1002/ange.202406122"}]},
    {"school":"中国科学技术大学","name":"李殿中","recent":"再结晶与逆转变奥氏体的相互作用","papers":[{"title":"Interactions between Recrystallization and Austenite Reversion during Intercritical Annealing of a Cold‐Rolled Medium Mn Steel","journal":"steel research international","year":2025,"doi":"10.1002/srin.202500526"}]},
    {"school":"山东大学","name":"宋清华","recent":"深腔车削颤振与织构刀具润滑","papers":[{"title":"Chatter Stability Prediction for Deep-Cavity Turning of a Bent-Blade Cutter","journal":"Sensors","year":2024,"doi":"10.3390/s24020606"},{"title":"Research on cutting lubrication performance of textured tools considering slip boundary conditions","journal":"Advances in Mechanical Engineering","year":2024,"doi":"10.1177/16878132241260025"}]},
    {"school":"华中科技大学","name":"周华民","recent":"包覆成形界面树脂分布与注塑质量动态监测","papers":[{"title":"Effect of Interfacial Resin Distribution on the Interfacial Properties of Overmolded Components With Woven and Unidirectional Laminates","journal":"Polymer Composites","year":2026,"doi":"10.1002/pc.71232"},{"title":"Dynamic Monitoring Method of Polymer Injection Molding Product Quality Based on Operating Condition Drift Detection and Incremental Learning","journal":"Polymers","year":2025,"doi":"10.3390/polym17223025"}]},
    {"school":"湖南大学","name":"刘继磊","recent":"钠电硬碳负极与微孔结构设计","papers":[{"title":"Anode of Anthracite Hard Carbon Hybridized by Phenolic Epoxy Resin toward Enhanced Performance for Sodium-Ion Batteries","journal":"ACS Applied Energy Materials","year":2024,"doi":"10.1021/acsaem.4c01310"},{"title":"Advanced Structural Engineering Design for Tailored Microporous Structure via Adjustable Graphite Sheet Angle to Enhance Sodium‐Ion Storage in Anthracite‐Based Carbon Anode","journal":"Advanced Functional Materials","year":2024,"doi":"10.1002/adfm.202405174"}]},
    {"school":"湖南大学","name":"张世国","recent":"离子聚合物与离子型共价有机框架结构调控","papers":[{"title":"Structural regulation of ionic covalent organic frameworks for enhanced CO2 capture and catalytic conversion","journal":"Journal of Materials Chemistry A","year":2026,"doi":"10.1039/d6ta01152g"},{"title":"Non-cationic hyper-crosslinked ionic polymers with hierarchically ordered porous structures: facile synthesis and applications for highly efficient CO2 capture and conversion","journal":"Chemical Science","year":2024,"doi":"10.1039/d4sc03708a"}]},
    {"school":"中南大学","name":"李瑞迪","recent":"耐热铝合金增材制造与高熵合金高周疲劳","papers":[{"title":"High‐Cycle Fatigue Behavior and Deformation Mechanisms of Al0.5CoCrFeNi High‐Entropy Alloy by Laser Powder Bed Fusion","journal":"Rare Metals","year":2026,"doi":"10.1002/rar2.70314"},{"title":"A review of additive manufacturing heat-resistant aluminum alloys: Materials, properties and strengthening strategies at high temperature","journal":"International Materials Reviews","year":2025,"doi":"10.1177/09506608251369181"}]},
    {"school":"重庆大学","name":"游国强","recent":"钛钢异质结构原位观察与碳扩散诱导相变","papers":[{"title":"In Situ Transmission Electron Microscopy Study of Titanium–Steel Heterostructure: Real‐Time Analysis of Interfacial Fracture Evolution","journal":"Rare Metals","year":2026,"doi":"10.1002/rar2.70359"},{"title":"Mechanism of Carbon Diffusion and Phase‐Transition‐Induced FCC‐TiC Formation via Hot Pressing","journal":"Advanced Science","year":2025,"doi":"10.1002/advs.202511724"}]},
    {"school":"重庆大学","name":"赵建华","recent":"双金属界面组织、镍涂层厚度与力学性能","papers":[{"title":"Interfacial Microstructure and Mechanical Property of TC4/20 Steel Bimetallic Composites Fabricated via Liquid–Solid Composite Casting: Effect of Pouring Temperature","journal":"Advanced Engineering Materials","year":2025,"doi":"10.1002/adem.202501305"},{"title":"Influence of Ni‐Coating Thickness on Interface Microstructure and Mechanical Properties of Mg/Ti Bimetal via Compound Casting","journal":"Advanced Engineering Materials","year":2024,"doi":"10.1002/adem.202400882"}]},
    {"school":"四川大学","name":"任胜强","recent":"钙钛矿单晶与柔性 X 射线闪烁屏","papers":[{"title":"Hydrochloric Acid-Assisted Layered Perovskite CsMnCl3·2H2O Single Crystals for Sensitive and Stable X-ray Detection with Anisotropic Response","journal":"ACS Applied Materials &amp; Interfaces","year":2025,"doi":"10.1021/acsami.5c02253"},{"title":"Large‐Area Stable Flexible X‐Ray Scintillation Screens with Group IIB Ions Doped CsMnCl3 Microcrystals","journal":"Laser &amp; Photonics Reviews","year":2025,"doi":"10.1002/lpor.202402306"}]},
    {"school":"四川大学","name":"杨晓娇","recent":"银纳米线透明导电薄膜的稳定性","papers":[{"title":"Stability of silver nanowire transparent conductive film and strategies for improvement","journal":"Critical Reviews in Solid State and Materials Sciences","year":2024,"doi":"10.1080/10408436.2024.2379246"}]},
    {"school":"电子科技大学","name":"邢丽丽","recent":"压电自供能传感与硼烯复合压电薄膜","papers":[{"title":"Borophene/PVDF Composite Film With High Piezoelectric Coefficient for Closed–Loop Monitoring and Intervention of Obstructive Sleep Apnea","journal":"Advanced Healthcare Materials","year":2026,"doi":"10.1002/adhm.202600003"},{"title":"A Self-Powered Lactate Sensor Based on the Piezoelectric Effect for Assessing Tumor Development","journal":"Sensors","year":2024,"doi":"10.3390/s24072161"}]},
    {"school":"云南大学","name":"曹建云","recent":"高导电二维二硒化铌单层的规模化制备","papers":[{"title":"Scalable Production of Highly Conductive 2D NbSe2 Monolayers with Superior Electromagnetic Interference Shielding Performance","journal":"ACS Applied Materials &amp; Interfaces","year":2024,"doi":"10.1021/acsami.3c15817"}]},
    {"school":"西安交通大学","name":"聂祥樊","recent":"碳纤维复合材料层间分离与激光冲击损伤识别","papers":[{"title":"Delamination characteristics and relationships of CFRP laminates under laser-induced shockwaves with different laser parameters","journal":"Journal of Reinforced Plastics and Composites","year":2026,"doi":"10.1177/07316844261437454"},{"title":"Damage characterization and discrimination in laser-shocked carbon fiber reinforced polymer laminates: A mass-spring-damping model approach","journal":"Journal of Reinforced Plastics and Composites","year":2024,"doi":"10.1177/07316844241272989"}]},
    {"school":"西北农林科技大学","name":"陈鹤予","recent":"富木质素纤维素纳米纤维与无醛木材胶合","papers":[{"title":"Whitened Lignin-rich Cellulose Nanofibrils: Breaking the Color Constraint while Retaining High Lignin Content and Functionality","journal":"Biomacromolecules","year":2026,"doi":"10.1021/acs.biomac.6c00558"},{"title":"A bio-based route to formaldehyde-free, wet-durable wood bonding: aldehyde-functionalized straw microparticles stabilize networks and interphases in polyacrylamide adhesives","journal":"Green Chemistry","year":2026,"doi":"10.1039/d6gc01686c"}]},
    {"school":"西北农林科技大学","name":"刘文林","recent":"直流摩擦纳米发电机的堆叠设计","papers":[{"title":"Stacked direct-current triboelectric nanogenerators based on volume discharge and in situ superposition for enhanced volume power density","journal":"Energy &amp; Environmental Science","year":2026,"doi":"10.1039/d6ee04690h"}]},
    {"school":"兰州大学","name":"张俊丽","recent":"范德华铁磁体的维度效应与栅控磁性","papers":[{"title":"Dimensional control of magnetic phases and gate-tunable magnetism in van der Waals ferromagnet Fe4GeTe2","journal":"Applied Physics Letters","year":2025,"doi":"10.1063/5.0280304"}],"project":{"topic":"六角铁氧体中非共线磁结构与微观结构参量的构效关系、调控机制及应用研究","start":2024,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"国防科技大学","name":"黄建华","recent":"随机演化方程与有色噪声驱动的中心流形","papers":[{"title":"C1-convergence of unstable foliations of stochastic evolution equations on thin domain","journal":"Stochastics and Dynamics","year":2025,"doi":"10.1142/s0219493725500248"},{"title":"Convergence of center manifolds for ill-posed PDEs driven by colored noise","journal":"Applicable Analysis","year":2024,"doi":"10.1080/00036811.2024.2426232"}]},
    {"school":"中央民族大学","name":"张谷令","recent":"太赫兹共振增强与痕量指纹检测","papers":[{"title":"Ultra‐Broadband, Rapid, and Trace Terahertz Fingerprint Detection via Resonance Interaction Enhancement with an Unpatterned Dielectric Wafer","journal":"Laser &amp; Photonics Reviews","year":2025,"doi":"10.1002/lpor.202500848"}]},
    {"school":"华南理工大学","name":"曹晓东","recent":"介孔生物活性玻璃的蛋白递送与止血敷料","papers":[{"title":"Dual-Template Mesoporous Bioactive Glass with Optimized Pore Structure Improve BMP2 Delivery in a Cryogel System for Hemostasis and Osteogenesis","journal":"ACS Applied Bio Materials","year":2026,"doi":"10.1021/acsabm.6c00263"},{"title":"Hemostatic Dressing Immobilized with ε‐poly‐L‐lysine and Alginate Coated Mesoporous Bioactive Glass Prevents Blood Permeation by Pseudo‐Dewetting Behavior","journal":"Advanced Healthcare Materials","year":2024,"doi":"10.1002/adhm.202400958"}]},
    {"school":"西北工业大学","name":"苏海军","recent":"镍基单晶叶片蠕变与高温合金晶粒细化","papers":[{"title":"The action mechanism of secondary orientation on creep life in [001] oriented Ni-based single-crystal blades","journal":"Materials Research Letters","year":2025,"doi":"10.1080/21663831.2025.2568036"},{"title":"High magnetic field-induced grain refinement of undercooled Inconel 718 superalloy","journal":"Materials Research Letters","year":2024,"doi":"10.1080/21663831.2024.2360700"}]},
    {"school":"南方科技大学","name":"何斌斌","recent":"轻质奥氏体钢应变硬化与中熵合金脆化","papers":[{"title":"Precipitate aspect ratio governs deformation pathway and strain hardening in lightweight austenitic steel","journal":"Materials Research Letters","year":2026,"doi":"10.1080/21663831.2026.2703848"},{"title":"Sigma phase embrittlement in a tempered Fe45Cr25Ni10Mn15Al4C1 medium-entropy alloy","journal":"Materials Science and Technology","year":2024,"doi":"10.1177/02670836241238634"}]},
    {"school":"北京科技大学","name":"康永林","recent":"超低碳汽车外板的组织演变与快速硬化","papers":[{"title":"Research on Microstructure Evolution and Rapid Hardening Mechanism of Ultra-Low Carbon Automotive Outer Panel Steel Under Minor Deformation","journal":"Materials","year":2025,"doi":"10.3390/ma19010128"}]},
    {"school":"北京化工大学","name":"曹鹏飞","recent":"扩链剂对相分离与力学性能的影响","papers":[{"title":"Investigating the Effect of Chain Extender on the Phase Separation and Mechanical Properties of Polybutadiene‐Based Polyurethane","journal":"Macromolecular Rapid Communications","year":2024,"doi":"10.1002/marc.202400259"}]},
    {"school":"哈尔滨工程大学","name":"白成英","recent":"轻质隔热泡沫与多孔石墨烯复合材料","papers":[{"title":"Design of Porous Graphene/ PDMS Composites With Optimized Electrical and Mechanical Properties for Flexible Sensors","journal":"Polymer Composites","year":2026,"doi":"10.1002/pc.70798"},{"title":"Lightweight, hydrostatic pressure‐resistance, thermal insulating epoxy syntactic foam with a multiscale ternary structure for marine engineering application","journal":"Polymer Composites","year":2024,"doi":"10.1002/pc.28431"}]},
    {"school":"北京工业大学","name":"郭现伟","recent":"层状氧化物热失效与表面向体相的传播","papers":[{"title":"Interrupting Surface‐to‐Bulk Domino Propagation: A Thermal Failure Mitigation Strategy for Layered Oxide Cathodes","journal":"Advanced Materials","year":2026,"doi":"10.1002/adma.74738"}]},
    {"school":"华东理工大学","name":"李春忠","recent":"电化学半氢化与选择性电合成的界面调控","papers":[{"title":"Interfacial Ligand Engineering Breaks the Activity-Selectivity Trade-Off in Electrochemical Alkynol Semihydrogenation and -Deuteration","journal":"Journal of the American Chemical Society","year":2026,"doi":"10.1021/jacs.6c13582"},{"title":"Alkali Metal Cation Regulation of the Interfacial Microenvironment for Selective Glycine Electrosynthesis from Nitrate and Glyoxylic Acid","journal":"Chem &amp; Bio Engineering","year":2026,"doi":"10.1021/cbe.6c00255"}]},
    {"school":"苏州大学","name":"张泽新","recent":"荷电胶体对细菌聚集的影响与光响应胶体环组装","papers":[{"title":"Killing and Aggregation of Bacteria in Solution by Charged Colloids","journal":"Langmuir","year":2025,"doi":"10.1021/acs.langmuir.5c04104"},{"title":"Preparation and assembly of SiO2@TiO2 photoresponsive colloidal rings","journal":"Chemical Communications","year":2025,"doi":"10.1039/d5cc01902h"}]},
    {"school":"中国矿业大学","name":"王立锋","recent":"钾离子存储缺陷调控与钠硫电池单原子催化剂","papers":[{"title":"Aliovalent Mo-Doping Induced Charge-Compensation Defect Chemistry and Enhanced K-Ion Storage in SnSe@CNF","journal":"ACS Applied Materials &amp; Interfaces","year":2026,"doi":"10.1021/acsami.5c23213"},{"title":"M–N3 Configuration Single-Atom Catalysts for High-Performance Na–S Batteries: Insights from DFT and Data-Assisted Analysis","journal":"The Journal of Physical Chemistry C","year":2026,"doi":"10.1021/acs.jpcc.6c05552"}]},
    {"school":"中国地质大学（武汉）","name":"周成冈","recent":"锂离子选择性膜与高压钠电池离子对调控","papers":[{"title":"Orchestrating Dynamic Ion Pairs via Co‐Solvent Engineering for High‐Voltage Sodium‐Ion Batteries","journal":"Small","year":2026,"doi":"10.1002/smll.76362"},{"title":"Mechanism of lithium ion selectivity through membranes: a brief review","journal":"Environmental Science: Water Research &amp; Technology","year":2024,"doi":"10.1039/d3ew00769c"}]},
    {"school":"暨南大学","name":"周圣丰","recent":"钛合金柱状晶等轴化与各向同性","papers":[{"title":"Thermally-driven equiaxation of columnar grains and α″ nanoparticles enabling isotropic β-Ti alloys with strength–ductility synergy manufactured by laser powder bed fusion","journal":"International Journal of Extreme Manufacturing","year":2026,"doi":"10.1088/2631-7990/ae88d1"}]},
    {"school":"广西大学","name":"冯庆革","recent":"二次铝灰资源化与提铝","papers":[{"title":"Maximizing Aluminum Extraction From Secondary Aluminum Dross for the Sodium Chloride‐Assisted Preparation of γ‐Aluminum Oxide at Low‐Temperature","journal":"ChemistrySelect","year":2026,"doi":"10.1002/slct.74855"}]},
    {"school":"新疆大学","name":"陈凤娟","recent":"氮化碳异质结构的光催化性能","papers":[{"title":"Facile Design of C-Doped g-C3N4/Ov-BiOBr Z-Scheme Heterostructure with High Photocatalytic Performance","journal":"Nanomaterials","year":2026,"doi":"10.3390/nano16130796"}]},
    {"school":"上海大学","name":"刘国齐","recent":"莫来石浇钢砖与含碳耐火浇注料的润湿性","papers":[{"title":"Development of High-Performance Mullite Steel-Pouring Brick","journal":"Materials","year":2026,"doi":"10.3390/ma19091819"},{"title":"Wettability-Enhanced SiC–Graphite Synergy in Al2O3-SiC-C Castables: Carbon Resource Comparation, Sintering Response, and Latent Rheology Effects","journal":"Materials","year":2025,"doi":"10.3390/ma18153618"}]},
    {"school":"南昌大学","name":"周杨波","recent":"二维硒化物堆垛光谱与等离子体光响应调控","papers":[{"title":"Enhanced Photoresponse in PdSe2 via Local Plasma Treatment: Implication for Advanced Optoelectronic Devices","journal":"ACS Applied Nano Materials","year":2025,"doi":"10.1021/acsanm.4c06731"},{"title":"Spectroscopic Analysis on Different Stacking Configurations of Multilayered MoSe2","journal":"Materials","year":2024,"doi":"10.3390/ma17163998"}]},
    {"school":"江南大学","name":"王东祥","recent":"高剪切混合器能耗与旋流器微塑料分离","papers":[{"title":"The Impact of Stator Geometric Design on the Power Consumption in Continuous High‐Shear Mixers","journal":"Journal of Food Process Engineering","year":2025,"doi":"10.1111/jfpe.70194"},{"title":"Migration and Removal of Microplastics in a Dual-Cone Mini-Hydrocyclone","journal":"Symmetry","year":2025,"doi":"10.3390/sym17091559"}]},
    {"school":"昆明理工大学","name":"李祖来","recent":"锡铜合金抗氧化与铝合金微合金化","papers":[{"title":"Surface adsorption, interfacial bonding and oxidation resistance of Al–P–Ga-doped SnCu0.7 alloy","journal":"Modern Physics Letters B","year":2026,"doi":"10.1142/s0217984926502003"},{"title":"Microstructural Evolution and Mechanical Enhancement of Al-Cu-Mg Alloys via Ti-Zr Microalloying and Optimized Refining Process","journal":"Materials Research","year":2026,"doi":"10.1590/1980-5373-mr-2025-0752"}]},
    {"school":"浙江工业大学","name":"曹澥宏","recent":"普鲁士蓝正极缺陷控制与低温锌空气电池","papers":[{"title":"A food-additive-inspired bifunctional proton buffering-iron capture route to low-defect Prussian blue cathodes for sodium-ion batteries","journal":"Materials Chemistry Frontiers","year":2026,"doi":"10.1039/d5qm00917k"},{"title":"Low-temperature zinc–air batteries: catalyst design and electrolyte regulation","journal":"Nanoscale Horizons","year":2026,"doi":"10.1039/d5nh00786k"}]},
    {"school":"上海科技大学","name":"翟晓芳","recent":"氧化物界面电荷转移与量子临界行为","papers":[{"title":"The growth of a single NiO2 plane on Cu(111): interfacial charge transfer and Shockley surface-state modulation","journal":"2D Materials","year":2026,"doi":"10.1088/2053-1583/aeb60f"},{"title":"Observation of Quantum-Criticality-Class Crossover at the LaAlO3/KTaO3 (111) Interface","journal":"Physical Review Letters","year":2025,"doi":"10.1103/qp2x-cl3q"}]},
    {"school":"中国科学院上海硅酸盐研究所","name":"王士维","recent":"氧化铝坯体压滤烧结与透明陶瓷晶粒粗化","papers":[{"title":"Delayed Coarsening of Submicron‐Grained Transparent Alumina Ceramic","journal":"Journal of the American Ceramic Society","year":2026,"doi":"10.1111/jace.70777"},{"title":"Pressure filtration and sintering of ultra‐high‐density Al2O3 green bodies","journal":"Journal of the American Ceramic Society","year":2025,"doi":"10.1111/jace.70230"}]},
    {"school":"湘潭大学","name":"林建国","recent":"医用钛锆钽合金时效组织与力学性能","papers":[{"title":"Evolution of the Microstructure and Mechanical Properties of a Biomedical Ti-20Zr-40Ta Alloy during Aging Treatment","journal":"Coatings","year":2024,"doi":"10.3390/coatings14050590"}]},
    {"school":"青岛科技大学","name":"史新妍","recent":"丁腈橡胶油老化与热塑性硫化橡胶热氧老化","papers":[{"title":"Thermal White Oil Aging of Microcrystalline Graphite Filled Nitrile Rubber","journal":"Journal of Applied Polymer Science","year":2026,"doi":"10.1002/app.70421"},{"title":"Thermo‐Oxidative Aging Behavior and Network Structure Evolution of Ultra‐Soft EPDM / PP Thermoplastic Vulcanizates","journal":"Journal of Applied Polymer Science","year":2026,"doi":"10.1002/app.71835"}]},
    {"school":"哈尔滨理工大学","name":"王新铭","recent":"多金属氧酸盐与金属有机框架纳米通道","papers":[{"title":"Molecular Weaving of Mixed‐Addenda Polyoxometalates into MOF Nanochannels as Electron‐Buffering Reservoirs for Enhanced Nitrate‐to‐Ammonia Electrocatalysis","journal":"Advanced Science","year":2025,"doi":"10.1002/advs.202521317"}]},
    {"school":"中北大学","name":"李云龙","recent":"扫描速度对合金性能的影响与镁合金电弧增材制造","papers":[{"title":"Microstructural evolution and mechanical properties of a WA-DED Mg-8Gd-1Er-0.5Zr alloy under different post-solution cooling paths","journal":"Virtual and Physical Prototyping","year":2026,"doi":"10.1080/17452759.2026.2746842"},{"title":"Effect of scanning speed on the organization and properties of CoCrFeNi fusion cladding layer","journal":"Journal of Vacuum Science &amp; Technology A","year":2025,"doi":"10.1116/6.0004245"}]},
    {"school":"济南大学","name":"黄世峰","recent":"利用水泥基材料识别钢筋混凝土腐蚀状态","papers":[{"title":"Identifying the corrosion status of reinforced concrete using cement-based acoustic emission sensors","journal":"Corrosion Engineering, Science and Technology: The International Journal of Corrosion Processes and Corrosion Control","year":2026,"doi":"10.1177/1478422x261500591"}]},
    {"school":"河南科技大学","name":"王爱琴","recent":"铜铝层状材料的界面动力学与孪晶形成","papers":[{"title":"Atomic-Scale Interfacial Dynamics and Twin Formation in Cu/Al2Cu/Al Layered Composites During Cooling: Insights from Molecular Dynamics Simulations","journal":"Nanomaterials","year":2025,"doi":"10.3390/nano15060437"}]},
    {"school":"中国科学院半导体研究所","name":"刘舒曼","recent":"锑化镓基带间级联器件的载流子调控","papers":[{"title":"Carrier Step Rebalancing for High‐Efficiency GaSb‐Based Interband Cascade Lasers Emitting Below 3 µm","journal":"Laser &amp; Photonics Reviews","year":2026,"doi":"10.1002/lpor.72325"}]},
    {"school":"中国科学院上海光学精密机械研究所","name":"邵建达","recent":"大口径光栅干涉检测与超宽带低色散反射镜","papers":[{"title":"Wavelength-tuning interferometric testing of large-aperture grating diffracted wavefronts","journal":"Optics Express","year":2026,"doi":"10.1364/oe.620840"},{"title":"Ultra-broadband substrate-compensated low-dispersion mirror","journal":"Optics Express","year":2025,"doi":"10.1364/oe.567027"}]},
    {"school":"北京大学","name":"邵元龙","recent":"组织与电子器件界面的纤维植入探针","papers":[{"title":"Biomaterial‐Based Fibrous Implantable Probes for Tissue‐Electronics Interface","journal":"Advanced Materials","year":2025,"doi":"10.1002/adma.202504372"}]},
    {"school":"北京理工大学","name":"范群波","recent":"钛合金中 α 相的快速析出","papers":[{"title":"Promoting direct and ultrafast precipitation of the α phase in the metastable Ti-10V-6Cu alloy","journal":"Materials Research Letters","year":2024,"doi":"10.1080/21663831.2023.2300816"}]},
    {"school":"北京师范大学","name":"宋德魁","recent":"碳基生物界面电极与可拉伸石墨烯凝胶电极","papers":[{"title":"Ultraconformal Carbon-Based Biointerfacing Electrodes for Cognition Study","journal":"Accounts of Chemical Research","year":2026,"doi":"10.1021/acs.accounts.5c00893"},{"title":"A Stretchable and Sweat-Adhesive 3D Graphene Eutectogel Electrode for EMG Monitoring","journal":"ACS Applied Nano Materials","year":2024,"doi":"10.1021/acsanm.4c01676"}]},
    {"school":"中国农业大学","name":"何志祝","recent":"液态金属柔性传感、无线充电与微结构取向","papers":[{"title":"Rolled-sonicating enabled orientation of microstructures in flexible nanocomposites","journal":"International Journal of Extreme Manufacturing","year":2026,"doi":"10.1088/2631-7990/ae8a91"},{"title":"Liquid Metal-Based Flexible Sensing and Wireless Charging System for Smart Tire Strain Monitoring","journal":"IEEE Sensors Journal","year":2024,"doi":"10.1109/jsen.2023.3339978"}]},
    {"school":"中国海洋大学","name":"孟凡陆","recent":"硫氮双配位铁单原子催化剂","papers":[{"title":"Hollow polyhedral Fe single-atom catalysts with S/N dual coordination boosting oxygen and iodide redox for high-efficiency zinc–air/iodide hybrid batteries","journal":"Journal of Materials Chemistry A","year":2025,"doi":"10.1039/d5ta02059j"}]},
    {"school":"华南理工大学","name":"赖学军","recent":"可拉伸离子水凝胶与自修复聚氨酯弹性体","papers":[{"title":"Self‐Healing and Reprocessable Polyurethane Elastomer with Triple Dynamic Crosslinked Networks","journal":"Macromolecular Rapid Communications","year":2025,"doi":"10.1002/marc.202500509"},{"title":"Highly stretchable ionic hydrogels with enhanced thermoelectric performance and flame retardancy for intelligent fire protection","journal":"Journal of Materials Chemistry A","year":2024,"doi":"10.1039/d4ta05396f"}]},
    {"school":"西北工业大学","name":"王锦程","recent":"胞状组织形成与冷冻铸造中冰晶的形貌演化","papers":[{"title":"Asymmetric Morphology of Ice Crystals during Freeze Casting: In Situ Experiments and Phase-Field Simulations","journal":"Crystal Growth &amp; Design","year":2025,"doi":"10.1021/acs.cgd.5c00856"},{"title":"Formation mechanism of cellular structure of Ni32.5Co15Cr10Fe23Al17.5Mo1.5W0.5 eutectic high-entropy alloys by selective laser melting","journal":"Materials Research Letters","year":2024,"doi":"10.1080/21663831.2024.2443051"}]},
    {"school":"中国科学院大学","name":"肖小玲","recent":"高电压钴酸锂界面稳定化与无负极锂金属电池","papers":[{"title":"Sacrificial Additives Stabilize Interfaces for Durable 5 V LiCoO2 Operation in Zr-Based Halide Solid-State Batteries","journal":"Nano Letters","year":2026,"doi":"10.1021/acs.nanolett.6c03433"},{"title":"Stable 4.6 V Anode‐Free Li Metal Batteries Enabled by Orchestrating Direct and Indirect Pre‐Lithiation","journal":"Advanced Functional Materials","year":2026,"doi":"10.1002/adfm.202531824"}]},
    {"school":"北京化工大学","name":"成梦娇","recent":"聚合物刷宏观自组装与超两亲分子驱动的自推进","papers":[{"title":"Macroscopic Self‐Assembly Realized by Polymer Brush─A Thickness‐Dependent Rule for Rapid Wet Adhesion","journal":"Small","year":2024,"doi":"10.1002/smll.202404526"},{"title":"ON–OFF Control of Marangoni Self‐propulsion via A Supra‐amphiphile Fuel and Switch","journal":"Angewandte Chemie","year":2024,"doi":"10.1002/ange.202405287"}]},
    {"school":"郑州大学","name":"郝振华","recent":"H13 工具钢的激光粉末床熔融","papers":[{"title":"Laser powder bed fusion of H13 tool steel with tungsten-lanthanum oxide particles addition","journal":"Virtual and Physical Prototyping","year":2025,"doi":"10.1080/17452759.2025.2499928"}]},
    {"school":"哈尔滨工程大学","name":"王晓东","recent":"复合材料加工性能与可降解聚乳酸抗菌改性","papers":[{"title":"Balancing Processability and Mechanical Performance in an NGDE ‐Modified Epoxy Resin for Delaminated CFRP Laminates","journal":"Journal of Applied Polymer Science","year":2026,"doi":"10.1002/app.71311"},{"title":"Strategy to Antibacterial, High-Mechanical, and Degradable Polylactic Acid/Chitosan Composite Film through Reactive Compatibilization via Epoxy Chain Extender","journal":"ACS Omega","year":2024,"doi":"10.1021/acsomega.4c01849"}]},
    {"school":"北京工业大学","name":"张红国","recent":"烧结温度对磁性能的影响","papers":[{"title":"Sintering temperature optimization for enhanced magnetic performance in La–Ca–Co doped strontium ferrite","journal":"AIP Advances","year":2024,"doi":"10.1063/9.0000653"}]},
    {"school":"华东理工大学","name":"何宏燕","recent":"基于表面增强拉曼光谱的微针生物传感器","papers":[{"title":"SERS-Based Microneedle Biosensor for In Situ and Sensitive Detection of Tyrosinase","journal":"Biosensors","year":2024,"doi":"10.3390/bios14040202"}]},
    {"school":"南京理工大学","name":"张新平","recent":"双金属轧制复合的厚度比与工艺参数优化","papers":[{"title":"Optimization of the Thickness Ratio and Roll-Bonding Parameters of Bimetallic Ti/Al Rod for Bending-Dominated Negative Thermal Expansion Metamaterials","journal":"Materials","year":2024,"doi":"10.3390/ma17235738"}]},
    {"school":"南京航空航天大学","name":"李雪梅","recent":"单层二硫化钼的界面电压门控电动输运","papers":[{"title":"Interfacial Voltage-Gated Electrokinetic Transport in Monolayer MoS2 Nanopores","journal":"Nano Letters","year":2026,"doi":"10.1021/acs.nanolett.6c02736"}]},
    {"school":"合肥工业大学","name":"石文超","recent":"氧化铝增强铝基复合材料的挤压与拉伸性能","papers":[{"title":"Effect of hot extrusion on mechanical properties of Al2O3/Al composite prepared by spark plasma sintering","journal":"Materials Testing","year":2025,"doi":"10.1515/mt-2025-0204"},{"title":"Improved tensile properties of Al2O3/Al composite with in-situ generated Al2O3","journal":"Materials Testing","year":2024,"doi":"10.1515/mt-2023-0311"}]},
    {"school":"中国矿业大学","name":"任耀剑","recent":"铁镍比对材料组织和力学性能的影响","papers":[{"title":"Effect of Fe/Ni Ratio on the Microstructure and Mechanical Properties of AlCr1.6FexNi(3.2−x)Si0.2 High-Entropy Alloys","journal":"Metals","year":2026,"doi":"10.3390/met16060570"}]},
    {"school":"海南大学","name":"刘纪泽","recent":"多模态力致发光传感器与可重构液态金属材料","papers":[{"title":"Recent advances in multimodal mechanoluminescent sensors enabled by nanostructure design","journal":"Nanoscale","year":2025,"doi":"10.1039/d4nr04875j"},{"title":"Recent Advances in Liquid Metal-Based Reconfigurable Functional Materials Enabled by Dynamic Interfacial Design","journal":"ACS Applied Materials &amp; Interfaces","year":2025,"doi":"10.1021/acsami.5c05180"}]},
    {"school":"贵州大学","name":"谢海波","recent":"香草醛基四烯的分子设计","papers":[{"title":"Atom-economic molecular design of vanillin-based tetraene for tunable polyesters via thiol–ene click polymerization","journal":"Chemical Communications","year":2026,"doi":"10.1039/d6cc00908e"}]},
    {"school":"上海大学","name":"张小新","recent":"镍基单晶合金再结晶抑制","papers":[{"title":"Significant recrystallization suppression in a nickel-based single crystal superalloy during solution treatment via alternating magnetic field","journal":"Applied Physics Letters","year":2026,"doi":"10.1063/5.0305938"}]},
    {"school":"福州大学","name":"郑云鹏","recent":"晶格热传导的温度依赖与孤对电子效应","papers":[{"title":"Revealing the origin of strongly temperature-dependent lattice thermal conductivity in Cu 2 SnSe 3","journal":"Thermo-X","year":2026,"doi":"10.70401/tx.2026.0033"},{"title":"Role of Anionic Lone-Pair-Like Electrons in Producing Minimum Lattice Thermal Conductivity","journal":"Physical Review Letters","year":2026,"doi":"10.1103/2pdy-5c6k"}]},
    {"school":"江南大学","name":"袁方洋","recent":"液晶流体中的颗粒沉降与旋流器微塑料分离","papers":[{"title":"Particles settling in nematic liquid-crystal fluids: effects of cluster behaviour","journal":"Journal of Fluid Mechanics","year":2026,"doi":"10.1017/jfm.2026.11680"},{"title":"Migration and Removal of Microplastics in a Dual-Cone Mini-Hydrocyclone","journal":"Symmetry","year":2025,"doi":"10.3390/sym17091559"}]},
    {"school":"北京林业大学","name":"马明国","recent":"木聚糖稳定液态金属气凝胶与柔性导电材料湿法纺丝","papers":[{"title":"A Superelastic Xylan‐Stabilized Liquid Metal Aerogel for Wearable Energy Harvesting and Personal Thermal Management","journal":"Advanced Functional Materials","year":2026,"doi":"10.1002/adfm.79410"},{"title":"Wet-Spinning Assembly of Flexible, Ultratough, and Conductive Alkali Lignin Functionalized Graphene Oxide Composite Fibers for Fiber-Shaped Supercapacitor","journal":"ACS Applied Polymer Materials","year":2024,"doi":"10.1021/acsapm.4c00617"}]},
    {"school":"南京工业大学","name":"卢都友","recent":"白云石水泥低温抗硫酸盐侵蚀","papers":[{"title":"Low-temperature sulfate resistance of Portland-dolomite cement","journal":"Journal of Sustainable Cement-Based Materials","year":2025,"doi":"10.1080/21650373.2025.2547224"}]},
    {"school":"武汉科技大学","name":"袁观明","recent":"沥青基炭孔结构调控与生物质多孔炭","papers":[{"title":"Tailoring the Hybrid Texture and Pore Structure of Pitch-Based Carbon to Disperse and Support Ni Nanoparticles for Efficient Phenol Hydrogenation","journal":"Industrial &amp; Engineering Chemistry Research","year":2026,"doi":"10.1021/acs.iecr.5c04030"},{"title":"Sulfur-Enriched Porous Carbon Derived from Corn Silk for Electrochemical Sodium Storage","journal":"Langmuir","year":2026,"doi":"10.1021/acs.langmuir.6c02681"}]},
    {"school":"昆明理工大学","name":"李向明","recent":"定向凝固条件下层片共晶的稳定生长","papers":[{"title":"Asymptotic Solutions of Steady Lamellar Eutectic Growth in Directional Solidification for Small Tangent Values of the Contact Angles","journal":"Crystals","year":2024,"doi":"10.3390/cryst14010093"}]},
    {"school":"广东工业大学","name":"李传强","recent":"激光粉末床熔融材料耐蚀性与稀土钇合金化","papers":[{"title":"Comparing Microstructure and Corrosion Performance of Laser Powder Bed Fusion 316L Stainless Steel Reinforced with Varied Ceramic Particles","journal":"Metals","year":2026,"doi":"10.3390/met16020173"},{"title":"The Effect of Rare Earth Y on the Microstructure and Mechanical Properties of an As-Cast Body-Centered Cubic Mg-11Li-6Zn Alloy","journal":"Metals","year":2025,"doi":"10.3390/met15030321"}]},
    {"school":"兰州理工大学","name":"冯瑞成","recent":"高速角接触球轴承动力学与滚动轴承故障诊断","papers":[{"title":"Rolling bearing fault diagnosis method based on MTF-MMCNN","journal":"Nondestructive Testing and Evaluation","year":2025,"doi":"10.1080/10589759.2025.2474102"},{"title":"Dynamic characteristics of high-speed angular contact ball bearings considering the coupling of outer race waviness and local defects","journal":"Proceedings of the Institution of Mechanical Engineers, Part K: Journal of Multi-body Dynamics","year":2024,"doi":"10.1177/14644193241287057"}]},
    {"school":"深圳大学","name":"张志军","recent":"近红外二区聚集诱导发光与分子聚集态调控","papers":[{"title":"NIR-II AIEgens for Phototheranostics: Design, Applications and Perspectives","journal":"Biosensors","year":2026,"doi":"10.3390/bios16040219"},{"title":"As AIE Meets J‐Aggregation: Subtle Molecular Regulation to Modulate Intermolecular Packing of Aggregates for NIR‐IIa In Vivo Bioimaging","journal":"Advanced Functional Materials","year":2025,"doi":"10.1002/adfm.202523859"}]},
    {"school":"中国科学院上海硅酸盐研究所","name":"黄政仁","recent":"凝胶注模坯体干燥过程中的力学性能调控","papers":[{"title":"Tuning the Mechanical Properties of Gelcast Bodies During Drying Process via a Physically and Chemically Crosslinked Gel System","journal":"Processes","year":2026,"doi":"10.3390/pr14040632"}]},
    {"school":"中国科学院宁波材料技术与工程研究所","name":"周小兵","recent":"纳米层状材料的电磁吸收与太赫兹屏蔽","papers":[{"title":"A Novel Nano-Laminated GdB2C2 with Excellent Electromagnetic Wave Absorption Performance and Ultra-High-Temperature Thermostability","journal":"Nanomaterials","year":2024,"doi":"10.3390/nano14121025"},{"title":"Multifunctional Yb3Si2C2 with High‐Performance Terahertz Shielding for Future 6G Communications","journal":"Advanced Functional Materials","year":2024,"doi":"10.1002/adfm.202405747"}]},
    {"school":"中国科学院长春应用化学研究所","name":"郭海泉","recent":"可水显影光敏聚酰亚胺与低热膨胀薄膜","papers":[{"title":"Structural design of photosensitive polyimide with aqueous development and low curing temperature","journal":"High Performance Polymers","year":2026,"doi":"10.1177/09540083261480319"},{"title":"Fabrication of Amide‐Incorporating Polyimide Films With Ultra‐Low CTE and High Mechanical Performance for Flexible Displays","journal":"Journal of Polymer Science","year":2025,"doi":"10.1002/pol.20251080"}]},
    {"school":"天津工业大学","name":"林立刚","recent":"铸膜溶剂与非溶剂对材料结构的影响","papers":[{"title":"Effects of Casting Solvents and Non-Solvents on the Structure of 13X Zeolite and Its CO2/N2 Adsorption–Separation Performance","journal":"Industrial &amp; Engineering Chemistry Research","year":2026,"doi":"10.1021/acs.iecr.6c03884"}]},
    {"school":"东北林业大学","name":"杨晨辉","recent":"纤维素纳米纤维水凝胶与木质素基碳点","papers":[{"title":"Synergistically Modified CNF/PAM Hydrogel with LiCl and Carboxylated Graphene for Zinc–Air Batteries","journal":"Polymers","year":2026,"doi":"10.3390/polym18182243"},{"title":"Selenium-Functionalized Lignin-Based Carbon Dots Increase Soybean Grain Yield and Enhance Selenium Biofortification","journal":"ACS Applied Materials &amp; Interfaces","year":2026,"doi":"10.1021/acsami.6c18956"}]},
    {"school":"西南大学","name":"宋群梁","recent":"掺杂调控钙钛矿太阳能电池性能","papers":[{"title":"Performance enhancement of perovskite solar cells by doping non-toxic multifunctional natural sodium lignosulfonate into SnO 2","journal":"Green Chemistry","year":2024,"doi":"10.1039/d3gc04924h"}]},
    {"school":"哈尔滨理工大学","name":"康凯娇","recent":"电脉冲对多元铝合金显微组织的影响","papers":[{"title":"Effect of Electro-Pulse on Microstructure of Al-Cu-Mn-Zr-V Alloy during Aging Treatment and Mechanism Analysis","journal":"Metals","year":2024,"doi":"10.3390/met14060648"}]},
    {"school":"沈阳工业大学","name":"吴玉胜","recent":"铝提取残渣利用与勃姆石反应结晶动力学","papers":[{"title":"High-Value Utilization of Residue After Ammonia-Extraction Aluminum from Coal Fly Ash: A Novel Strategy for Preparation of Lithium-Ion Battery Anodes","journal":"Applied Sciences","year":2026,"doi":"10.3390/app16136804"},{"title":"Reactive Crystallization Kinetics Study of Boehmite in Ammonia Solution by Adding Ammonium Aluminum Sulfate","journal":"Science of Advanced Materials","year":2024,"doi":"10.1166/sam.2024.4586"}]},
    {"school":"长春理工大学","name":"卢利平","recent":"荧光粉发光性能调控与多波长激发上转换发光","papers":[{"title":"Modulation of phosphor luminescence performance by high concentration self-sensitization of Er and Ho–Yb ion co-doping under 1550 nm excitation","journal":"Journal of Materials Chemistry C","year":2024,"doi":"10.1039/d4tc00859f"},{"title":"Three-wavelength exciting up-conversion luminescence and various optical temperature sensing of a novel Er3+ , Yb 3+ , Ho 3+ doped (Gd,Y,Lu) 2 O 2 S phosphor","journal":"CrystEngComm","year":2024,"doi":"10.1039/d4ce00130c"}]},
    {"school":"济南大学","name":"关瑞芳","recent":"有机硅增强聚乙烯醇发光水凝胶","papers":[{"title":"Silicone-Enhanced Polyvinyl Alcohol Hydrogels with Intrinsic Photoluminescence and High Mechanical Intensity","journal":"ACS Sustainable Chemistry &amp; Engineering","year":2024,"doi":"10.1021/acssuschemeng.4c00624"}]},
    {"school":"湖北大学","name":"王彩霞","recent":"胶质瘤成像与治疗、血脑屏障输运","papers":[{"title":"Ligand content-dependent exocytosis governs the blood–brain barrier transcytosis of nanocarriers","journal":"Nanoscale","year":2026,"doi":"10.1039/d5nr05008a"},{"title":"Biomimetic Nanocomposites for Glioma Imaging and Therapy","journal":"Chemistry – A European Journal","year":2024,"doi":"10.1002/chem.202304338"}]},
    {"school":"中国科学院上海光学精密机械研究所","name":"胡丽丽","recent":"波长选择性弯曲敏感多环光纤","papers":[{"title":"Wavelength selective bending sensitive multi-ring fiber for suppressing stimulated Raman scattering","journal":"Optical Engineering","year":2024,"doi":"10.1117/1.oe.63.3.036101"}]},
    {"school":"大连理工大学","name":"王旭东","recent":"数据驱动的连铸钢成分优化","papers":[{"title":"Intelligent optimization of steel composition for continuous casting steel towards data-driven and machine learning","journal":"Ironmaking &amp; Steelmaking: Processes, Products and Applications","year":2025,"doi":"10.1177/03019233251348116"}]},
    {"school":"吉林大学","name":"贾海龙","recent":"高熵合金中有序相的快速析出","papers":[{"title":"Rapid precipitation of L1 2 phase in Al0.5CoCrFeNi high-entropy alloy under electropulsing","journal":"Materials Research Letters","year":2025,"doi":"10.1080/21663831.2025.2471963"}]},
    {"school":"复旦大学","name":"梁子骐","recent":"钙钛矿太阳能电池的结晶动力学与界面修饰","papers":[{"title":"Dual‐Coordinated Additive Ameliorates Crystallization Kinetics and Charge Transport of Tin Halide Perovskite Solar Cells","journal":"Advanced Functional Materials","year":2025,"doi":"10.1002/adfm.202530928"},{"title":"Top-Interface Nonfullerene Modification of Tin-Based Perovskite Solar Cells: Discerning Multifaceted Functions of Y6 Acceptor","journal":"ACS Energy Letters","year":2025,"doi":"10.1021/acsenergylett.5c03634"}]},
    {"school":"华东师范大学","name":"胡梦云","recent":"超快激光光子锻造与成丝诱导击穿光谱","papers":[{"title":"Digital cold strain engineering: photon forging via GHz sub-pulse programming","journal":"Advanced Photonics","year":2026,"doi":"10.1117/1.ap.8.5.056015"},{"title":"Filament induced breakdown spectroscopy with enhanced excitations from plasma gratings","journal":"Journal of Analytical Atomic Spectrometry","year":2024,"doi":"10.1039/d3ja00314k"}],"project":{"topic":"GHz/THz高重频脉冲串飞秒激光诱导半导体材料相变技术及应用研究","start":2025,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"南京大学","name":"牛善远","recent":"油品中糠醛和甲醇的增强拉曼检测","papers":[{"title":"SERS-Enabled Direct Detection of Furfural in a Complex Oil Mixture","journal":"Sensors","year":2026,"doi":"10.3390/s26185705"},{"title":"Plasmonic Field-Enhanced Raman Sensing Enables Rapid Trace Methanol Detection in Transformer Oil","journal":"Sensors","year":2026,"doi":"10.3390/s26165291"}]},
    {"school":"中国科学技术大学","name":"毛世峰","recent":"孤立导体的充电效应","papers":[{"title":"Investigation of Charging Effect on an Isolated Conductor Based on a Monte Carlo Simulation","journal":"Physics","year":2025,"doi":"10.3390/physics7030032"}]},
    {"school":"山东大学","name":"李妍璐","recent":"电子声子耦合、载流子寿命与非辐射复合","papers":[{"title":"Strong Nonradiative Recombination Induced by Pronounced Lone‐Pair Electron Expression Following Deprotonation in Aziridinium Lead Iodide Perovskites","journal":"ENERGY &amp; ENVIRONMENTAL MATERIALS","year":2026,"doi":"10.1002/eem2.70224"},{"title":"Electron–Phonon Coupling-Mediated Ultralong Carrier Lifetime in an All-Inorganic Two-Dimensional Cs2PbI2Cl2 Perovskite: Explanation for the High Antisite Defect Tolerance","journal":"The Journal of Physical Chemistry Letters","year":2024,"doi":"10.1021/acs.jpclett.3c03588"}]},
    {"school":"武汉大学","name":"梅青松","recent":"层状金属复合材料界面与摩擦纳米发电传感技术","papers":[{"title":"The Influence of Interface Morphology on the Mechanical Properties of Binary Laminated Metal Composites Fabricated by Hierarchical Roll-Bonding","journal":"Metals","year":2025,"doi":"10.3390/met15060580"},{"title":"Advances in Multifunctional Sensors Based on Triboelectric Nanogenerator – Applications, Triboelectric Materials, and Manufacturing Integration","journal":"Advanced Materials Technologies","year":2024,"doi":"10.1002/admt.202301592"}]},
    {"school":"中南大学","name":"陈立宝","recent":"三维石墨烯集流体与有机聚磷酸盐界面层","papers":[{"title":"A Nano-Silica-Tailored Three-Dimensional Graphene Current Collector for Improved Lithiophilicity and Wettability in Lithium Metal Anodes","journal":"ACS Applied Energy Materials","year":2025,"doi":"10.1021/acsaem.5c00276"},{"title":"Flexible Organic-Polyphosphates Interfacial Layer for Stable Lithium Metal Anode","journal":"ACS Applied Materials &amp; Interfaces","year":2025,"doi":"10.1021/acsami.4c21261"}],"project":{"topic":"超薄复合织构锂负极先进制造技术","start":2025,"end":2027,"fund":"国家重点研发计划","checkedAt":"2026-12-23"}},
    {"school":"重庆大学","name":"黄天林","recent":"纳米结构铝合金的高温强度与热稳定性","papers":[{"title":"Achieving superior high-temperature strength in nanostructured Al-Cu-Mn alloy with Sc addition","journal":"Materials Research Letters","year":2026,"doi":"10.1080/21663831.2025.2611736"},{"title":"Uncovering the role of nanoscale Si particles on the thermal stability of a lamellar-nanostructured Al–1%Si alloy","journal":"Materials Research Letters","year":2024,"doi":"10.1080/21663831.2024.2316198"}]},
    {"school":"电子科技大学","name":"潘泰松","recent":"面向闭环人机交互的人工结构","papers":[{"title":"Artificial structures for human‐machine interfaces with closed‐loop interaction","journal":"FlexMat","year":2026,"doi":"10.1002/flm2.70113"}]},
    {"school":"中国海洋大学","name":"田会云","recent":"腐蚀引起的力学性能退化与铝合金大气腐蚀","papers":[{"title":"Study on Corrosion and Mechanical Property Degradation Behavior of NiCrMoV Steel Under Laboratory‐Simulated Low‐Temperature Seawater Conditions","journal":"steel research international","year":2026,"doi":"10.1002/srin.70728"},{"title":"Atmospheric Corrosion Behavior of Typical Aluminum Alloys in Low-Temperature Environment","journal":"Metals","year":2025,"doi":"10.3390/met15030277"}],"project":{"topic":"极地低温冰水环境磨损-腐蚀-应力耦合作用下F690钢脆性断裂机制研究","start":2025,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"西北工业大学","name":"李小琳","recent":"钢的回火参数、氮含量与再结晶效应","papers":[{"title":"Nitrogen and Recrystallization Effects in 316LN Steel: Microstructure Evolution and Cryogenic Deformation","journal":"steel research international","year":2026,"doi":"10.1002/srin.70802"},{"title":"The Influence of Tempering Parameters on the Microstructure, Mechanical Property, and the Corresponding Strengthening Mechanism of Metastable 301 Austenitic Stainless Steel","journal":"steel research international","year":2024,"doi":"10.1002/srin.202300674"}]},
    {"school":"燕山大学","name":"冯士东","recent":"合金热稳定性、弛豫和溶质掺杂效应","papers":[{"title":"Correlation between thermal stability and β relaxation of La–Ce–Al–Co–Ga bulk metallic glasses","journal":"The Journal of Chemical Physics","year":2025,"doi":"10.1063/5.0282281"},{"title":"Insights into solute atom doping effects on mechanical properties and grain boundary behaviors in β‐Ti∑5(310)","journal":"Rare Metals","year":2025,"doi":"10.1007/s12598-025-03578-3"}]},
    {"school":"南方科技大学","name":"钟锦辉","recent":"金属纳米颗粒敏化的分子三重态","papers":[{"title":"Metal Nanoparticle Sensitized Molecular Triplets for Efficient Photon Upconversion","journal":"Advanced Functional Materials","year":2026,"doi":"10.1002/adfm.79335"}]},
    {"school":"武汉理工大学","name":"谢长君","recent":"车用电池的逆变器集成加热策略","papers":[{"title":"Amplitude–Frequency Decoupled Heater and Integrated Strategies for Automotive Batteries Based on Inverter and Motor","journal":"IEEE Transactions on Power Electronics","year":2024,"doi":"10.1109/tpel.2023.3316288"}],"project":{"topic":"构网控制对储能电池性能的影响机理及提升方法","start":2025,"end":2028,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"北京工业大学","name":"陈东菊","recent":"钛合金表面质量与静压轴承织构性能","papers":[{"title":"Study on the mechanism of correlation between surface quality and tissue properties of Ti6Al4V alloy formed by selective laser melting","journal":"Proceedings of the Institution of Mechanical Engineers, Part C: Journal of Mechanical Engineering Science","year":2024,"doi":"10.1177/09544062241288634"},{"title":"Performance evaluation and comparison of different types of full and partial texture of hydrostatic bearings","journal":"Proceedings of the Institution of Mechanical Engineers, Part E: Journal of Process Mechanical Engineering","year":2024,"doi":"10.1177/09544089241239205"}]},
    {"school":"苏州大学","name":"于佳敏","recent":"碳化硅在铝合金中的润湿机制","papers":[{"title":"Achieving intrinsic wetting of SiC in A356 Al alloy via mechanically dislocating the absorbed alumina film","journal":"Philosophical Magazine Letters","year":2026,"doi":"10.1080/09500839.2026.2707940"}]},
    {"school":"南京航空航天大学","name":"郑菁桦","recent":"熔融浸渍与聚醚醚酮材料挤出成形","papers":[{"title":"Virtual prototyping of PEEK filament deposition in material extrusion: a phase-field TRT-LBM study of void-size-dependent shape evolution","journal":"Virtual and Physical Prototyping","year":2026,"doi":"10.1080/17452759.2026.2774547"},{"title":"Melt‐impregnation and sizing optimization for the fabrication of high‐performance 3D printed continuous carbon fiber‐reinforced polyetheretherketone filaments","journal":"Polymer Composites","year":2025,"doi":"10.1002/pc.29472"}]},
    {"school":"太原理工大学","name":"牛晓峰","recent":"增材制造不锈钢热处理与钢相变元胞自动机模拟","papers":[{"title":"Cellular Automaton Simulation of Austenite-to-Ferrite Transformation in Low-Carbon Steel During Continuous Cooling","journal":"Materials","year":2026,"doi":"10.3390/ma19235186"},{"title":"Microstructure, mechanical properties, and deformation behaviour of LPBF 316L via post-heat treatment","journal":"Virtual and Physical Prototyping","year":2024,"doi":"10.1080/17452759.2024.2405623"}]},
    {"school":"海南大学","name":"李瑞松","recent":"碳化物量子点催化与二氧化碳选择性电解","papers":[{"title":"Mechanistic Insights for Selective CO2 Electrolysis to Multicarbon Products","journal":"Advanced Energy Materials","year":2026,"doi":"10.1002/aenm.71009"},{"title":"Nanocages Coupling with Carbides Quantum Dots for Efficient Hydrogen Evolution","journal":"Nano Letters","year":2025,"doi":"10.1021/acs.nanolett.5c05208"}],"project":{"topic":"Fe-N/C氧还原催化剂中活性氧清除位点的构建及其稳定性增强机制研究","start":2025,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"贵州大学","name":"刘其斌","recent":"氧化石墨烯与压电陶瓷复合材料的生物相容性","papers":[{"title":"Microstructure and Biocompatibility of Graphene Oxide/BCZT Composite Ceramics via Fast Hot-Pressed Sintering","journal":"Coatings","year":2024,"doi":"10.3390/coatings14060689"}]},
    {"school":"广西大学","name":"潘道成","recent":"荧光指纹标记材料","papers":[{"title":"Highly robust fingerprint fluorescent labels based on room-temperature synthesized Eu:CaMoO 4 nanocrystals for long-term preservation and identification under harsh-conditions","journal":"New Journal of Chemistry","year":2026,"doi":"10.1039/d6nj01240j"}]},
    {"school":"西北大学","name":"魏洪秋","recent":"高韧性可打印共晶凝胶网络设计","papers":[{"title":"Designing Tough, Printable, and Adaptable Eutectogels with Multinetworks via Synergy of Rapid Orthogonal Photopolymerizations and Solvent Effect in Seconds","journal":"CCS Chemistry","year":2024,"doi":"10.31635/ccschem.023.202302846"}]},
    {"school":"南昌大学","name":"陈伟凡","recent":"镧改性纳米晶材料","papers":[{"title":"La-modified nanocrystalline Cu4(NO3)2(OH)6 for highly selective CO2 reduction into CH 4 under near-infrared light illumination","journal":"Chemical Communications","year":2026,"doi":"10.1039/d6cc00549g"}]},
    {"school":"江南大学","name":"陈明清","recent":"高强度共晶凝胶纤维仿生纺丝","papers":[{"title":"Biomimetic Spinning of Strong and Hyperstable Eutectogel Fibers for Multifunctional Ionotronics","journal":"ACS Applied Polymer Materials","year":2025,"doi":"10.1021/acsapm.4c03999"}]},
    {"school":"南京工业大学","name":"陆春华","recent":"等离激元镍与上转换纳米薄膜","papers":[{"title":"Integrated Seamless Non-Noble Plasmonic Ni-Upconversion Nanofilm for Stable and Enhanced Fluorescence Performance","journal":"Materials","year":2025,"doi":"10.3390/ma18173995"}]},
    {"school":"浙江工业大学","name":"张群莉","recent":"焊接保护气体与激光熔覆合金涂层氮化","papers":[{"title":"Effect of gas nitriding on microhardness and microstructure of laser cladding iron-based alloy coating","journal":"Journal of Laser Applications","year":2025,"doi":"10.2351/7.0001749"},{"title":"Investigating the Influence Mechanism of Different Shielding Gas Types on Arc Characteristics and Weld Quality in TA2 Laser–Arc Hybrid Welding","journal":"Metals","year":2024,"doi":"10.3390/met14080946"}]},
    {"school":"景德镇陶瓷大学","name":"包启富","recent":"建窑油滴釉晶斑形成与晶体材料低温快烧","papers":[{"title":"Formation Mechanism of Crystal Spots in Jian Kiln Oil-Spot Glaze Revealed by Simulation Experiments","journal":"Applied Sciences","year":2024,"doi":"10.3390/app142210210"},{"title":"Low-Temperature Fast Firing Preparation of Zn2TiO4 Crystalline Photovoltaic Glass Ink and Its Properties","journal":"Inorganics","year":2024,"doi":"10.3390/inorganics12060169"}]},
    {"school":"上海科技大学","name":"张洪题","recent":"硒化铟纳米片拉伸行为与氮化硅形貌力学","papers":[{"title":"Uniaxial Tensile Behavior of β-InSe Nanosheets: Thickness-Dependent Strength and Progressive Failure","journal":"Nanomaterials","year":2026,"doi":"10.3390/nano16211353"},{"title":"Mechanical Properties of Silicon Nitride in Different Morphologies: In Situ Experimental Analysis of Bulk and Whisker Structures","journal":"Materials","year":2024,"doi":"10.3390/ma17184549"}]},
    {"school":"中国科学院上海硅酸盐研究所","name":"张景贤","recent":"高韧性陶瓷制备与氮化硅浆料优化","papers":[{"title":"Preparation and Properties of High-Toughness AlMgB14 Material","journal":"Nanomaterials","year":2025,"doi":"10.3390/nano15100764"},{"title":"Preparation and optimization of silicon nitride slurries for digital light processing","journal":"International Journal of Applied Ceramic Technology","year":2024,"doi":"10.1111/ijac.14888"}]},
    {"school":"北京航空航天大学","name":"郭文启","recent":"热障涂层界面开裂与高温合金热等静压","papers":[{"title":"Mechanism of interfacial crack initiation in 3D TBCs and the influence of substrate curvature on failure behavior","journal":"Journal of the American Ceramic Society","year":2025,"doi":"10.1111/jace.20662"},{"title":"Effect of Hot Isostatic Pressing on Mechanical Properties of K417G Nickel-Based Superalloy","journal":"Crystals","year":2025,"doi":"10.3390/cryst15070643"}]},
    {"school":"天津大学","name":"何春雷","recent":"纳米切削中的非晶化与金刚石车削表面粗糙度","papers":[{"title":"Shear-induced amorphization of pure niobium during nano-cutting","journal":"Proceedings of the Royal Society A Mathematical Physical and Engineering Science","year":2026,"doi":"10.1098/rspa.2025.0506"},{"title":"Influence of Surface Pits on Roughness in Single-Point Diamond Turning of Particle-Reinforced Polymer Composites: A Theoretical and Experimental Study","journal":"Micromachines","year":2026,"doi":"10.3390/mi17080915"}]},
    {"school":"东北大学","name":"赵晓丽","recent":"钛基合金弹热效应与含铜中熵合金设计","papers":[{"title":"Cu‐Enhanced Medium‐Entropy TiZrCoCrMo Alloys: Balancing Superior Antibacterial and Osteogenic Properties for Orthopedic Implants","journal":"Rare Metals","year":2026,"doi":"10.1002/rar2.70114"},{"title":"Over 10 K elastocaloric effect in ω-phase-free TiZrNbSn alloy","journal":"Materials Research Letters","year":2025,"doi":"10.1080/21663831.2025.2556710"}]},
    {"school":"华东师范大学","name":"方俊锋","recent":"钙钛矿叠层光伏器件与反式太阳能电池","papers":[{"title":"Efficient Inverted Cs2AgBiBr6 Solar Cells through Crystallization Control","journal":"ACS Applied Energy Materials","year":2026,"doi":"10.1021/acsaem.5c03964"},{"title":"From Bottleneck to Breakthrough: A Materials-Interface Roadmap for Commercial Monolithic All-Perovskite Tandem Solar Cells","journal":"ACS Energy Letters","year":2025,"doi":"10.1021/acsenergylett.5c03339"}]},
    {"school":"南京大学","name":"杨玉荣","recent":"超晶格金属绝缘体转变与声子动力学模拟","papers":[{"title":"Phonon dynamics framework for large-scale atomistic simulation","journal":"Physical Review B","year":2026,"doi":"10.1103/dp1b-89d5"},{"title":"Metal-insulator transition of (SrIrO3)1/(NdNiO3)3 superlattice under strain","journal":"Physical Review B","year":2024,"doi":"10.1103/physrevb.109.054113"}]},
    {"school":"山东大学","name":"谭业邦","recent":"自黏附离子凝胶与支化嵌段聚醚合成","papers":[{"title":"Robust, Highly Extensible, and Conformally Self‐Adhesive Ionogels Enabled by Spiderweb‐Inspired Supramolecular Topology","journal":"Advanced Functional Materials","year":2026,"doi":"10.1002/adfm.78449"},{"title":"Synthesis and Properties of Novel Cardanol Branched Block Polyethers as Demulsifiers for Heavy Oil Emulsion","journal":"Energy &amp; Fuels","year":2025,"doi":"10.1021/acs.energyfuels.5c03864"}]},
    {"school":"武汉大学","name":"尹华意","recent":"氯化硅辅助煅烧回收锂","papers":[{"title":"SiCl4-Assisted Calcination Strategy for Lithium Recovery and Regeneration of Cathodes","journal":"ACS Sustainable Resource Management","year":2026,"doi":"10.1021/acssusresmgt.6c00219"}]},
    {"school":"重庆大学","name":"孙立东","recent":"限域空间超润湿表面与多孔金属膜","papers":[{"title":"Porous metals for the next-generation membranes: From physical aspects to emerging applications","journal":"Applied Physics Reviews","year":2026,"doi":"10.1063/5.0319763"},{"title":"Superwetting Capillary Tubes: Surface Science under Confined Space","journal":"Langmuir","year":2024,"doi":"10.1021/acs.langmuir.3c04044"}]},
    {"school":"中国科学院宁波材料技术与工程研究所","name":"王军强","recent":"金属玻璃高通量开发与多层相变膜结晶动力学","papers":[{"title":"High‐Throughput Development of Advanced Metallic Glasses via Compositionally Graded Thin‐Film Combinatorial Strategy","journal":"Rare Metals","year":2026,"doi":"10.1002/rar2.70502"},{"title":"Crystallization kinetics of stacked phase-change films for multi-level storage","journal":"Materials Advances","year":2024,"doi":"10.1039/d4ma00416g"}]},
    {"school":"中国科学院长春应用化学研究所","name":"刘顺杰","recent":"生物基非异氰酸酯聚氨酯与聚醚酯碳酸酯多元醇","papers":[{"title":"Non‐Isocyanate Polyurethanes Derived From Commodity Biobased Isoprene via a Sustainable Synthesis Route","journal":"Macromolecular Chemistry and Physics","year":2026,"doi":"10.1002/macp.202500448"},{"title":"Unlocking Random Poly(ether-ester-carbonate) Polyols with Ultralow Molecular Weight","journal":"ACS Macro Letters","year":2026,"doi":"10.1021/acsmacrolett.6c00243"}]},
    {"school":"天津工业大学","name":"张一帆","recent":"多角度冲击损伤与三维机织预制体的实验及数值分析","papers":[{"title":"Compression After Multi‐Angle Low‐Velocity Impact Damage Mechanisms of Concave 3D Angle‐Interlock Woven Composite","journal":"Polymer Composites","year":2026,"doi":"10.1002/pc.71526"},{"title":"Experimental characterization and numerical analysis of 3D woven preforms torsional deformation","journal":"Polymer Composites","year":2024,"doi":"10.1002/pc.29118"}]},
    {"school":"东北林业大学","name":"崔新婕","recent":"柚木提取物涂层与木材静曲性能预测","papers":[{"title":"Prediction of static bending properties of an Acacia hybrid and four commercially important species planted in northern Vietnam","journal":"Wood Material Science &amp; Engineering","year":2026,"doi":"10.1080/17480272.2026.2779312"},{"title":"Natural extractive coatings from teak: impact of solvent type on the UV protection of wood surfaces","journal":"Wood Material Science &amp; Engineering","year":2025,"doi":"10.1080/17480272.2025.2550781"}]},
    {"school":"西南大学","name":"刘英帅","recent":"纳米组装稳定乳液与金纳米颗粒荧光探针","papers":[{"title":"Mn2+-Carboxymethyl Chitosan Nanoassembly-Stabilized Pickering Emulsion Adjuvant Enhances Pneumococcal Protein Subunit Vaccine Immunity","journal":"Molecular Pharmaceutics","year":2026,"doi":"10.1021/acs.molpharmaceut.6c00838"},{"title":"Rhodamine B/gold nanoparticles-coloaded UiO-66 as a novel probe for highly sensitive and dual-mode detection of Potato virus S in field samples","journal":"Frontiers in Microbiology","year":2026,"doi":"10.3389/fmicb.2026.1876426"}]},
    {"school":"青岛科技大学","name":"周现锋","recent":"超分子复合水凝胶与化学发光驱动的分子光开关","papers":[{"title":"Chemiluminescence-Powered DASA Photoswitching Enables Tumor-Activated Drug Release","journal":"ACS Macro Letters","year":2026,"doi":"10.1021/acsmacrolett.6c00062"},{"title":"Engineering Supramolecular Composite Hydrogels via “pH‐Induced Ureidopyimidinone (UPy) Tautomerization” Strategy","journal":"Advanced Functional Materials","year":2025,"doi":"10.1002/adfm.202505578"}]},
    {"school":"中北大学","name":"王建宏","recent":"氧化铝增强钴铬复合材料的选区激光熔化","papers":[{"title":"Fabrication of Al2O3/CoCr Metal-Matrix Composites by Selective Laser Melting: Microstructure, Mechanical Properties, Metal-Ceramic Bonding and Biocompatibility for Dental Restorations","journal":"Materials","year":2026,"doi":"10.3390/ma19245330"},{"title":"Study on SLM Forming Parameters of Al2O3/CoCr Metal Matrix Composites","journal":"Coatings","year":2025,"doi":"10.3390/coatings15091015"}]},
    {"school":"长春理工大学","name":"米晓云","recent":"发光材料能量转移与铒离子多光子上转换","papers":[{"title":"Controlling Er3+ multiphoton upconversion by synergistically regulating energy transfer and cross-relaxation for optical anti-counterfeiting","journal":"Physical Chemistry Chemical Physics","year":2025,"doi":"10.1039/d5cp02682b"},{"title":"Luminescence performance and energy transfer mechanism investigation of RE 3+ (Eu 3+ /Tb 3+ /Ce 3+ )-doped Y 2 O 3 phosphors","journal":"CrystEngComm","year":2024,"doi":"10.1039/d3ce01044a"}]},
    {"school":"中国科学院半导体研究所","name":"牛智川","recent":"双光子干涉与共振荧光中的多光子动力学","papers":[{"title":"Hidden multiphoton dynamics in the Heitler regime of resonance fluorescence","journal":"Physical Review Research","year":2026,"doi":"10.1103/hgzx-twpk"},{"title":"Two-photon interference between an independent laser and single photons with ultralong coherence time","journal":"Physical Review Research","year":2025,"doi":"10.1103/qsyr-ddw4"}]},
    {"school":"中国科学院深圳先进技术研究院","name":"李伟民","recent":"宽带隙钙钛矿的相分离抑制与载流子提取","papers":[{"title":"Suppressing Phase Segregation and Optimizing Interface Carrier Extraction in High‐Efficiency Wide Bandgap Perovskite Solar Cells","journal":"Advanced Functional Materials","year":2026,"doi":"10.1002/adfm.202529991"}]},
    {"name":"王海丰","school":"西北工业大学","recent":"钢回火组织调控与低温力学性能","papers":[{"title":"Nitrogen and Recrystallization Effects in 316LN Steel: Microstructure Evolution and Cryogenic Deformation","journal":"steel research international","year":2026,"doi":"10.1002/srin.70802"},{"title":"The Influence of Tempering Parameters on the Microstructure, Mechanical Property, and the Corresponding Strengthening Mechanism of Metastable 301 Austenitic Stainless Steel","journal":"steel research international","year":2024,"doi":"10.1002/srin.202300674"}]},
    {"name":"史晓东","school":"海南大学","recent":"碳化物量子点与纳米笼耦合析氢","papers":[{"title":"Nanocages Coupling with Carbides Quantum Dots for Efficient Hydrogen Evolution","journal":"Nano Letters","year":2025,"doi":"10.1021/acs.nanolett.5c05208"}]},
    {"name":"施冬健","school":"江南大学","recent":"高强度共晶凝胶纤维仿生纺丝","papers":[{"title":"Biomimetic Spinning of Strong and Hyperstable Eutectogel Fibers for Multifunctional Ionotronics","journal":"ACS Applied Polymer Materials","year":2025,"doi":"10.1021/acsapm.4c03999"}]},
    {"name":"王献红","school":"中国科学院长春应用化学研究所","recent":"生物基非异氰酸酯聚氨酯与聚碳酸酯多元醇","papers":[{"title":"Non‐Isocyanate Polyurethanes Derived From Commodity Biobased Isoprene via a Sustainable Synthesis Route","journal":"Macromolecular Chemistry and Physics","year":2026,"doi":"10.1002/macp.202500448"},{"title":"Unlocking Random Poly(ether-ester-carbonate) Polyols with Ultralow Molecular Weight","journal":"ACS Macro Letters","year":2026,"doi":"10.1021/acsmacrolett.6c00243"}]},
    {"school":"天津大学","name":"张翔","project":{"topic":"高强高导连续石墨烯网络/铜复合微细丝的高效制备与组织调控机制","start":2026,"end":2029,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"天津大学","name":"赵冬冬","project":{"topic":"铝基复合材料组织与性能调控","start":2025,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"天津大学","name":"康建立","project":{"topic":"纳米多孔高熵合金自氧化晶型遗传转化机制及其储能机理","start":2021,"end":2024,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"同济大学","name":"李晨","project":{"topic":"硅铝酸钙质固废中玻璃相碳化反应的分子-纳米结构演变与表面反应机理","start":2026,"end":2029,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"华东师范大学","name":"王媛媛","project":{"topic":"基于酸性生物基离子液体预处理的木质素高效催化醇解制芳烃的研究","start":2021,"end":2024,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"华中科技大学","name":"李渊","project":{"topic":"大面积二维材料生长动力学研究","start":2021,"end":2026,"fund":"国家重点研发计划","checkedAt":"2026-12-23"}},
    {"school":"湖南大学","name":"李东","project":{"topic":"双极性二维材料可控制备与可重构器件应用研究","start":2024,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"北京科技大学","name":"蒋虽合","project":{"topic":"新型共格析出强化超高强度钢的塑韧化机制研究","start":2020,"end":2023,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"北京工业大学","name":"潘瑞","project":{"topic":"基于飞秒激光脉冲序列的蓝宝石/金属连接机理及接头强度","start":2023,"end":2026,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"华东理工大学","name":"曹辉亮","project":{"topic":"基于“蛋白吸附”调控的钛表面抗菌功能化及机制","start":2023,"end":2026,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"合肥工业大学","name":"李萍","project":{"topic":"钛合金超声辅助闭塞式旋转梯度挤压超细晶梯度组织调控机理研究","start":2020,"end":2023,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"太原理工大学","name":"王利飞","project":{"topic":"剪切应变诱导镁合金初始孪晶取向二次调控机理","start":2024,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"太原理工大学","name":"王文先","project":{"topic":"殷瓦钢双尖角磁控振荡等离子弧焊接及其应力变形一体化调控机理研究","start":2023,"end":2026,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"中国石油大学（华东）","name":"张大磊","project":{"topic":"含杂质超临界CO2流体中海底管道焊接区域的腐蚀特性与多场耦合模型","start":2026,"end":2029,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"暨南大学","name":"陈金铸","project":{"topic":"生物质基多步串联催化体系的高效构建及其绿色合成γ-戊内酯的研究","start":2021,"end":2024,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"海南大学","name":"董岩","project":{"topic":"低铂/拓扑碳缺陷复合材料的构筑及其氧还原性能研究","start":2024,"end":2026,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"海南大学","name":"王敏","project":{"topic":"Ni3N/Mo2N超晶格的制备及其高效电催化析氢性能研究","start":2024,"end":2026,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"贵州大学","name":"邵姣婧","project":{"topic":"粘土基二维纳米通道功能化隔膜的可控构筑及高性能锂硫电池的构建","start":2020,"end":2023,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"贵州大学","name":"何敏","project":{"topic":"功能化大分子抗氧剂抑制聚酰胺分子链断裂机制研究","start":2022,"end":2025,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"贵州大学","name":"黄润","project":{"topic":"水浸-真空碳热还原联合处理含锌电炉粉尘资源化利用基础研究","start":2021,"end":2024,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"贵州大学","name":"兰苑培","project":{"topic":"氧化铈/氮化碳基催化剂构筑及光-化学催化降解铝酸钠溶液中有机物的强化机制","start":2022,"end":2025,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"贵州大学","name":"王林珠","project":{"topic":"稀土特殊钢中夹杂物及组织的调控","start":2021,"end":2024,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"新疆大学","name":"吴钊峰","project":{"topic":"面向肉品鲜度检测的COFs@碳复合物的气敏构效关系研究","start":2026,"end":2029,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"福州大学","name":"温翠莲","project":{"topic":"多元过渡金属d轨道协同表面官能团调控高熵MXene光转换性能机制研究","start":2026,"end":2029,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"福州大学","name":"萨百晟","project":{"topic":"新型光电/光热气材料跨尺度计算与构效关系","start":2022,"end":2025,"fund":"国家重点研发计划","checkedAt":"2026-12-23"}},
    {"school":"江南大学","name":"孙冠卿","project":{"topic":"胶体颗粒在弯曲界面的排列研究","start":2020,"end":2023,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"武汉科技大学","name":"高标","project":{"topic":"类蚁巢状多孔微米硅的设计合成及自体积适应的储锂性能","start":2020,"end":2023,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"浙江工业大学","name":"夏阳","project":{"topic":"高镍层状正极材料的体/表界面结构调控及稳定化机理研究","start":2023,"end":2026,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"浙江工业大学","name":"谭大鹏","project":{"topic":"三相颗粒流跨尺度多物理场建模与动态调控方法","start":2022,"end":2025,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"西南大学","name":"胡卫华","project":{"topic":"基于界面结构增强的高灵敏、无标记OIRD免疫微阵列芯片","start":2021,"end":2024,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"中北大学","name":"刘瑶","project":{"topic":"高频电磁超声导波时间反转检测方法研究","start":2022,"end":2024,"fund":"国家重点研发计划","checkedAt":"2026-12-23"}},
    {"school":"河南科技大学","name":"杨茜","project":{"topic":"低维碳/碳复合材料微米颗粒侵蚀理论与实验研究","start":2022,"end":2024,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}},
    {"school":"西安理工大学","name":"邹军涛","project":{"topic":"基于多场协同调控锡铅青铜/钢界面组织及其增强机理研究","start":2024,"end":2027,"fund":"国家自然科学基金","checkedAt":"2026-12-23"}}
  ];
  const seen = new Set();
  function applyRecord({school,name,papers,...fields},isNew) {
    const id = school + '|' + name;
    const people = data.schoolExtra[school]?.mentors;
    const person = people?.find(m => m.name === name);
    if (!people || seen.has(id) || (isNew ? person : !person || person.papers)) {
      throw Error('导师归属、姓名或论文记录冲突 ' + id);
    }
    seen.add(id);
    const record = person || {name,checkedAt,facultyAddedAt:checkedAt};
    Object.assign(record,fields);
    if (papers) {
      record.researchAt = checkedAt;
      record.papers = papers.map(p => ({...p,url:'https://doi.org/' + p.doi}));
    }
    if (isNew) people.push(record);
  }
  profiles.forEach(row => applyRecord(row,true));
  studies.forEach(row => applyRecord(row,false));
  data.mentorUpdatedAt = checkedAt;
})();
