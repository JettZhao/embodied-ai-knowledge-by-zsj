/**
 * 英文缩写浮窗深度拓展层（v1.7）
 * 为 ACRONYM_DICT 中的全部英文缩写补充 5 个结构化 PM 维度：
 * - stage / stageTone: 当前技术发展阶段（mature 成熟商用 | scaling 商用爬坡 | frontier 前沿突破 | standard 工程标配）
 * - mainstream: 当前行业主流方案 / 代表产品
 * - bottleneck: 当前核心瓶颈
 * - trend: 未来 1–3 年发展趋势
 * - pmDepth: 产品经理需要了解到的程度（掌握边界）
 */

window.ACRONYM_PROFILES = {
  // ===== 一、具身大模型与 AI 算法 =====
  "VLM": {
    stage: "2D 成熟商用 · 3D 空间推理爬坡期",
    stageTone: "scaling",
    mainstream: "云端 GPT-4o / Gemini / Qwen-VL；端侧 2B–7B 量化多模态模型",
    bottleneck: "缺精确 3D 尺度与 Affordance 物理直觉，长视频推理显存与延迟偏高，偶发空间幻觉",
    trend: "从 2D 图文理解走向原生 3D 空间表征、实时视频流理解，并与 VLA 底座深度合一",
    pmDepth: "【深度掌握】能权衡端侧 7B vs 云端大模型的延迟、成本与准确率边界，设计前置校验与异常兜底，无需手写模型源码"
  },
  "VLA": {
    stage: "快速爬坡期（半结构化商用 → 泛化突破）",
    stageTone: "frontier",
    mainstream: "VLM 主干 + Diffusion / Flow Matching 动作头（如 π0、GR00T、V3-0、ManualVLA）",
    bottleneck: "跨本体/跨相机迁移脆弱、高质量真机动作数据稀缺、黑盒出错难以局部打补丁",
    trend: "与世界模型融合、双频异步端侧化（<50ms）、形成“通用基座 + 场景 LoRA 插件”范式",
    pmDepth: "【深度掌握】必须懂输入输出频率、数据依赖与泛化边界，判断何时该用 VLA、何时用传统规划+确定性技能更稳"
  },
  "LLM": {
    stage: "高度成熟商用期",
    stageTone: "mature",
    mainstream: "云端旗舰推理模型（DeepSeek / Qwen / Claude / GPT）+ 端侧 3B–7B 轻量版",
    bottleneck: "缺乏物理空间接地（Grounding），直接生成长程动作序列易违反物理前置约束",
    trend: "在具身领域退居 System 2 慢思考规划与交互编排角色，与工具/技能调用（Skill Calling）深度结合",
    pmDepth: "【深度掌握】擅长设计 Prompt/记忆架构、端云路由降级、多 Agent 能力边界与体感延迟治理"
  },
  "WAM": {
    stage: "前沿工程验证期",
    stageTone: "frontier",
    mainstream: "潜空间世界动作模型（如至简动力 SimpleWAM、JEPA 思路）",
    bottleneck: "隐性物理属性（重量/摩擦/液体）难仅凭视觉反演，长时序推演仍存在物理漂移",
    trend: "跳过耗算力像素渲染、在紧致潜空间实现 <50ms 端侧实时物理预演与动作生成",
    pmDepth: "【重点关注】理解其“用无标签视频补齐真机数据短板”的战略价值及端侧推理耗时指标"
  },
  "VGM": {
    stage: "前沿突破期",
    stageTone: "frontier",
    mainstream: "基于人类操作视频后训练视频生成大模型，再提取三维动作轨迹（逐际动力 VGM 等）",
    bottleneck: "视频生成算力重、偶发穿模等物理幻觉，难以直接用于毫秒级高频闭环控制",
    trend: "优先用于离线合成数据增广与高层操作规划先验，逐步向轻量实时推演演进",
    pmDepth: "【理解原理】明白其作为“数据杠杆”如何降低昂贵真机遥操依赖即可"
  },
  "JEPA": {
    stage: "前沿学术与底座探索期",
    stageTone: "frontier",
    mainstream: "Meta V-JEPA 等潜空间自监督预测架构",
    bottleneck: "相比生成式视频直观度弱，工程端到端落地案例尚少",
    trend: "成为高能效端侧世界模型的主流基础架构思路之一",
    pmDepth: "【概念认知】知道它代表“不预测像素细节、只预测核心物理特征”的高效路线即可"
  },
  "RL": {
    stage: "运控高度成熟 · 精细操作爬坡期",
    stageTone: "mature",
    mainstream: "GPU 千环境并行仿真 PPO/SAC（Isaac Lab / MuJoCo）+ 模仿学习热启动 + 在线/离线 RL 对齐",
    bottleneck: "奖励函数调参门槛高（易 Reward Hacking）、柔性接触操作仿真 Sim2Real 差距大",
    trend: "从“纯仿真训行走”走向“SFT 冷启动 + RL 真机在线对齐”拉升作业节拍与自愈率",
    pmDepth: "【重点理解】无需推公式，但要懂它擅长突破人类演示上限、且极度依赖仿真保真度与评测指标定义"
  },
  "SFT": {
    stage: "成熟工程标配",
    stageTone: "standard",
    mainstream: "基于 50–200 条高质量真机遥操示教的 ACT / Diffusion Policy / VLA 微调",
    bottleneck: "强依赖演示员手势一致性，面对分布外偏移容易卡死且全量微调易遗忘旧技能",
    trend: "与 LoRA 插件化结合，并作为 RL 对齐前的冷启动步骤，追求小时级/分钟级收敛",
    pmDepth: "【重点掌握】直接关系新场景交付周期——需清楚数据质量规范与达标所需最小示教条数"
  },
  "LoRA": {
    stage: "高度成熟工程标配",
    stageTone: "mature",
    mainstream: "冻结大模型 99% 基座权重，外挂 <1% 低秩矩阵权重包适配单个客户/工位",
    bottleneck: "跨度极大的异构物理任务（如搬箱 vs 穿针）仅靠极小秩 LoRA 表达上限受限",
    trend: "支撑“单一具身底座 + Skill Store 轻量技能插件按需下载”的商业化核心基础设施",
    pmDepth: "【重点掌握】理解它如何解决多客户交付防遗忘与模型版本存储爆炸问题"
  },
  "FP8": {
    stage: "成熟端侧部署标配",
    stageTone: "mature",
    mainstream: "NVIDIA Hopper/Orin/Thor 生态 QAT 量化感知训练 + TensorRT FP8 推理",
    bottleneck: "连续精细动作坐标对数值舍入敏感，粗暴量化易引起厘米级抓取偏移",
    trend: "成为端侧 6B–14B 具身模型跑进 <50ms 实时红线的标准标配",
    pmDepth: "【概念+验收】不写量化算子，但必须把“量化前后真机黑盒成功率衰减 <1%”写进上线门禁"
  },
  "KV-Cache": {
    stage: "成熟推理优化标配",
    stageTone: "standard",
    mainstream: "端侧推理框架内置 KV-Cache 复用 + 长视频流滑窗/Token 裁剪压缩",
    bottleneck: "连续高清视频流导致显存线性膨胀，受限于机载芯片有限显存（如 64GB）",
    trend: "稀疏注意力与自适应关键帧压缩，支撑长周期跨分钟任务记忆",
    pmDepth: "【概念认知】知道它直接决定了机器人端侧“能记住多长历史画面且不卡顿”的上限"
  },

  // ===== 二、人机交互与调度编排 =====
  "HMI": {
    stage: "商服/消费核心竞争期",
    stageTone: "scaling",
    mainstream: "远场麦阵 + 端云融合语音 Agent + 视觉指向消解 + 头部视线/灯效/肢体同步输出",
    bottleneck: "近场电机齿轮噪声干扰拾音、多人嘈杂误触发物理动作、云端延迟造成语态割裂",
    trend: "向全双工自然打断、端侧原生多模态模型与长期个性化记忆演进",
    pmDepth: "【核心主场】PM 必须深度主导交互状态机、打断机制、体感延迟红线（<1.5s–2.8s）与异常安抚体验"
  },
  "ASR": {
    stage: "高度成熟商用期（具身近场抗噪仍在优化）",
    stageTone: "mature",
    mainstream: "端侧轻量化流式 ASR（离线低延迟）+ 云端大模型 ASR（强方言/抗噪兜底）",
    bottleneck: "机器人自身减速器高频啸叫、风扇噪声与远场多人重叠说话仍显著拉高词错率",
    trend: "软硬一体声学前端降噪 + 视觉唇动辅助多模态识别",
    pmDepth: "【深度掌握】明确端云切换策略、噪音环境验收词错率红线与麦克风硬件声学布局要求"
  },
  "TTS": {
    stage: "高度成熟商用期",
    stageTone: "mature",
    mainstream: "流式低延迟神经拟人 TTS（支持情绪语气、首包 <300ms）",
    bottleneck: "在机器人上如何与手臂动作、表情灯效精准时间轴同步不割裂",
    trend: "逐步被端到端 Speech-to-Speech 多模态交互融合，支持更自然的语气打断",
    pmDepth: "【深度掌握】定义不同场景人格语气（工业简洁播报 vs 康养温和陪伴）与首字延迟指标"
  },
  "AEC": {
    stage: "成熟标配（机器人结构声学适配关键）",
    stageTone: "standard",
    mainstream: "硬件参考回路 + 自适应滤波 + 神经网络残余回声抑制",
    bottleneck: "机身外壳共振与大音量播报非线性失真易导致回声消除不净、无法打断",
    trend: "与波束成形、电机噪声抑制联合端到端训练",
    pmDepth: "【产品验收】把“大音量播报中 3 米外随时语音打断成功率”纳入真机交互验收红线"
  },
  "BT": {
    stage: "工业级高度成熟标配",
    stageTone: "mature",
    mainstream: "BehaviorTree.CPP / ROS2 Nav2 / 可视化低代码技能编排台（Skill Studio）",
    bottleneck: "面对极度开放长尾环境，纯手工画分支会陷入组合爆炸",
    trend: "与 LLM/VLA 深度融合：大模型动态生成或调用行为树子树，兼顾泛化与可控",
    pmDepth: "【核心主场】设计低代码技能编排台、异常重试与兜底分支的核心产品抽象模型"
  },
  "FSM": {
    stage: "工业级高度成熟标配",
    stageTone: "mature",
    mainstream: "标准作业状态流转（待机 → 接单 → 作业 → 异常重试 → 熔断接管 → 补能）",
    bottleneck: "状态过多时跳转关系呈网状难以维护，复杂任务逐步向行为树升级",
    trend: "作为系统级运行态与安全模式（正常/降级/急停/接管）的最高层硬状态管理",
    pmDepth: "【核心主场】写 PRD 时必须用清晰状态机穷举所有异常跳转边界，杜绝机器人卡死"
  },

  // ===== 三、运控、规划与感知 =====
  "WBC": {
    stage: "快速成熟期（从模型优化迈向学习型基础模型）",
    stageTone: "scaling",
    mainstream: "传统 MPC+QP-WBC 与学习型全身控制基础模型（RL-WBC / WBT）并行演进",
    bottleneck: "未知偏心重物抓取瞬间质心突变易失稳；上下肢耦合精细操作晃动放大",
    trend: "统一全身移动操作基础模型（Loco-manipulation WBT），实现抗干扰与柔顺作业兼得",
    pmDepth: "【接口与验收】不推导动力学方程，但需定义清楚“最大抗推能力、负重稳定率、防摔红线与 Skill 调用契约”"
  },
  "MPC": {
    stage: "工业与学术成熟方案",
    stageTone: "mature",
    mainstream: "线性/非线性 MPC 实时滚动优化未来几百毫秒质心与落脚轨迹",
    bottleneck: "高度依赖精确动力学模型，遇到突发地面打滑或未知碰撞时鲁棒性不如 RL",
    trend: "与学习型策略混合使用（RL 管抗扰步态、MPC 管精确约束跟踪）",
    pmDepth: "【概念理解】明白它代表“可解释、精确但怕未知扰动”的传统模型控制路线即可"
  },
  "ZMP": {
    stage: "机器人学经典成熟理论",
    stageTone: "standard",
    mainstream: "双足平衡控制底层物理判据（确保受力平衡点落在双脚支撑多边形内）",
    bottleneck: "极端动态跑跳或单脚点足高速机动中需扩展至更广义角动量/质心控制",
    trend: "已内化为小脑运控安全边界与防摔校验的基础物理常识",
    pmDepth: "【常识理解】理解双足为何对偏心重物与重心高度极度敏感，从而合理规划负载与构型选型"
  },
  "IK": {
    stage: "高度成熟工程标配",
    stageTone: "standard",
    mainstream: "解析法/雅可比数值迭代 + GPU 并行轨迹优化（MoveIt / cuRobo）",
    bottleneck: "高自由度双臂避障与奇异点附近易求解失败或剧烈甩臂",
    trend: "GPU 毫秒级批量求解 + 神经先验加速，与 VLA 形成“远距规划 + 近距学习”互补",
    pmDepth: "【边界认知】明确机械臂物理工作包络与奇异死区，售前勘场提前规避够不到的工位布局"
  },
  "SLAM": {
    stage: "高度成熟商用期",
    stageTone: "mature",
    mainstream: "3D LiDAR-Inertial-Visual 多传感紧耦合 SLAM（大厂标配）与低成本纯视觉 V-SLAM",
    bottleneck: "强反光玻璃幕墙、长相似度走廊、货堆剧烈变动仓库易漂移丢定位",
    trend: "从纯几何点云升级为“3D 语义场景图 + 3DGS 实时重建”，直接服务大模型空间推理",
    pmDepth: "【场景验收】懂不同环境对雷达/视觉方案的选型影响，把重定位耗时与定位漂移写入勘场与验收标准"
  },
  "V-SLAM": {
    stage: "成熟商用期（受光照纹理制约）",
    stageTone: "mature",
    mainstream: "多目视觉 + IMU 紧耦合定位（如消费级扫地机、室内轻量机器人主流）",
    bottleneck: "暗光、纯白墙面与足式行走高频颠簸易丢失视觉特征点",
    trend: "结合深度学习特征匹配与轻量地标码辅助，在低 BOM 下逼近激光雷达稳定性",
    pmDepth: "【成本权衡】评估场景是否允许省掉昂贵激光雷达、改用纯视觉降本"
  },
  "RGB-D": {
    stage: "成熟标配（透明/反光短板明显）",
    stageTone: "standard",
    mainstream: "主动双目立体（RealSense / 奥比中光等）、结构光与 ToF 深度相机",
    bottleneck: "透明玻璃瓶、亮面金属、纯黑吸光件易出现深度空洞，户外强光衰减严重",
    trend: "结合神经立体匹配与深度补全大模型，显著修复透明反光物体 3D 点云",
    pmDepth: "【场景避坑】售前勘场必须核查客户 SKU 透明/反光比例，必要时靠百元漫射补光低成本提效"
  },
  "LiDAR": {
    stage: "高度成熟且快速降本期",
    stageTone: "mature",
    mainstream: "半固态/纯固态 3D 激光雷达（得益于智驾产业链，价格已从数万打到千元级）",
    bottleneck: "大角度近距盲区、雨雾粉尘干扰及头部安装体积与功耗限制",
    trend: "全固态微型广角雷达（如半球形补盲雷达）成为商用人形与轮臂标配",
    pmDepth: "【BOM 权衡】依托车规降本红利，B 端商用场景优先配雷达换取暗光与大空间极致稳健"
  },
  "IMU": {
    stage: "高度成熟标配",
    stageTone: "standard",
    mainstream: "MEMS 工业级 6 轴/9 轴高频 IMU（500–1000Hz）",
    bottleneck: "单独积分必漂移，且关节高频冲击震动会放大加速度计噪音",
    trend: "与编码器融合 EKF 及学习型状态估计器深度配合，消费级成本做出战术级稳态",
    pmDepth: "【常识认知】理解它是机器人平衡的“内耳”，安装位置必须靠近质心且做好防震固定"
  },
  "EKF": {
    stage: "高度成熟标配",
    stageTone: "standard",
    mainstream: "IMU + 腿部里程计扩展卡尔曼滤波（500–1000Hz 运行）",
    bottleneck: "极端湿滑打滑或松软地毯下易发散漂移",
    trend: "结合学习型打滑/速度估计器，增强非结构化松软地面鲁棒性",
    pmDepth: "【常识认知】知道它是底层状态估计底座，排查无故摔倒/漂移时能听懂研发定位"
  },
  "3DGS": {
    stage: "爆发式落地期（Real2Sim 核心利器）",
    stageTone: "scaling",
    mainstream: "手机/真机环拍视频几分钟重建照片级可交互 3D 场景资产",
    bottleneck: "原生只有视觉外观、缺少碰撞网格与质量/摩擦等物理属性",
    trend: "3DGS + 物理网格重建 + VLM 自动赋物理属性，彻底自动化 Real2Sim2Real 资产管线",
    pmDepth: "【工具链思维】极大压缩“把每个新客户工厂搬进仿真测试”的周期与美术成本，是数据工具链 PM 重点关注技术"
  },

  // ===== 四、硬件、机电与通信安全 =====
  "DoF": {
    stage: "构型收敛博弈期",
    stageTone: "scaling",
    mainstream: "全尺寸人形 28–44 DoF；轮式双臂 16–22 DoF；消费级小人形 18–22 DoF",
    bottleneck: "每多 1 个自由度就多一套电机/减速/驱动/线束，BOM、自重与故障率非线性上升",
    trend: "商用场景做减法（只保留必要 DoF 换高可靠低成本），通用研发向高自由度灵巧手延伸",
    pmDepth: "【产品定义】定义整机规格书时，每一处自由度增减都要拿真实场景工作包络与 BOM 算账"
  },
  "QDD": {
    stage: "动态足式成熟主流",
    stageTone: "mature",
    mainstream: "高扭矩密度无框电机 + 低减速比（6–12:1）行星减速器一体化关节",
    bottleneck: "持续大负载静止支撑易发热耗电（无机械自锁）",
    trend: "结合国产磁钢与驱控一体集成持续降本，稳居足式下肢动态关节主流",
    pmDepth: "【选型认知】知道它为何耐摔且适合下肢抗冲击，与上肢高精度谐波形成明确分工"
  },
  "FOC": {
    stage: "高度成熟底层标配",
    stageTone: "standard",
    mainstream: "20kHz 磁场定向电流环控制，集成于一体化关节内置驱动板",
    bottleneck: "批量生产中标定离散会导致同款机器出力手感不一致",
    trend: "向更低噪音、更高能效与无传感器电流力控补偿演进",
    pmDepth: "【产线意识】把关节标定一致性纳入出厂质检标准，不需懂底层电机数学推导"
  },
  "BOM": {
    stage: "快速下探爬坡期（决定商业化放量临界点）",
    stageTone: "scaling",
    mainstream: "关节执行器占 ~50%+，灵巧手/传感/算力合计占 ~35%，正借车规与国产供应链迅速降本",
    bottleneck: "五指灵巧手、六维力传感器、高精度丝杠与旗舰算力板价格仍偏高",
    trend: "千台→万台规模效应下，全尺寸通用整机价格向 10–15 万乃至数万元消费级下探",
    pmDepth: "【核心掌握】PM 必须背熟整机 BOM 占比结构，任何产品功能加料都要直接换算回 ROI 回本周期"
  },
  "DFM": {
    stage: "实验室样机迈向量产的关键跨越",
    stageTone: "scaling",
    mainstream: "减少异形 CNC 件、转向压铸/注塑开模与模块化快拆设计",
    bottleneck: "小批量（百台级）开模摊销贵，大批量又受限于设计定型节奏",
    trend: "借鉴车规与消费电子（如追觅/理想系）制造纪律，实现千台级高直通率量产",
    pmDepth: "【硬件协同】在立项评审中代表售后与交付提需求：核心易损模组必须支持现场 15 分钟快拆"
  },
  "MTBF": {
    stage: "决定“Demo 态 → 部署态”生死线",
    stageTone: "scaling",
    mainstream: "工业机械臂可达数万小时；当前人形样机多在数百至数千小时爬坡",
    bottleneck: "关节穿轴线束折断、灵巧手过热、连接器松动与散热降频是最大杀手",
    trend: "通过 7×24h 产线烤机与预测性维护向工业级连续运行标准逼近",
    pmDepth: "【核心指标】签大 B 合同与做 RaaS 算账前，必须摸清真实 MTBF 与备件更换周期"
  },
  "TOPS": {
    stage: "端侧芯片代际跃升期",
    stageTone: "scaling",
    mainstream: "Jetson Orin（275 TOPS INT8）为主力，新一代 Thor（800–2000 TFLOPS）加速上机",
    bottleneck: "标称 TOPS ≠ 真实大模型帧率，实际往往卡在显存带宽（Memory-bound）与散热功耗",
    trend: "端侧异构算力提升 + 局域网共享边缘盒子（Edge Box）摊薄单机算力成本",
    pmDepth: "【防被参数忽悠】评估端侧方案不能只看 TOPS，必须看实测 VLA 端到端 P95 延迟与满载瓦数"
  },
  "STO": {
    stage: "工业与商业场景强制安全红线",
    stageTone: "standard",
    mainstream: "独立于 AI 主板与操作系统的硬件级安全力矩关断回路（<5ms 切断电机动力）",
    bottleneck: "双足人形直接断电会瞬间软倒砸地，需区分“急停软刹停”与“彻底断动力”分级策略",
    trend: "结合 ISO 功能安全双通道架构，成为进厂/进商场/进康养的必备准入基石",
    pmDepth: "【底线思维】做产品安全评审时坚持“AI 不可绝对信任，底线安全必须由独立硬件回路兜底”"
  },
  "BMS": {
    stage: "依托新能源车规高度成熟",
    stageTone: "mature",
    mainstream: "车规级智能电芯均衡、过温过流保护与 SOH 健康度云端上报",
    bottleneck: "足式机器人瞬时大电流放电倍率要求高、电池包空间异形受限",
    trend: "与机队排程联动，实现低电量波谷自动回充与热插拔不断电换电",
    pmDepth: "【运维产品】把电量阈值、充电排班与电池 SOH 衰减预警纳入机队运维监控看板"
  },

  // ===== 五、仿真、数据与开发工具链 =====
  "URDF": {
    stage: "机器人生态通用基础标准",
    stageTone: "standard",
    mainstream: "ROS 生态标准描述格式，配合 MJCF（MuJoCo）与 OpenUSD（Isaac）互通转换",
    bottleneck: "不支持闭链机构与复杂柔性接触描述，正逐步向 OpenUSD/MJCF 扩展",
    trend: "开源 URDF/USD 数字资产成为主机厂吸引全球开发者的第一张名片",
    pmDepth: "【生态意识】主导开发者生态时，确保新机型发布同步开源高质量标定过的 URDF/USD 模型"
  },
  "OpenUSD": {
    stage: "仿真资产统一标准加速普及期",
    stageTone: "scaling",
    mainstream: "NVIDIA Isaac Sim / Lab 核心资产格式，支持物理属性、材质与多团队协作",
    bottleneck: "高质量带铰接与物理属性的行业 3D 场景资产库仍严重不足",
    trend: "成为具身智能“数字孪生与仿真工厂”的事实工业标准格式",
    pmDepth: "【平台规划】规划仿真评测与工具链平台时，优先兼容 OpenUSD 生态减少重复造轮子"
  },
  "DR": {
    stage: "运控高度成熟 · 视觉操作持续演进",
    stageTone: "mature",
    mainstream: "动力学参数随机化 + 光照纹理扰动 + 课程学习自动调难",
    bottleneck: "范围设错会导致不收敛或动作过于保守，需结合现场 Bad Case 定向注入",
    trend: "由“专家拍脑袋调区间”走向“真实失败切片驱动的自动化对抗域随机化”",
    pmDepth: "【闭环思维】理解它是把现场失败转化为仿真回归用例的关键抓手"
  },
  "UMI": {
    stage: "快速普及降本期",
    stageTone: "scaling",
    mainstream: "几千元便携手持同构夹爪 + 腕部鱼眼相机 + 视觉惯性追踪",
    bottleneck: "人手灵活度高于机械臂关节限位，采出数据需严格过滤奇异不可达轨迹",
    trend: "与数采工厂、仿真合成共同构成高性价比多源数据金字塔",
    pmDepth: "【成本意识】规划数据产线时，善用 UMI 解决“真实千店千面环境进不去昂贵真机”的痛点"
  },
  "ROS2": {
    stage: "全球机器人软件生态绝对主流",
    stageTone: "mature",
    mainstream: "基于 DDS 的分布式通信框架，拥有海量开源导航/感知/规划功能包",
    bottleneck: "超高频 1kHz 硬实时底层控制与极简嵌入式部署上开销偏重",
    trend: "“底层自研轻量硬实时通信 + 上层无缝桥接 ROS2 开发者生态”成为主机厂标配",
    pmDepth: "【开发者生态】面向高校科研与 SI 集成商的产品必须做好 ROS2 兼容与开箱即用文档"
  },
  "SDK": {
    stage: "生态竞争核心抓手",
    stageTone: "mature",
    mainstream: "C++ / Python 轻量跨平台 SDK，明确划分“底层关节控制接口”与“上层任务技能接口”",
    bottleneck: "接口频繁破坏性变更、仿真与真机协议不一致、文档缺失最劝退开发者",
    trend: "追求“仿真 localhost 切真机 IP 一行代码无缝迁移”的极致开发者体验（DX）",
    pmDepth: "【核心主场】你过去靠 SDK/API 降交付周期 50% 的经验可直接平移：定义分层权限、版本兼容与上手时长指标"
  },
  "API": {
    stage: "高度成熟工程标配",
    stageTone: "standard",
    mainstream: "REST / gRPC / WebSocket 标准化业务与技能调用接口",
    bottleneck: "机器人物理任务耗时长且易中途失败，不能照搬传统同步短请求设计",
    trend: "面向具身的异步长任务状态回调、可取消、带结构化错误码的 Action API 标准",
    pmDepth: "【核心主场】设计清晰的高层能力接口，让不懂机器人的业务软件团队也能快速集成"
  },
  "TCR": {
    stage: "核心交付验收北极星指标",
    stageTone: "standard",
    mainstream: "端到端完整做好一次有效业务任务的真实成功率（区别于单步抓取率）",
    bottleneck: "长程 10 步任务哪怕每步 95%，连乘后整单 TCR 只有 60%（误差累积效应）",
    trend: "商用落地普遍以“连续 8 小时烤机 TCR ≥ 92%–95% + 异常安全兜底”作为验收红线",
    pmDepth: "【核心掌握】用 TCR 拆解每一步漏斗转化，是产品经理驱动算法迭代最硬的语言"
  },

  // ===== 六、商业交付、运维与经济账 =====
  "MES": {
    stage: "制造业成熟标配（碎片化严重）",
    stageTone: "mature",
    mainstream: "头部大厂自研/SAP/西门子/用友等，负责工单下发与产线良率追踪",
    bottleneck: "中小工厂老旧系统接口封闭、无文档，且内网隔离要求严苛",
    trend: "主机厂预置标准化协议连接器网关，压缩现场 IT 联调人天",
    pmDepth: "【B端交付】进工厂前必先摸清 MES 对接边界与甲乙方责任，避免交付周期被 IT 拖垮"
  },
  "PLC": {
    stage: "工业控制百年成熟基石",
    stageTone: "standard",
    mainstream: "西门子、三菱、汇川等工业硬控器，掌控机床门、传送带与安全光幕",
    bottleneck: "安全联锁时序严苛，握手信号一旦错乱可能引发夹具误关撞毁机械臂",
    trend: "通过标准 OPC-UA/Modbus/硬接线 IO 盒实现毫秒级安全联锁握手",
    pmDepth: "【工业场景】懂“机床开门→机器人上下料→撤出确认→关门”的标准联锁交互逻辑"
  },
  "OPC-UA": {
    stage: "现代工业互联主流标准",
    stageTone: "mature",
    mainstream: "跨平台、带加密鉴权的工业设备统一通信架构",
    bottleneck: "部分老旧机床仅支持串口 Modbus 或硬接线 IO，需边缘网关做协议转换",
    trend: "工业具身机器人接入智能工厂的标准首选协议",
    pmDepth: "【方案设计】规划工业交付网关时列为默认必选支持协议"
  },
  "HITL": {
    stage: "2026 商业化破局核心杠杆",
    stageTone: "scaling",
    mainstream: "95% 端侧自主 + 5% 超纲异常由后台坐席 1:N 远程接管脱困 + 接管轨迹回流训练",
    bottleneck: "若单机异常率偏高引发并发排队爆仓，或坐席操作门槛过高，将直接击穿毛利",
    trend: "把介入交互极度简化（80% 靠鼠标点选目标 5 秒脱困），把配比从 1:3 拉升至 1:10+",
    pmDepth: "【核心主场】直接复用坐席实时助手与工单调度经验，设计低延迟、低门槛、带数据回流的接管工作台"
  },
  "WebRTC": {
    stage: "高度成熟实时通信标配",
    stageTone: "mature",
    mainstream: "基于 UDP 的点对点超低延迟多路音视频与控制信令传输（目标 <150ms）",
    bottleneck: "弱网丢包与跨 AP 漫游抖动会导致远控画面卡顿、操作员过调撞机",
    trend: "动态码率自适应 + 局部感兴趣区域（ROI 编码）高清保真，极低带宽下依然跟手",
    pmDepth: "【体验指标】把远控端到端图传延迟红线（<150ms）与弱网降帧保控制策略写进需求"
  },
  "OTA": {
    stage: "车规成熟 · 具身机队规模化必过关",
    stageTone: "scaling",
    mainstream: "A/B 双分区防变砖 + 差分升级 + 1%→10%→全量金丝雀灰度发布 + 自动回滚",
    bottleneck: "大模型权重数 GB 吃带宽；同型号不同批次硬件微差可能引发部分机器升级退化",
    trend: "局域网边缘缓存分发 + 充电闲时静默升级 + 自动化健康自检闭环",
    pmDepth: "【核心主场】车规级 OTA 与灰度发版纪律是你的强迁移壁垒，直接决定千台机队运维生死"
  },
  "RNV": {
    stage: "商业化价值度量新标尺",
    stageTone: "scaling",
    mainstream: "逐际动力等提出的“机器人净值”：替代产出 + 增量价值 − 硬件折旧 − 运维陪护成本",
    bottleneck: "行业常刻意隐藏现场陪护工程师差旅与实施人力成本，导致账面 ROI 失真",
    trend: "成为客户决策与资本评估主机厂“真商业化 vs 伪需求”的第一硬指标",
    pmDepth: "【核心主场】任何场景立项与定价必须先跑通全口径 RNV 模型，算不清账坚决不做"
  },
  "ROI": {
    stage: "B 端买单第一硬门槛",
    stageTone: "standard",
    mainstream: "制造/仓储普遍要求 18–24 个月静态回本；高危特种可叠加安全止损价值放宽",
    bottleneck: "单机硬件售价高 + 运维配比低 + 有效稼动率不足共同拉长回本周期",
    trend: "靠 BOM 下探 + 1:10 远程运维 + 两/三班倒 24h 排班加速击穿 18 个月甜蜜点",
    pmDepth: "【核心主场】帮客户算清楚真金白银的回本账，是把一次性 POC 变成批量复购的关键"
  },
  "RaaS": {
    stage: "商业模式探索与放量期",
    stageTone: "scaling",
    mainstream: "按月订阅（对标人工月薪）或按完成件数/工时计费，常联合融资租赁缓解垫资",
    bottleneck: "前期硬件重资产垫资压力大，且一旦稼动率不达标亏损全由厂商兜底",
    trend: "成为中小 B 端（前置仓/药房/柔性小厂）降低首单门槛的主流切入模式",
    pmDepth: "【商业化】结合客户 Capex/Opex 预算偏好设计“低门槛试跑 → 规模买断/订阅”阶梯方案"
  },
  "SKU": {
    stage: "零售/物流具身核心攻坚维度",
    stageTone: "scaling",
    mainstream: "连锁药房/前置仓动辄 3,000–10,000+ 非标商品（盒/袋/瓶/软包/反光/异形）",
    bottleneck: "传统自动化吸盘/分拣机完全搞不定海量非标 SKU，而新品频繁上架考验数据闭环速度",
    trend: "靠通用 VLA 零样本覆盖 90% 高频 SKU + 极速建档微调工具链搞定剩余长尾",
    pmDepth: "【场景切入】先按二八法则切下 85%–90% 易抓高频 SKU 跑通闭环，极难异形件走拆单或 1:N 接管"
  },
  "CNC": {
    stage: "工业具身率先规模落地标杆场景",
    stageTone: "mature",
    mainstream: "轮式双臂/复合构型（如至简 i7 Pro）切入多品种小批量机加车间两/三班倒上下料",
    bottleneck: "切削液油污反光、夹具毫米级装夹精度、换工件频繁需要低代码快速换线",
    trend: "从单机上下料走向整条柔性 CNC 产线多机协同与 MES 无人化闭环",
    pmDepth: "【标杆场景】存量人力痛点极真、回本清晰，核心产品抓手是“低代码 1 天快速换线工具链”"
  }
};

/**
 * 为尚未单独手写专题的通用/工程缩写提供精准分域的 5 维说明（保证 163 个缩写 100% 均有高质量 5 维拓展）
 */
window.getAcronymEnriched = function (key, baseInfo) {
  if (window.ACRONYM_PROFILES && window.ACRONYM_PROFILES[key]) {
    return Object.assign({}, baseInfo, window.ACRONYM_PROFILES[key]);
  }

  // Domain-accurate structured profiles by category
  const aiModelSet = new Set(["AI", "AGI", "CoT", "PPO", "SAC", "BC", "ACT", "QAT", "FP16", "INT8", "INT4", "ONNX", "TRT", "OCR"]);
  const hmiSet = new Set(["NLU", "NLP", "WER", "TTFT", "TDOA", "DAG", "COSA"]);
  const ctrlSet = new Set(["WBT", "QP", "CoM", "FK", "OMPL", "RRT", "CHOMP", "TEB", "RGB", "ToF", "6D", "3D", "2D", "HDR"]);
  const hwSet = new Set(["DFA", "MTTR", "DOA", "IP", "GPU", "NPU", "CPU", "SoC", "MCU", "RT-Linux", "TFLOPS", "TDP", "CAN-FD", "EMI", "EMC", "SOH", "PTP", "PPS", "MIPI", "USB", "EEPROM", "LED"]);
  const simDataSet = new Set(["MJCF", "CAD", "ALOHA", "RLDS", "DVC", "FPS", "DDS", "gRPC", "REST", "OS", "CI/CD", "PR", "ISO", "CE", "CCC", "UL", "FMEA"]);
  const bizSet = new Set(["WMS", "OMS", "ERP", "POS", "IoT", "AGV", "AMR", "PCB", "UDP", "MQTT", "RTT", "CDN", "AP", "P95", "P99", "PMF", "POC", "SOP", "KPI", "SLA", "Capex", "Opex", "SaaS", "LTV", "CAC", "SI", "ISV", "GMV", "PM", "PRD", "MVP", "IPO", "B2B2C"]);

  if (aiModelSet.has(key)) {
    return Object.assign({}, baseInfo, {
      stage: "算法工程快速迭代期",
      stageTone: "scaling",
      mainstream: "已成为具身大模型训练、对齐或端侧推理加速链路中的常用核心组件",
      bottleneck: "端侧有限算力功耗下的精度、泛化与低延迟三角权衡",
      trend: "向更高数据效率、低比特端侧无损加速及多模态统一架构演进",
      pmDepth: "【理解边界与指标】无需手写算法代码，重点掌握该技术对准确率、延迟与训练成本的量化影响"
    });
  }
  if (hmiSet.has(key)) {
    return Object.assign({}, baseInfo, {
      stage: "成熟商用 · 具身场景深化期",
      stageTone: "mature",
      mainstream: "广泛用于智能座舱与具身交互系统的意图理解、编排与体验度量",
      bottleneck: "真实物理复杂噪音环境下的低延迟稳定性与误触发控制",
      trend: "与大模型 Agent 及物理技能调度深度融合，迈向全双工自然交互",
      pmDepth: "【深度掌握】直接对应交互体验验收指标与产品编排逻辑，PM 需能精准定义阈值与兜底策略"
    });
  }
  if (ctrlSet.has(key)) {
    return Object.assign({}, baseInfo, {
      stage: "机器人学成熟基础技术",
      stageTone: "standard",
      mainstream: "机器人运动规划、状态感知与三维空间几何计算的标准工程底座",
      bottleneck: "面对非结构化动态干扰、复杂反光或未知物理接触时存在建模边界",
      trend: "与神经网络先验和 GPU 并行计算结合，在保持安全确定性的同时提升泛化与速度",
      pmDepth: "【常识与接口认知】理解其物理含义与能力边界，能据此评估场景可行性并和算法团队对齐验收标准"
    });
  }
  if (hwSet.has(key)) {
    return Object.assign({}, baseInfo, {
      stage: "依托车规/工业链成熟演进",
      stageTone: "standard",
      mainstream: "直接复用新能源汽车、工业自动化与嵌入式电子成熟供应链与质量规范",
      bottleneck: "受限于人形机身紧凑体积、重量预算、散热通道与批量一致性成本",
      trend: "持续向高集成度域控化、国产替代降本与模块化快拆易维护方向收敛",
      pmDepth: "【规格与成本意识】懂它对整机 BOM、功耗续航、可靠性及认证准入的约束即可，无需画硬件原理图"
    });
  }
  if (simDataSet.has(key)) {
    return Object.assign({}, baseInfo, {
      stage: "具身研发数字产线关键标准",
      stageTone: "scaling",
      mainstream: "构成仿真建模、数据流转、自动化回归门禁与安全合规认证的工程基础设施",
      bottleneck: "跨团队工具链碎片化、标准不统一易导致数据资产无法沉淀复用",
      trend: "向统一开放格式（LeRobot/OpenUSD）、全自动 CI/CD 评测门禁与车规安全左移收敛",
      pmDepth: "【平台/工具链 PM 重点】关注吞吐效率、跨团队协作规范与上线质量红线，把研发能力沉淀成平台"
    });
  }
  return Object.assign({}, baseInfo, {
    stage: "B 端商业化与规模交付核心框架",
    stageTone: "mature",
    mainstream: "B 端大客户系统集成、现场运维 SLA 保障及商业价值算账的标准行业通用语",
    bottleneck: "客户现场非标差异大、长尾交付周期长及隐性运维成本难以精准核算",
    trend: "从一次性项目制 POC 向标准接口接入、高 1:N 运维比与可量化复购商业闭环演进",
    pmDepth: "【核心主场】PM 必须熟练驾驭这些商业、交付与运维指标，用客户老板听得懂的账本驱动成单与复购"
  });
};
