/**
 * 模块 01 · 核心名词白话词典 & 模块图解 SVG 生成器（v1.2）
 * - TERM_GLOSSARY：覆盖三视角 70 个模块中出现的所有专业名词，在右侧详情面板直接展示解释
 * - renderModuleVisual：为不同技术/业务模块渲染对应的结构化原理示意图（SVG 矢量图，零外链断图风险）
 *   注：如果某个模块后续在 arch-data.js 中配置了 imageUrl，将优先展示真实图片。
 */

window.TERM_GLOSSARY = {
  // ===== 视图 1：产品应用架构 =====
  "远场麦阵": "由多个麦克风按几何阵列排布，可在 3–5 米外抑制环境与电机噪声并锁定说话人方向。",
  "ASR/TTS": "自动语音识别（语音转文字）与语音合成（文字转拟人语音），是语音交互的输入输出基础。",
  "全双工打断": "机器人在播报或执行过程中，用户无需等它说完即可随时插话打断并切换新指令。",
  "声源定位": "利用声音到达不同麦克风的微秒级时间差，算出说话人在机器人哪个方位角，配合转头注视。",
  "指向指代消解": "把口语中的“那个/这里”结合手势指向和视觉物体检测，精准锁定物理世界里的具体目标。",

  "指令拆解": "把“帮我拿一瓶水并关门”这类高层模糊话语，拆成导航、识别、抓取、递送、关门等有序子步骤。",
  "任务图/行为树": "用树状/图状结构表达任务执行顺序、条件分支与失败重试逻辑，比纯代码更易可视化编排。",
  "物理常识推理": "理解“装满热水的杯子不能倒置”“抽屉要先拉出来才能取里面东西”等物理世界基本规律。",
  "前置条件校验": "执行某一步前先检查前提是否满足（如抓新物体前手是否空着、门是否已打开）。",

  "3D 场景记忆": "在三维空间里持久记录“杯子刚才放在茶几左上角”，跨房间、跨天依然记得物体位置。",
  "任务状态追踪": "实时记录多步长程任务已经做到哪一步、哪些已完成、哪些失败过，防止重复或漏做。",
  "失败反思": "动作失败后，结合视觉画面和错误码判断原因（如被挡住/抓滑了），生成新策略而非硬重试。",
  "死循环熔断": "同一子任务连续失败达到阈值（如 2 次）强制停止自主重试，转交人工或安全退出，防止耗光电量。",

  "TTS 语音反馈": "通过拟人化语气实时告知人类当前状态（如“正在取件，请稍候”），降低等待焦虑与安全担忧。",
  "视线注视": "机器人头部与摄像头随交互对象或目标物体自然转动，传递“我听到了/我将要去拿它”的意图。",
  "表情/灯效": "通过面部屏幕微表情或机身状态灯带，直观传达待机、作业中、求助或告警等系统状态。",
  "肢体动作同步": "把语音节奏与点头、指向、递物等手臂动作在时间轴上精准对齐，消除“嘴动完手才动”的割裂感。",

  "端侧小模型": "部署在机器人机身芯片上的轻量化模型（通常 2B–7B），断网可用且响应延迟压在 1–1.5 秒内。",
  "云端大模型": "部署在云端服务器的大参数模型，推理和泛化能力极强，用于处理端侧搞不定的复杂开放任务。",
  "超时熔断": "当云端接口耗时超过红线（如 2.5 秒）时主动切断等待，避免机器人原地僵直死机。",
  "离线降级": "弱网或断网时自动切回本地小模型与确定性规则技能，保障核心基础功能继续安全运行。",

  "Skill Registry": "原子技能注册中心，像应用商店清单一样登记机器人所有可用底层技能的名称、参数与错误码。",
  "行为树 BT": "Behavior Tree，游戏与机器人领域标准的模块化控制结构，擅长清晰表达条件、并行与兜底逻辑。",
  "状态机 FSM": "Finite State Machine，把任务拆成有限个明确状态及跳转条件，工业界最常用的高确定性编排方式。",
  "标准错误码": "底层执行失败时上报的统一结构化原因（如 E101_GRASP_EMPTY 空抓、E203_PATH_BLOCKED 路径受阻）。",

  "π0 / GR00T / V3-0": "当前具身行业代表性的视觉-语言-动作（VLA）基础模型，支持多任务泛化操作。",
  "Action Chunking": "动作分块预测：模型一次前向推理输出未来连续多步（如 16–50 步）动作，让机械臂丝滑不抖动。",
  "Diffusion / Flow Matching": "扩散模型与流匹配算法，擅长表达“左绕或右绕都行”的多模态连续动作分布，是精细操作主流。",

  "World Model": "世界模型：在内部学习物理规律，给定当前画面和准备做的动作，提前预测物理世界会怎么变化。",
  "Latent WAM": "潜空间世界动作模型，不在耗算力的像素级生成视频，而是在紧凑特征空间高速预测物理状态与动作。",
  "VGM 视频生成动作": "VideoGenMotion，利用人类操作视频微调视频生成模型，先生成操作视频再提取机器人动作轨迹。",
  "物理反演": "从视觉画面反推物体质量、重心、摩擦系数或铰接方向等不可见物理属性。",

  "A* / RRT*": "经典的全局路径搜索（A*）与高维机械臂随机树避障规划算法（RRT*），保证数学级无碰撞。",
  "OMPL / MoveIt": "开源机器人界最成熟的运动规划库（OMPL）与机械臂轨迹规划框架（MoveIt）。",
  "无碰撞轨迹优化": "在满足关节速度和加速度限制前提下，把生硬折线路径平滑为远离货架/机台的最优曲线。",
  "逆运动学 IK": "Inverse Kinematics，已知机械手末端想去的目标位置，反算出肩、肘、腕每个关节该转多少度。",

  "Guardrails": "安全护栏：独立于 AI 大脑之外的硬规则边界，任何越界、超速、超力矩指令一律在底层强行拦截。",
  "力矩/超时看门狗": "实时监控关节受力是否异常飙升或任务卡住超时，毫秒级触发保护停机防止撞坏设备。",
  "空抓检测": "抓取后通过夹爪闭合宽度或腕部重量变化立刻确认“到底抓没抓到”，避免空手跑完后续流程。",
  "状态异常上报": "将底层拦截事件连同传感器快照打包发给大脑反思模块或后台 1:N 运维坐席。",

  "Whole-Body Control": "全身运动控制（WBC），在 500–1000Hz 下把双腿、腰、双臂当成一个整体求解动力学平衡。",
  "MPC / QP 求解": "模型预测控制（MPC）与二次规划（QP），通过实时数学优化求解未来几百毫秒的最优关节力矩。",
  "质心 ZMP 平衡": "零力矩点（Zero Moment Point）保持在双脚支撑多边形内部，是双足机器人站稳不摔倒的物理核心。",
  "多任务优先级": "当多个控制目标冲突时，严格保证“防摔平衡 > 关节安全限位 > 手臂精准追踪”的先后次序。",

  "强化学习步态": "在仿真中让虚拟机器人摔倒数百万次，通过奖励函数自己学会稳健走路、上下楼和抗推搡。",
  "盲走抗干扰": "不依赖视觉，仅靠身体惯导和关节反馈就能在轻微高低不平、被踢一脚的情况下迅速稳住步态。",
  "高程图跨楼梯": "用深度相机把前方地面重建为 2.5D 高度网格图，提前计算每一步脚该抬多高、踩在哪。",
  "摔倒自恢复": "机器人意外倒地后，无需人工扶起，自主规划撑地、屈膝与起身动作重新恢复站立。",

  "Loco-manipulation": "全身移动操作：打破“走完停稳再伸手”的割裂，实现边走、边弯腰、边用双臂抓取或推拉重物。",
  "双臂避碰协调": "左右两只机械臂共享工作空间时实时防自碰撞，并在共同抬大件物体时保持内力同步。",
  "手内调整": "不用把物体放回桌面，仅靠手指配合在掌心内部微调物体朝向和抓握姿势。",
  "多指协同抓取": "协调拇指与其他手指施力，完成捏取细小零件、按压喷壶、握持工具等类人操作。",

  "阻抗/导纳控制": "通过算法给机械臂赋予“虚拟弹簧与阻尼”特性，碰到硬物时像人手一样柔和退让卸力。",
  "恒力擦拭/插拔": "在擦玻璃、打磨或精密插装中保持恒定接触压力，不因表面轻微起伏而压碎或悬空。",
  "防卡死柔顺": "轴孔插装存在毫米偏差时，靠柔顺力控顺着倒角自然滑入，而不是死顶把零件顶弯。",
  "碰撞卸力": "意外碰到人或障碍物瞬间立刻降低关节刚度卸力，将物理冲击伤害降到最低。",

  "RGB-D 点云": "彩色图（RGB）叠加每个像素的距离深度（Depth），还原出物体的三维空间点云坐标。",
  "实例分割": "在杂乱货架或料箱中精确抠出每一个独立物体的像素轮廓边界。",
  "6D 物体位姿": "同时确定物体在三维空间中的位置（X/Y/Z）和三维朝向旋转角（Roll/Pitch/Yaw）。",
  "腕部近景消遮挡": "在手腕末端装近景相机，解决抓取最后 10 厘米时手臂把头部视角挡死的难题。",

  "激光/视觉 SLAM": "同步定位与建图（Simultaneous Localization and Mapping），边走边画地图并算出自己精确坐标。",
  "全局建图": "首次进入新工厂或门店时扫描生成厘米级全局地图，供后续所有导航任务复用。",
  "动态行人避障": "区分固定墙体与移动行人/叉车，预测对方行进方向并提前平滑绕行礼让。",
  "重定位": "机器人断电重启或被人工搬动位置后，仅凭当前画面在几秒内重新认出自己在地图的哪一点。",

  "3D Scene Graph": "三维语义场景图：按“房间 → 货架 → 物体/门把手”层级组织的带语义空间关系图。",
  "对象级空间关系": "明确表达“水杯在桌子上、药盒在 A3 货架第二层左侧”等可被大模型直接推理的空间关系。",
  "可交互部件标注": "不仅认出“这是门/微波炉”，更精准标出“门把手、开关按钮”这些能动手操作的具体部位。",
  "语义检索": "允许大模型直接用自然语言查询“最近的空料箱在哪”，立刻返回对应三维坐标。",

  "EKF 滤波": "扩展卡尔曼滤波，高频融合多个有噪声的传感器信号，算出最平滑精准的真实物理状态。",
  "IMU + 编码器融合": "把陀螺仪/加速度计（测姿态）与关节编码器（测腿怎么动）融合解算机身实时速度与倾角。",
  "足底接触估计": "在毫秒级判断左右脚此刻是牢牢踩地还是悬空迈步，是双足动力学求解的关键输入。",
  "打滑检测": "检测到足端理论速度与机身实际移动不一致时，立刻判定地面打滑并触发防摔步态。",

  "腕部六维力矩": "安装在手腕处的精密传感器，同时测量 X/Y/Z 三个方向的推拉力与三个方向的旋转扭力。",
  "视触觉 GelSight": "指尖透明硅胶受压变形后由内部微型相机拍摄，可看清毫米级微纹理与三维接触力分布。",
  "柔性电子皮肤": "贴附在指腹或机身表面的柔性压阻/电容薄膜，赋予大面积接触感知与轻触防撞能力。",
  "滑移检测": "在物体刚要从指间滑落的毫秒瞬间捕捉高频微振动信号，立刻加大握力防掉落。",

  "全尺寸双足人形": {
    def: "身高约 160–180cm、30+ 主动自由度的拟人双足构型。",
    products: "逐际动力 Oli、宇树 H1 / G1、智元远征、Tesla Optimus",
    scene: "带楼梯、门槛、狭窄过道及多层货架等完全按人类尺度建造的复杂物理空间，以及科研与通用劳动探索。",
    why: "现实世界 99% 的建筑与工具都是按人体尺寸设计的；双足人形旨在“不改造人类物理环境”的前提下，追求终局的通用劳动力复用。"
  },
  "轮式双臂 / 升降躯干": {
    def: "轮式全向底盘 + 垂直升降柱 + 双臂操作构型，砍掉双足下肢自由度。",
    products: "至简动力 i7 Pro / iX、银河通用 Galbot G1、智元精灵 G1",
    scene: "3C/CNC 制造车间上下料、物流仓储分拣、24h 无人药房与即时零售前置仓等平地高负荷连续作业场景。",
    why: "双足下肢最贵、最耗电且存在摔倒砸伤风险；在平地场景改用轮式+升降柱，立刻换来高负载、长续航、零摔倒与当下可算清的商业 ROI。"
  },
  "模块化多形态": {
    def: "通过标准机电快换接口，让同一核心机身在点足、双足、轮足、双臂等形态间自由切换。",
    products: "逐际动力 TRON 1 / TRON 2、瑞士 ANYmal 轮足形态",
    scene: "高校具身/RL 科研、复杂户外/园区巡检，以及兼具“长距离平地高速滑行”与“跨台阶越障”需求的复合场景。",
    why: "单一固定构型无法同时满足“平地高效省电”与“非结构化地形越障”；模块化设计让研发与集成商一机多用、大幅压低硬件试错成本。"
  },
  "小尺寸低重心消费级": {
    def: "身高约 50–80cm、低重心轻量化的迷你人形或小型室内外移动交互本体。",
    products: "乐享科技（元点智能）M1“小迷你” / W-Bot、轻量教育陪伴小人形",
    scene: "家庭客厅看护、康养机构夜间安全巡护、幼儿园情绪与行为监测、泛 C 端情感陪伴与互动娱乐。",
    why: "全尺寸大人形摔倒可能砸伤老人小孩且动辄数十万元；缩小尺寸降低动能与 BOM，才能率先满足“本质安全 + 消费级可支付价格 + 批量交付”。"
  },

  "无框力矩电机": {
    def: "去掉传统外壳与轴承、直接嵌入关节壳体的高扭矩密度电机，是人形关节动力源。",
    products: "科尔摩根（Kollmorgen）、步科、昊志机电无框电机",
    scene: "人形机器人髋/膝/肩/肘等对体积与重量极度敏感的一体化旋转关节。",
    why: "传统有壳工业伺服电机太重太大，塞不进类人肢体空间；无框电机与减速器深度共壳集成，大幅减重并提升扭矩密度。"
  },
  "行星/谐波减速器": {
    def: "降低电机转速、放大输出扭矩的核心传动件；行星抗冲击强，谐波精度高体积小。",
    products: "绿的谐波、哈默纳科（谐波）、宇树/逐际自研行星准直驱模组",
    scene: "下肢腿部大冲击关节多用行星减速器；上肢手臂需要高精度定位多用谐波减速器。",
    why: "电机本身高转速低扭矩，必须靠减速器放大几十倍力气才能撑起几十公斤机身并稳定搬运重物。"
  },
  "行星滚柱丝杠": {
    def: "将电机旋转运动转化为超高推力直线运动的精密传动件，承载力极强且带自锁特性。",
    products: "Tesla Optimus 下肢/手部线性执行器、南京工艺/恒立液压丝杠方案",
    scene: "大负载直线推杆关节（膝盖、脚踝、腰部）及高握力灵巧手驱动。",
    why: "站立支撑和深蹲需要极大轴向推力，丝杠比旋转关节更易承受重压且断电不易下坠，但加工成本和抗侧向冲击难度更高。"
  },
  "QDD 准直驱": {
    def: "Quasi-Direct Drive（高扭矩密度电机 + 低减速比行星），具备极佳反驱柔顺性。",
    products: "MIT Cheetah 体系、宇树 Go2/H1、逐际动力 CL-1/TRON 系列下肢关节",
    scene: "双足奔跑、跳跃、楼梯冲击吸收及需要高频力控交互的动态运控场景。",
    why: "高减速比谐波减速器容易被落地冲击打崩齿且难以反驱；低减速比 QDD 像肌肉一样柔顺耐摔，直接用电流即可高精度控力。"
  },

  "五指灵巧手": {
    def: "仿照人手设计的 6–20+ 主动自由度末端，具备操作剪刀、拧瓶盖、按开关等人类工具的通用潜力。",
    products: "宇树 Dex5、因时灵巧手、Shadow Hand、Tesla Optimus 腱绳手",
    scene: "精密装配、实验室操作、家务整理、复杂工具使用等需要多指协同与手内调整的场景。",
    why: "人类工具大多针对五指抓握设计，二指夹爪无法同时完成“握住机身+食指扣动扳机”类复合动作，灵巧手是通用操作上限的必经之路。"
  },
  "二指工业夹爪": {
    def: "结构最简单皮实的平行两指/三指夹爪，夹持力稳、价格低、寿命极长。",
    products: "大寰 / 钧舵电动夹爪、Robotiq 2F-85、至简 / 银河通用标准工业夹爪",
    scene: "CNC 上下料、料箱搬运、3C 刚性零件抓取、零售盒装/瓶装商品拣选。",
    why: "五指灵巧手贵且易过热损坏；工业与零售 80%+ 高频任务本质只是“夹起-放下”，二指夹爪以 1/10 成本换取最高可靠度与 ROI。"
  },
  "真空吸盘": {
    def: "利用负压气泵快速吸附平整或轻柔表面的末端执行器。",
    products: "施迈茨（Schmalz）真空吸具、物流/药房高速分拣复合吸盘末端",
    scene: "24h 无人药房药盒抓取、电商软包装袋、紧密贴靠货架无插缝空间的盒装商品拣选。",
    why: "紧密排布的货架商品之间没有空隙插进机械手指；吸盘只需接触单面即可极速吸取，节拍比夹爪更快且不挤压变形。"
  },
  "快换末端": {
    def: "手腕端装有标准化气电一体快换法兰，机器人可按工序自主更换不同末端工具。",
    products: "雄克（SCHUNK）快换盘、工业柔性产线多末端工具架方案",
    scene: "同一工位需要兼顾“吸软袋 + 夹硬盒 + 拧螺丝/扫码”的多工序复合场景。",
    why: "短期内没有“又便宜又皮实又万能”的灵巧手，通过低成本专用末端自动快换，用工程智慧实现一机多能。"
  },

  "RGB-D 相机": "能同时输出彩色画面与像素级深度距离的立体/结构光/ToF 相机，是机器人主力视觉眼。",
  "激光雷达": "通过发射激光束测距生成高精度 3D 点云，不受光照变化影响，擅长大空间定位与避障。",
  "IMU 惯导": "惯性测量单元（加速度计+陀螺仪），相当于机器人的内耳前庭，高频感知倾斜与角速度。",
  "多麦语音阵列": "多颗麦克风协同拾音，用于远场降噪、回声消除与人声方位锁定。",
  "力矩传感": "感知关节或末端实际承受的外部力量，是实现柔顺力控和安全防撞的硬件前提。",

  "Jetson Orin": "NVIDIA 面向机器人/边缘计算的旗舰嵌入式 AI 算力模组，广泛用于跑视觉与 VLA 模型。",
  "实时主控 x86/MCU": "运行实时操作系统专门负责 1kHz 底层运动控制的处理器，确保不受 AI 推理卡顿影响。",
  "AI 加速卡": "专用于高并发矩阵运算的端侧 GPU/NPU 模块，决定大模型推理帧率上限。",
  "显存带宽": "大模型推理往往卡在每秒能从显存搬多少权重数据（Memory-bound），比纯算力更关键。",

  "EtherCAT 1kHz": "工业级实时以太网总线，能以每秒 1000 次频率微秒级同步读写全身几十个电机状态。",
  "CAN-FD": "汽车与轻型机器人广泛采用的抗干扰串行通信总线，成本低、布线简洁。",
  "硬件急停 STO": "Safe Torque Off，按下急停或触发异常时直接物理切断电机驱动动力，绝不依赖软件。",
  "独立安全控制器": "与 AI 主板物理隔离的安全芯片，哪怕 AI 系统彻底死机发疯，也能毫秒级接管刹停。",

  "高倍率锂电包": "支持瞬时大电流放电的动力电池，满足双足奔跑、抗冲击或搬运重物时的峰值功率需求。",
  "BMS": "Battery Management System 电池管理系统，实时监控电芯温度、电量平衡与充放电安全。",
  "快充/热插拔换电": "通过高功率快充或不停机双电热插拔换电，突破 2–4 小时续航瓶颈实现 24h 排班。",
  "主动风道散热": "机体内定制风扇与均热板散热通道，防止算力芯片和关节电机过热触发降频停机。",

  // ===== 视图 2：构建迭代架构 =====
  "PR 级仿真门禁": "工程师每次提交代码（Pull Request）自动触发仿真批量回归测试，分数掉点直接禁止合入。",
  "千场景并行压测": "利用 GPU 集群几分钟内把新模型放到上千种随机位置、光照和干扰下测试稳定率。",
  "泛化维度拆解": "把笼统的“成功率”拆细为位置、光照、背景、新物体等子维度，一眼定位模型短板。",
  "VLM 自动裁判": "用多模态大模型自动观看测试视频判断任务是否真正成功，减少人工肉眼看片成本。",

  "同构通信协议": "仿真器与真机使用完全同一套 SDK 通信接口，只需把 IP 从本地改为真机地址即可无缝部署。",
  "延迟与噪声对齐": "在仿真中故意模拟真机的传感器噪点与通信毫秒延迟，防止策略到真机水土不服。",
  "Real2Sim2Real": "先扫描真实场景重建高保真仿真，在仿真中大规模训练强化，再部署回真机的闭环路线。",
  "零样本迁移": "Zero-Shot Transfer，仿真里训好的策略一条真机数据都没见过，直接放真机就能跑通。",

  "连续烤机测试": "让真机连续不停机作业 8–24 小时，暴露偶发内存泄漏、电机过热与标定漂移等隐性问题。",
  "任务完成率 TCR": "Task Completion Rate，端到端完整交付一次有效业务任务的真实成功率，是最核心验收指标。",
  "作业节拍": "Cycle Time，完成单件上下料或单笔拣选所需秒数，直接决定机器人干活能不能赶上人工。",
  "安全违规率": "测试期间发生碰撞、力矩超限或越出安全围栏的频次，商用准出红线通常要求为 0。",

  "事件触发器": "端侧轻量监控规则，一旦发生空抓、超时或接管，自动触发前后 10 秒多视角数据打包上传。",
  "影子模式": "借鉴特斯拉智驾，后台静默运行新策略或监控异常置信度，低成本挖掘潜在长尾危险样本。",
  "多视角切片回传": "只上传失败瞬间的关键切片而非全天录像，将现场带宽与云存储成本压低 95% 以上。",
  "闭环周期": "从客户现场发现一个新 Bad Case，到数据回流、微调、测试并 OTA 修复上线的总天数。",

  "跨构型预训练": "把不同品牌、不同臂长和自由度的机器人数据统一格式混训，提炼通用物理操作先验。",
  "统一动作表征": "把千差万别的关节角度映射为统一的末端相对位姿或标准动作 Token，打破机型壁垒。",
  "VLM 底座继承": "直接站在成熟图文多模态大模型肩膀上训练具身模型，天然拥有识别万物与理解语言的能力。",
  "Scaling Law": "尺度定律：验证随数据量、参数量和算力增加，机器人泛化能力是否呈可预期的持续跃升。",

  "无动作视频预训练": "用互联网海量没有机器人关节标签的普通人类视频，先让模型学会物理世界怎么动。",
  "潜空间动力学": "在压缩后的抽象特征空间里预测“做这个动作后下一刻世界什么样”，大幅节省算力。",
  "未来帧预测": "根据当前图像和指令预测接下来几秒的操作画面，用于引导机械臂照着画面执行。",
  "物理常识蒸馏": "把超大世界模型学到的物理规律压缩提炼到轻量端侧策略模型中。",

  "PPO / SAC": "强化学习中最经典稳定的策略优化算法（近端策略优化 / 软演员-评论家），运控训练主力。",
  "奖励函数塑造": "Reward Shaping，精心设计每一步做对了加几分、费电/抖动扣几分，引导 RL 学出自然动作。",
  "非对称 Actor-Critic": "训练时裁判网络可看上帝视角真值加速学习，实际部署时执行网络仅靠真实传感器即可工作。",
  "千环境并发": "利用单张高端 GPU 同时跑 4096 个虚拟机器人并行试错，把几年行走经验压缩到半小时。",

  "SFT 模仿学习": "Supervised Fine-Tuning，直接让模型模仿人类高质量遥操演示轨迹，快速冷启动新技能。",
  "离线/在线 RL 对齐": "在模仿学习基础上叠加强化学习，让机器人学会从偏离轨迹中自己救回来并比人更快。",
  "LoRA 技能插件": "仅训练不到 1% 的轻量外挂参数适配新任务，实现“一个通用底座 + 几十个轻技能插件”。",
  "防遗忘": "微调新工位技能时通过混入旧数据或参数隔离，防止机器人学会新的却忘了旧的。",

  "FP8 / INT8 量化": "把模型权重从 16 位高精度压缩为 8 位，显存减半、推理提速近一倍，需严控动作精度损失。",
  "TensorRT 算子融合": "NVIDIA 推理编译优化引擎，把零碎神经网络层合并加速，榨干端侧 GPU 极限性能。",
  "蒸馏剪枝": "用大模型当老师教小模型，并砍掉冗余神经元，让模型能塞进低功耗机载芯片。",
  "双频异步推理": "重型视觉语义模型低频跑（如 5Hz），轻量动作解码头高频跑（50Hz），兼顾聪明与丝滑。",

  "主从同构臂": "操作员手握与机器人结构一模一样的轻量主手做动作，真机从手 1:1 实时复刻，手感极佳。",
  "外骨骼": "穿戴在人类双臂与手指上的传感骨架，可自然捕捉全身与灵巧手细微动作用于数采。",
  "VR 遥操": "通过 VR 头显看机器人第一视角、用手柄追踪手腕空间位姿进行远程数据采集，通用性强。",
  "数采工厂流水线": "像现代工厂一样搭建几十个标准工位、排班招募数采员，规模化日产数万条真机操作数据。",

  "UMI 手持夹爪": "Universal Manipulation Interface，几千元的便携手持同构夹爪，不占真机即可进真实场景采数。",
  "第一视角手环相机": "固定在腕部的广角相机，确保人类手持采数视角与真机腕部相机画面 1:1 对齐。",
  "真实门店/家庭泛在采集": "走出千篇一律的实验室数采棚，去真实光照、杂乱货架的千店千面收集高多样性数据。",

  "Egocentric 第一视角": "头戴相机拍摄的人类第一人称视角日常干活视频（如做饭、整理），最贴近机器人眼睛视角。",
  "手部姿态提取": "用视觉算法自动从普通视频中恢复人手 21 个三维关节点轨迹，转化为机器可学的先验。",
  "动作语义切片": "自动把几小时长视频切分成“拿起杯子”“拧开瓶盖”等几秒一段的标准动作短片。",
  "海量先验": "互联网级视频提供了真机遥操永远采不完的长尾物体种类与复杂环境背景知识。",

  "MimicGen 思路": "仅需人类示教 10 条，系统在仿真里自动变换物体位置与朝向求解扩增出 10,000 条有效数据。",
  "少量示教变体求解": "把一条演示拆成相对物体的局部轨迹，重新拼接适配新布局并做物理碰撞校验。",
  "程序化场景生成": "用代码规则自动随机生成成千上万种货架陈列、桌椅摆放与光照组合，极大丰富训练样本。",

  "多传感器时间戳对齐": "把 30Hz 相机画面、1000Hz 关节角度与力觉信号按统一时钟严丝合缝对齐，避免视动错拍。",
  "静止死帧剔除": "自动删掉采数员发呆、犹豫停顿的废帧，否则模型学会在半空莫名其妙发呆卡住。",
  "轨迹质量打分": "按动作平滑度、耗时与一次成功率给每条数据自动评级，只让高分数据进训练集。",
  "VLM 细粒度标注": "用大模型自动给长轨迹打上精细子步骤文字标签（如“先移开遮挡盒再抓药”）。",

  "LeRobot / RLDS 格式": "HuggingFace LeRobot 与 Google RLDS，目前具身社区最主流的标准化开源数据集存储格式。",
  "真机/仿真/视频配比": "类似做菜配方：按最佳权重混合昂贵真机数据与廉价仿真/视频数据，性价比最高地拉升泛化。",
  "数据血缘追溯": "清晰记录某一版模型到底用了哪几批数据训出来，方便线上出问题时快速定位脏数据源头。",

  "Isaac Lab": "NVIDIA 基于 Isaac Sim 打造的开源 GPU 并行机器人学习框架，目前行业最主流仿真训练平台。",
  "千环境并行": "利用单张高端 GPU 同时并行模拟上千个机器人物理环境，将现实数年的试错训练压缩到几十分钟。",
  "MuJoCo / MJX": "Google DeepMind 开源的高精度轻量物理引擎及 GPU 加速版，动态运控与接触仿真口碑极佳。",
  "Genesis": "新一代纯 GPU 驱动通用物理引擎，强调极高吞吐与刚体/软体/流体一体化仿真。",

  "URDF / MJCF / OpenUSD": "机器人数字孪生建模的三大标准文件格式，描述机身连杆尺寸、质量与关节连接关系。",
  "连杆惯量": "手臂大腿每个部件的质量分布与转动惯量，填错了仿真里走得再好到真机也会摔。",
  "关节阻尼摩擦": "真实减速器与轴承带来的阻力特性，精准建模才能缩小仿真到真机的控制误差。",
  "电机延迟辨识": "测出从软件发指令到电机真正发力之间的几毫秒硬件延迟，并如实注入仿真环境。",

  "3DGS 扫描重建": "3D Gaussian Splatting，拿手机绕真实车间/货架拍一圈视频即可几分钟重建照片级三维场景。",
  "铰接物体建模": "不仅建出外观，还标明抽屉滑轨方向、柜门转轴位置，让机器人在虚拟世界能真拉开它。",
  "程序化场景库": "把大量 3D 商品、货架与工具整理为可随机组合调用的资产库，支撑海量自动化测试。",
  "物理属性估计": "借助视觉与大模型自动推测重建出的 3D 物体大致有多重、表面滑不滑、软不软。",

  "动力学随机化": "仿真中每次重置随机改变地面滑度、手拎重物克数与关节延迟，练出“怎么折腾都不倒”的策略。",
  "视觉纹理光照扰动": "随机切换暗光、逆光、彩色背景与相机微歪斜，让模型学会盯紧物体本身而不背背景。",
  "外力推搡": "训练时在仿真中随机用虚拟棍子猛推机器人躯干，逼出极强抗干扰平衡反射。",
  "由易到难课程": "Curriculum Learning，先平地慢走，学会后再逐步加大坡度、楼梯高度与推力难度。",

  "DFM / DFA 可制造性": "设计阶段就考虑模具加工成本（DFM）与产线工人好不好拧螺丝装配（DFA），是量产降本核心。",
  "国产供应链替代": "把昂贵进口谐波、力传感与驱动芯片逐步替换为高性价比国产成熟件，打穿整机 BOM 成本。",
  "模块化快拆": "坏了单根手臂或电池时现场 15 分钟拧几颗螺丝就能替换模块，避免整机返厂停工两周。",
  "整机成本曲线": "测算百台、千台、万台规模效应下的整机 BOM 降价路径，决定商业化价格何时击穿 ROI 红线。",

  "FOC 驱动标定": "磁场定向控制（Field-Oriented Control）电机底层电流环标定，决定关节力矩输出是否精准平顺。",
  "RT-Linux 固件": "打了实时补丁的 Linux 内核，保证 1kHz 控制线程准时醒来执行、不被后台进程打断。",
  "ROS2": "Robot Operating System 2，全球机器人研发最通用的开源通信中间件与工具生态。",
  "C++/Python Low-level SDK": "屏蔽底层硬件细节的轻量开发包，让算法和开发者用几行代码就能安全控制关节或调用任务。",

  "关节零点标定": "精准对齐每个电机编码器的机械零位，零点偏 1 度就会导致机械臂末端抓偏几厘米。",
  "手眼标定自动化": "自动算出“相机看到的坐标”与“机械臂基座坐标”之间的精确三维变换矩阵。",
  "7×24h 负载烤机": "出厂前连续满负荷运行测试，利用浴盆曲线提前把早期虚焊、老化元件扼杀在工厂。",
  "出厂一致性": "保证第 1 台和第 1000 台机器的物理响应高度一致，避免同一套模型换台机器就抓不准。",

  "ISO 10218 / 13482": "国际通用的工业协作机器人（10218）与个人护理/服务机器人（13482）核心安全认证标准。",
  "EMC 电磁兼容": "确保机器人内部大电流电机辐射不干扰现场工厂设备，同时自身也不被外界电磁干扰死机。",
  "CE / CCC / UL": "分别对应欧洲、中国与北美市场强制产品安全准入认证，出海和进大厂必备。",
  "安全评估": "系统化开展 FMEA 失效模式分析，证明任意单一软硬件故障都会安全停机而非伤人。",

  // ===== 视图 3：场景与商业交付架构 =====
  "工业 MES / PLC": "制造执行系统（发生产工单）与可编程逻辑控制器（控制机床门、传送带等产线硬设备）。",
  "仓储 WMS": "Warehouse Management System，管理货架库位、入库出库与库存数量的仓储系统。",
  "零售 OMS / POS": "订单管理系统（接收外卖/小程序线上单）与门店收银系统，决定机器人接什么单。",
  "私有化部署": "把核心调度与推理服务部署在客户本地机房内网，确保产线视频与商业机密数据不出厂。",

  "电梯梯控": "通过协议或 IoT 模块让机器人自主呼梯、选楼层并确认电梯门状态，实现跨楼层作业。",
  "门禁道闸": "与办公楼/工厂自动门和刷卡闸机联动，机器人接近时自动开门放行。",
  "CNC 机床门联锁": "与数控机床实现安全握手：机床加工完开门发信号 → 机器人上下料 → 撤出确认后才关门启动。",
  "AGV 交管协同": "接入厂内统一交通调度，与搬运小车在狭窄通道礼让通行、不顶牛死锁。",

  "机器人净值 RNV": "Robot Net Value，逐际动力等提出的商业标尺：机器人创造的岗位价值减去硬件摊销与运维陪护后的真实净收益。",
  "有效稼动率": "机器人真正在干有效活的时间占排班总时长的比例（扣除充电、故障、等人工接管时间）。",
  "替代人力折算": "按客户真实排班（如两班倒/三班倒）直观换算本机当月等效替代了多少名全职员工。",
  "回本进度追踪": "动态展示累计净收益已覆盖总投入的百分比及预计完全回本日期，辅助老板决定扩单复购。",

  "硬件买断 + 年维保": {
    def: "客户一次性支付整机采购款（Capex），每年按比例支付软件订阅与维保费。",
    products: "大型制造集团 CNC 产线采购、高校/国企科研整机交付模式",
    scene: "资金充裕、习惯按固定资产折旧核算的头部制造大厂、政企与科研院所。",
    why: "符合传统工业设备采购财务流程，厂商当期现金流回款最快，适合高客单价标杆订单。"
  },
  "RaaS 按月订阅": {
    def: "Robot as a Service，客户不买硬件而是按月支付“机器人雇佣费”，直接对标人工月薪。",
    products: "连锁零售前置仓/药房按月租赁、柔性产线淡旺季弹性租用模式",
    scene: "对前期几十万一次性投入敏感、希望直接从月度人力预算（Opex）列支的中小 B 端客户。",
    why: "大幅降低首单试错心理门槛，让客户像“雇一个不请假的夜班员工”一样轻松签约，但考验厂商资金与低运维能力。"
  },
  "按件/按工时计费": "按实际拣选单量或上下料件数结算，客户零风险最易签单，但极度考验机器人稼动率。",
  "金融租赁": "引入第三方融资租赁公司先向厂商付全款，客户按月分期还款，兼顾厂商现金流与客户门槛。",

  "Skill Studio": "面向实施与运营人员的可视化技能工坊，拖拖拽拽即可组合出新场景机器人作业流程。",
  "拖拽 Workflow": "像搭建 Coze/Dify 工作流一样，用图形化连线编排机器人“移动 → 扫码 → 抓取 → 放袋”步骤。",
  "异常分支配置": "在画布里直观配置“如果抓空则换角度重试 2 次，仍失败则弹窗呼叫后台坐席”。",
  "现场快速换线": "工厂切换新产品型号时，现场实施人员通过编排台 + 少量示教 1 天内完成重部署上线。",

  "标准化 API": "清晰稳定的高层业务调用接口，让外部软件团队无需懂机器人动力学也能集成调用。",
  "容器化技能包": "用 Docker 等容器打包技能及其依赖环境，做到不同技能互不冲突、一键安装卸载。",
  "SI 集成商赋能": "System Integrator，熟悉本地工厂/行业客户关系的系统集成商，是规模化放量的关键渠道。",
  "安全沙箱": "限制第三方插件的底层访问权限与速度上限，防止外部劣质代码引发物理碰撞事故。",

  "Skill Store": "机器人技能应用商城：把打磨成熟的行业技能打包上架，供全球或全国客户按需订阅下载。",
  "技能签名审核": "所有上架技能必须通过官方仿真安全测试与数字签名认证，防篡改、防恶意指令。",
  "按需订阅下载": "买了一台通用本体后，今天下载“药房拣选包”、明天增购“理货盘点包”，持续释放软件复利。",
  "跨客户复用": "把 A 客户现场沉淀的标准技能低成本复制到 B/C 客户，打破项目制外包魔咒。",

  "多单合并路径": "一次出发顺路把同一排货架的 3 笔订单商品一起拣完，大幅减少空跑时间、拉高吞吐。",
  "加急插单": "遇到 VIP 或超时预警订单时，调度引擎自动重排队列优先履约。",
  "负载均衡": "多台机器协同作业时自动把新任务派给最闲、离目标最近且电量充足的机器。",
  "波谷自动充电排班": "结合历史订单曲线，在闲时自动错峰安排轮流快充，杜绝订单高峰集体没电趴窝。",

  "链路心跳探测": "秒级探活端云连接质量与丢包率，在彻底断网前提前预警并做好降级准备。",
  "本地兜底策略": "网络中断瞬间自动接管控制的端侧轻量化策略，保障当前在手任务安全收尾不丢件。",
  "日志断点续传": "断网期间的作业账单与故障日志全部暂存本地硬盘，连上网后自动补传不丢一笔数据。",

  "差分升级": "只下发新旧版本之间的差异补丁包而非整包，节省 70%+ 流量并大幅缩短停机时间。",
  "1%→10% 金丝雀灰度": "先挑极少数试点机升级观察 48 小时无异常，再逐步放量全网推送，严控翻车爆炸半径。",
  "自动健康自检": "新版本重启后自动跑一遍传感器、通信与基础关节自检，全部绿灯才允许接单。",
  "秒级回滚": "一旦新版本启动失败或异常率飙升，A/B 双分区机制自动切回上一稳定旧版零变砖。",

  "7×24h 实时大盘": "运维中心一览全国在线机队的作业状态、在线率、稼动率与实时告警地图。",
  "关节温升/电流": "监控电机温度与电流异常爬升，往往是机械卡阻、缺油或轴承磨损的最早先兆。",
  "电池 SOH": "State of Health 电池健康度，追踪循环次数与容量衰减，提前安排更换防止半路掉电。",
  "分层告警": "把告警按严重度分为 P0 停机 / P1 衰减 / P2 提示，只让真正需要人管的致命问题弹窗。",

  "电流异常基线": "对比同型号机队正常作业电流曲线，提前数天捕捉到即将损坏的关节或传送机构。",
  "易损件寿命预警": "按抓握次数自动追踪吸盘、指尖硅胶与线束寿命，到期提醒趁休班时间提前更换。",
  "区域备件仓": "在客户密集的核心城市群前置存放常用快拆模组，实现 4 小时现场换件恢复生产。",
  "快拆换件": "售后工程师无需深度拆机焊接，拔插标准化接口 15 分钟换好故障模块立即复工。",

  "高优告警排队": "按业务停线损失大小智能排队，确保关键工厂产线异常永远插队最先被坐席接起。",
  "故障上下文打包": "接管弹窗自带“卡在哪一步 + 错误码 + 失败前 5 秒回放”，坐席 3 秒看懂不用猜。",
  "SLA 超时升级": "如果某工单等待超过 30 秒无人响应，自动升级提示值班主管介入兜底。",
  "智能派席": "把特定复杂场景的求助优先派给最熟悉该场景的专席，缩短平均脱困时间。",

  "WebRTC <150ms": "超低延迟实时音视频传输协议，把远程图传延迟压到 150 毫秒内，保证远控手感不发飘。",
  "点选框选轻量介入": "坐席只需在画面上点一下目标商品位置，机器人即可自主完成剩余抓取，5 秒脱困门槛极低。",
  "VR/手柄遥操": "遇到极端倾倒遮挡等复杂情况，坐席切入 1:1 远程遥操亲手拨开障碍并完成抓取。",
  "轨迹自动回流": "坐席远程接管脱困的全过程自动变成最稀缺的困难样本正例，下周模型学会后就不用再接管。",

  "分级安全区": "按人与机器的距离划定绿/黄/红三圈：远区全速、中区降速提醒、近区柔和停稳。",
  "近人降速礼让": "检测到人类靠近立刻平滑降速甚至侧身让路，消除工业大机器给人的压迫恐惧感。",
  "意图声光播报": "转弯、后退或伸臂前用柔和灯光和语音提前预告，让旁边员工一眼看懂不会撞车。",
  "急停易触达": "在机身显眼易拍位置布置红色物理急停蘑菇头按钮，一拍即停建立心理底线安全感。",

  "数字化勘场清单": "把售前看现场的经验沉淀为量化打分表，逐项实测地面、灯光、网络与通道尺寸。",
  "地面/光照/网络摸底": "提前发现反光地板、坡度超标、Wi-Fi 死角等隐形坑，避免进场后扯皮烂尾。",
  "红线否决": "遇到明显超出当前技术边界的现场敢于签单前说不，守住交付口碑与研发精力。",
  "防烂尾交付": "通过前置勘场与明确整改责任，把项目烂尾风险消灭在合同签署之前。",

  "3 天交付手册": "把进场部署拆成标准化 Checklist，让普通实施工程师而非算法博士也能 3 天走完交付。",
  "甲乙方分工单": "白纸黑字写清哪块归客户准备（电源/网络/IT接口）、哪块归厂商负责，杜绝推诿。",
  "8 小时烤机验收": "以连续 8 小时真实业务运行达标作为客观验收依据，用数据替代客户主观“感觉”。",
  "回款节点绑定": "把到货、部署跑通、烤机验收与合同分期回款强绑定，保障公司健康现金流。",

  "上料/异常暂存区": "在作业单元划出清晰的功能区，遇到无法处理的破损件直接放进异常暂存筐不阻塞主流程。",
  "防反光补光": "花几百元加装漫射柔光灯消除亮面反光与阴影，即可让视觉抓取成功率暴涨 10%+。",
  "轻量化定位基准": "在货架或机台贴一张几毛钱的定位基准码，瞬间解决长期运行毫米级漂移难题。",
  "安全地标线": "地面贴出清晰作业包络警示线，引导现场人员自然避开机械臂高频运动区。",

  "自主视觉对接充电": "电量低于阈值时自主导航至充电桩，靠视觉码精准对准触点完成充电并自动归队。",
  "3 分钟自动换电柜": "机器人走近换电柜自动卸下亏电电池、换上满电电池，3 分钟满血复活支撑 24h 排班。",
  "24h 排班保障": "通过自动补能彻底打通白班+夜班全天候无人值守，是算赢两/三班倒 ROI 的前提。",

  "快换夹爪": "几秒内自动更换不同开口尺寸或防滑材质的指爪，适配从细小药瓶到重型料箱。",
  "真空吸盘切换": "遇到表面平整的纸盒或软袋时自动换上真空吸盘，抓取节拍比机械指快一倍。",
  "专用拧紧/扫码工具": "自主挂载电动螺丝批或高速扫码枪，让一台具身机器人跨工序干活。",
  "一机多能": "通过末端快换拓展单机任务覆盖面，显著提升客户产线利用率与综合投资回报。",

  "局域网 GPU 盒子": "放在客户机房或货架旁的共享算力主机，1 台盒子同时支撑 5–10 台机器人跑大模型推理。",
  "工业 Wi-Fi 6 / 5G 专网": "低抖动、抗干扰的专属无线覆盖，保障端-边协同推理与远程接管视频流畅不卡顿。",
  "数据不出厂": "所有车间画面与业务数据均在客户局域网闭环处理存储，轻松过审头部大厂信息安全要求。"
};

/**
 * 为每个模块生成贴合其工程/业务原理的矢量示意图（SVG）
 * 若模块后续提供真实图片地址 mod.imageUrl，则优先渲染真实图片。
 */
window.renderModuleVisual = function (mod, layer, view) {
  if (mod.imageUrl) {
    return `
      <div class="visual-card">
        <div class="visual-head"><span>图文示例</span><span class="hint-text">实景/架构参考</span></div>
        <img src="${mod.imageUrl}" alt="${mod.name}" class="visual-real-img" />
      </div>`;
  }

  const id = mod.id;
  let caption = "";
  let svg = "";

  // 1. Voice / HMI / Expression
  if (id === "rt_asr_voice" || id === "rt_hmi_out") {
    caption = "多模态人机交互闭环示意图（远场降噪 → 意图/指代消解 → 端云响应 → 语态动作同步）";
    svg = `
      <svg viewBox="0 0 520 148" width="100%" style="display:block;height:auto">
        <defs><marker id="arB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563EB"/></marker></defs>
        <rect x="8" y="24" width="104" height="96" rx="10" fill="#EFF6FF" stroke="#93C5FD"/>
        <text x="60" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E3A8A">人类输入</text>
        <text x="60" y="72" text-anchor="middle" font-size="10" fill="#3B82F6">远场麦阵/声源定位</text>
        <text x="60" y="88" text-anchor="middle" font-size="10" fill="#3B82F6">视线 &amp; 手势指向</text>
        <text x="60" y="106" text-anchor="middle" font-size="9.5" fill="#059669">支持 &lt;500ms 打断</text>

        <line x1="114" y1="72" x2="146" y2="72" stroke="#2563EB" stroke-width="2" marker-end="url(#arB)"/>

        <rect x="150" y="18" width="194" height="108" rx="10" fill="#0F172A"/>
        <text x="247" y="42" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F8FAFC">端云融合交互引擎</text>
        <rect x="164" y="52" width="166" height="28" rx="6" fill="#1E293B" stroke="#3B82F6"/>
        <text x="247" y="70" text-anchor="middle" font-size="10" fill="#93C5FD">噪声抑制 + 指代消解（“那个”）</text>
        <rect x="164" y="86" width="166" height="28" rx="6" fill="#1E293B" stroke="#10B981"/>
        <text x="247" y="104" text-anchor="middle" font-size="10" fill="#6EE7B7">时间轴同步编排（语音+动作）</text>

        <line x1="346" y1="72" x2="378" y2="72" stroke="#2563EB" stroke-width="2" marker-end="url(#arB)"/>

        <rect x="382" y="24" width="130" height="96" rx="10" fill="#ECFDF5" stroke="#6EE7B7"/>
        <text x="447" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065F46">多模态协同输出</text>
        <text x="447" y="70" text-anchor="middle" font-size="10" fill="#047857">• 拟人 TTS 语音回复</text>
        <text x="447" y="86" text-anchor="middle" font-size="10" fill="#047857">• 头部注视 &amp; 状态灯效</text>
        <text x="447" y="102" text-anchor="middle" font-size="10" fill="#047857">• 指向 / 递物肢体动作</text>
      </svg>`;
  }
  // 2. Planning / Memory / Edge-Cloud / Skill Orch
  else if (["rt_intent_plan", "rt_memory_reflect", "rt_edge_cloud", "rt_skill_orch", "rt_exec_monitor"].includes(id)) {
    caption = "双系统认知规划、技能调度与执行异常反思闭环示意图";
    svg = `
      <svg viewBox="0 0 520 156" width="100%" style="display:block;height:auto">
        <defs>
          <marker id="arB2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563EB"/></marker>
          <marker id="arR2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#D97706"/></marker>
        </defs>
        <rect x="10" y="14" width="138" height="54" rx="9" fill="#EFF6FF" stroke="#3B82F6"/>
        <text x="79" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">VLM 长程规划 (1Hz)</text>
        <text x="79" y="54" text-anchor="middle" font-size="9.5" fill="#3B82F6">指令拆解 + 3D 记忆检索</text>

        <line x1="150" y1="41" x2="186" y2="41" stroke="#2563EB" stroke-width="2" marker-end="url(#arB2)"/>

        <rect x="190" y="14" width="144" height="54" rx="9" fill="#EEF2FF" stroke="#6366F1"/>
        <text x="262" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#312E81">技能调度 / 端云网关</text>
        <text x="262" y="54" text-anchor="middle" font-size="9.5" fill="#4F46E5">行为树 / Skill 调用 / 降级</text>

        <line x1="336" y1="41" x2="372" y2="41" stroke="#2563EB" stroke-width="2" marker-end="url(#arB2)"/>

        <rect x="376" y="14" width="134" height="54" rx="9" fill="#F5F3FF" stroke="#8B5CF6"/>
        <text x="443" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#4C1D95">策略 &amp; 小脑执行</text>
        <text x="443" y="54" text-anchor="middle" font-size="9.5" fill="#7C3AED">VLA / 运动规划 / WBC</text>

        <!-- Monitor feedback loop -->
        <rect x="130" y="96" width="260" height="46" rx="9" fill="#FFFBEB" stroke="#F59E0B" stroke-dasharray="4 3"/>
        <text x="260" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">执行监控 &amp; 异常反思闭环（Guardrails）</text>
        <text x="260" y="133" text-anchor="middle" font-size="9.5" fill="#B45309">空抓/超时/超力矩 → 重试 ≤2 次 → 反思重规划或熔断转人工</text>

        <path d="M443 70 L443 119 L394 119" fill="none" stroke="#D97706" stroke-width="1.8" marker-end="url(#arR2)"/>
        <path d="M128 119 L79 119 L79 72" fill="none" stroke="#D97706" stroke-width="1.8" marker-end="url(#arR2)"/>
      </svg>`;
  }
  // 3. VLA / World Model / Motion Planning
  else if (["rt_vla", "rt_world_model", "rt_motion_plan"].includes(id)) {
    caption = "端到端 VLA（视觉-语言-动作）与 Action Chunking 连续轨迹输出原理图";
    svg = `
      <svg viewBox="0 0 520 150" width="100%" style="display:block;height:auto">
        <defs><marker id="arI" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#4F46E5"/></marker></defs>
        <rect x="10" y="16" width="112" height="34" rx="7" fill="#E0F2FE" stroke="#38BDF8"/>
        <text x="66" y="37" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369A1">多视角图像 RGB-D</text>
        <rect x="10" y="58" width="112" height="34" rx="7" fill="#EFF6FF" stroke="#60A5FA"/>
        <text x="66" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1D4ED8">自然语言指令</text>
        <rect x="10" y="100" width="112" height="34" rx="7" fill="#F1F5F9" stroke="#94A3B8"/>
        <text x="66" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">本体关节/力觉状态</text>

        <line x1="124" y1="33" x2="162" y2="62" stroke="#4F46E5" stroke-width="1.8" marker-end="url(#arI)"/>
        <line x1="124" y1="75" x2="162" y2="75" stroke="#4F46E5" stroke-width="1.8" marker-end="url(#arI)"/>
        <line x1="124" y1="117" x2="162" y2="88" stroke="#4F46E5" stroke-width="1.8" marker-end="url(#arI)"/>

        <rect x="166" y="24" width="174" height="102" rx="10" fill="#0F172A"/>
        <text x="253" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">VLM 主干 + 动作专家</text>
        <rect x="180" y="58" width="146" height="24" rx="5" fill="#312E81"/>
        <text x="253" y="74" text-anchor="middle" font-size="9.5" fill="#C7D2FE">空间理解 / 世界物理预测</text>
        <rect x="180" y="88" width="146" height="26" rx="5" fill="#4F46E5"/>
        <text x="253" y="105" text-anchor="middle" font-size="9.5" fill="#FFFFFF">Diffusion / Flow Matching</text>

        <line x1="342" y1="75" x2="374" y2="75" stroke="#4F46E5" stroke-width="2" marker-end="url(#arI)"/>

        <rect x="378" y="22" width="132" height="106" rx="10" fill="#ECFDF5" stroke="#34D399"/>
        <text x="444" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">Action Chunking</text>
        <text x="444" y="60" text-anchor="middle" font-size="9.5" fill="#047857">一次输出未来 H 步</text>
        <path d="M394 104 Q418 68, 444 88 T494 74" fill="none" stroke="#059669" stroke-width="2.5"/>
        <circle cx="394" cy="104" r="3" fill="#059669"/><circle cx="420" cy="84" r="3" fill="#059669"/><circle cx="444" cy="88" r="3" fill="#059669"/><circle cx="470" cy="86" r="3" fill="#059669"/><circle cx="494" cy="74" r="3" fill="#059669"/>
        <text x="444" y="120" text-anchor="middle" font-size="9" fill="#065F46">10-50Hz 平滑末端轨迹</text>
      </svg>`;
  }
  // 4. WBC / RL Locomotion / Force Control / Upper Manip
  else if (["rt_wbc", "rt_rl_loco", "rt_upper_manip", "rt_force_ctrl"].includes(id)) {
    caption = "高频小脑闭环示意（500-1000Hz：全身质心平衡 ZMP + 阻抗柔顺力控 F = KΔx + Dẋ）";
    svg = `
      <svg viewBox="0 0 520 150" width="100%" style="display:block;height:auto">
        <defs><marker id="arP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7C3AED"/></marker></defs>
        <!-- Left: Balance diagram -->
        <rect x="8" y="12" width="176" height="126" rx="10" fill="#F5F3FF" stroke="#C4B5FD"/>
        <text x="96" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="#4C1D95">质心 CoM &amp; ZMP 平衡</text>
        <!-- Stick humanoid -->
        <circle cx="96" cy="52" r="8" fill="#7C3AED"/>
        <line x1="96" y1="60" x2="96" y2="90" stroke="#5B21B6" stroke-width="3"/>
        <line x1="72" y1="68" x2="122" y2="68" stroke="#5B21B6" stroke-width="2.5"/>
        <line x1="96" y1="90" x2="80" y2="116" stroke="#5B21B6" stroke-width="2.8"/>
        <line x1="96" y1="90" x2="112" y2="116" stroke="#5B21B6" stroke-width="2.8"/>
        <!-- CoM projection & support polygon -->
        <ellipse cx="96" cy="120" rx="34" ry="8" fill="#DDD6FE" stroke="#7C3AED" stroke-dasharray="3 2"/>
        <line x1="96" y1="76" x2="96" y2="120" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="2 2"/>
        <circle cx="96" cy="76" r="4" fill="#DC2626"/>
        <circle cx="96" cy="120" r="3.5" fill="#059669"/>
        <text x="134" y="79" font-size="9" fill="#DC2626" font-weight="700">CoM</text>
        <text x="136" y="123" font-size="9" fill="#059669" font-weight="700">ZMP</text>
        <!-- Push arrow -->
        <line x1="24" y1="68" x2="58" y2="68" stroke="#D97706" stroke-width="2" marker-end="url(#arP)"/>
        <text x="40" y="61" text-anchor="middle" font-size="9" fill="#B45309">抗外力冲击</text>

        <!-- Right: Priority + Impedance -->
        <rect x="198" y="12" width="312" height="126" rx="10" fill="#0F172A"/>
        <text x="354" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F8FAFC">500–1000Hz 高频求解优先级与柔顺力控</text>
        <rect x="214" y="44" width="280" height="22" rx="5" fill="#DC2626" opacity="0.9"/>
        <text x="354" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">P1 最高优：防摔平衡 + 物理关节/力矩安全限位</text>
        <rect x="214" y="72" width="280" height="22" rx="5" fill="#7C3AED"/>
        <text x="354" y="87" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">P2 任务优：双臂协同末端轨迹 &amp; 阻抗柔顺接触力控</text>
        <rect x="214" y="100" width="280" height="24" rx="5" fill="#1E293B" stroke="#34D399"/>
        <text x="354" y="116" text-anchor="middle" font-size="10" fill="#6EE7B7">输出目标力矩 τ → EtherCAT 1kHz → 电机关节执行</text>
      </svg>`;
  }
  // 5. Perception / Vision / SLAM / State Est / Tactile
  else if (["rt_vision_3d", "rt_slam_nav", "rt_semantic_map", "rt_state_est", "rt_tactile"].includes(id)) {
    caption = "多模态感知融合示意（头部全局 + 腕部消遮挡 + IMU/触觉高频融合 → 3D 语义场景图）";
    svg = `
      <svg viewBox="0 0 520 148" width="100%" style="display:block;height:auto">
        <defs><marker id="arC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284C7"/></marker></defs>
        <rect x="8" y="14" width="136" height="36" rx="8" fill="#E0F2FE" stroke="#38BDF8"/>
        <text x="76" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369A1">头部 RGB-D / LiDAR</text>
        <rect x="8" y="56" width="136" height="36" rx="8" fill="#E0F2FE" stroke="#38BDF8"/>
        <text x="76" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369A1">腕部相机 + 六维力/触觉</text>
        <rect x="8" y="98" width="136" height="36" rx="8" fill="#F1F5F9" stroke="#94A3B8"/>
        <text x="76" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">IMU + 编码器 (1kHz)</text>

        <line x1="146" y1="32" x2="180" y2="54" stroke="#0284C7" stroke-width="1.8" marker-end="url(#arC)"/>
        <line x1="146" y1="74" x2="180" y2="74" stroke="#0284C7" stroke-width="1.8" marker-end="url(#arC)"/>
        <line x1="146" y1="116" x2="180" y2="94" stroke="#0284C7" stroke-width="1.8" marker-end="url(#arC)"/>

        <rect x="184" y="20" width="152" height="108" rx="10" fill="#0F172A"/>
        <text x="260" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#F8FAFC">时空同步融合估计</text>
        <text x="260" y="68" text-anchor="middle" font-size="10" fill="#7DD3FC">• V-SLAM 定位 &amp; 避障</text>
        <text x="260" y="88" text-anchor="middle" font-size="10" fill="#7DD3FC">• 6D 物体位姿 / 接触力</text>
        <text x="260" y="108" text-anchor="middle" font-size="10" fill="#6EE7B7">• EKF 本体姿态速度解算</text>

        <line x1="338" y1="74" x2="368" y2="74" stroke="#0284C7" stroke-width="2" marker-end="url(#arC)"/>

        <rect x="372" y="20" width="140" height="108" rx="10" fill="#ECFDF5" stroke="#34D399"/>
        <text x="442" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">3D 语义场景图</text>
        <circle cx="442" cy="64" r="10" fill="#059669"/><text x="442" y="68" text-anchor="middle" font-size="8.5" fill="#fff">货架</text>
        <line x1="435" y1="73" x2="412" y2="96" stroke="#059669" stroke-width="1.5"/>
        <line x1="449" y1="73" x2="472" y2="96" stroke="#059669" stroke-width="1.5"/>
        <rect x="386" y="96" width="50" height="22" rx="5" fill="#fff" stroke="#059669"/><text x="411" y="110" text-anchor="middle" font-size="9" fill="#065F46">药盒 6D</text>
        <rect x="448" y="96" width="52" height="22" rx="5" fill="#fff" stroke="#059669"/><text x="474" y="110" text-anchor="middle" font-size="9" fill="#065F46">把手部件</text>
      </svg>`;
  }
  // 6A. 本体构型与机身结构：四大构型直观轮廓对比图
  else if (id === "rt_structure") {
    caption = "四大主流具身本体构型直观对比（全尺寸双足 vs 轮式双臂升降 vs 模块化多形态 vs 小尺寸消费级）";
    svg = `
      <svg viewBox="0 0 520 172" width="100%" style="display:block;height:auto">
        <!-- Card 1: Full-size Bipedal -->
        <rect x="6" y="8" width="120" height="156" rx="9" fill="#EFF6FF" stroke="#93C5FD"/>
        <text x="66" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">全尺寸双足人形</text>
        <circle cx="66" cy="46" r="8" fill="#2563EB"/>
        <rect x="55" y="56" width="22" height="32" rx="4" fill="#3B82F6"/>
        <line x1="55" y1="60" x2="40" y2="86" stroke="#1D4ED8" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="77" y1="60" x2="92" y2="86" stroke="#1D4ED8" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="60" y1="88" x2="54" y2="122" stroke="#1E40AF" stroke-width="4" stroke-linecap="round"/>
        <line x1="72" y1="88" x2="78" y2="122" stroke="#1E40AF" stroke-width="4" stroke-linecap="round"/>
        <text x="66" y="138" text-anchor="middle" font-size="8.8" font-weight="600" fill="#1E40AF">Oli / H1 / 远征</text>
        <text x="66" y="152" text-anchor="middle" font-size="8.2" fill="#475569">全人类空间 · 通用终局</text>

        <!-- Card 2: Wheeled Dual-Arm -->
        <rect x="135" y="8" width="120" height="156" rx="9" fill="#ECFDF5" stroke="#6EE7B7"/>
        <text x="195" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">轮式双臂 / 升降</text>
        <circle cx="195" cy="46" r="7" fill="#059669"/>
        <rect x="184" y="55" width="22" height="22" rx="4" fill="#10B981"/>
        <line x1="184" y1="60" x2="164" y2="82" stroke="#047857" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="206" y1="60" x2="226" y2="82" stroke="#047857" stroke-width="3.5" stroke-linecap="round"/>
        <rect x="191" y="77" width="8" height="28" rx="2" fill="#065F46"/>
        <rect x="172" y="105" width="46" height="12" rx="5" fill="#0F172A"/>
        <circle cx="182" cy="120" r="5" fill="#334155"/><circle cx="208" cy="120" r="5" fill="#334155"/>
        <text x="195" y="138" text-anchor="middle" font-size="8.8" font-weight="600" fill="#065F46">i7 Pro / Galbot</text>
        <text x="195" y="152" text-anchor="middle" font-size="8.2" fill="#475569">平地高载 · 当下 ROI 优</text>

        <!-- Card 3: Modular Multi-Form -->
        <rect x="264" y="8" width="120" height="156" rx="9" fill="#EEF2FF" stroke="#A5B4FC"/>
        <text x="324" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312E81">模块化多形态</text>
        <rect x="308" y="46" width="32" height="24" rx="6" fill="#4F46E5"/>
        <line x1="316" y1="70" x2="306" y2="96" stroke="#4338CA" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="332" y1="70" x2="342" y2="96" stroke="#4338CA" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="306" y1="96" x2="310" y2="116" stroke="#4338CA" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="342" y1="96" x2="338" y2="116" stroke="#4338CA" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="310" cy="119" r="6" fill="#0F172A" stroke="#818CF8" stroke-width="2"/>
        <circle cx="338" cy="119" r="6" fill="#0F172A" stroke="#818CF8" stroke-width="2"/>
        <text x="324" y="138" text-anchor="middle" font-size="8.8" font-weight="600" fill="#3730A3">逐际 TRON 1 / 2</text>
        <text x="324" y="152" text-anchor="middle" font-size="8.2" fill="#475569">双足/轮足/双臂快换</text>

        <!-- Card 4: Compact Consumer -->
        <rect x="393" y="8" width="121" height="156" rx="9" fill="#FFFBEB" stroke="#FCD34D"/>
        <text x="453" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">小尺寸低重心</text>
        <circle cx="453" cy="68" r="10" fill="#D97706"/>
        <rect x="441" y="80" width="24" height="22" rx="6" fill="#F59E0B"/>
        <line x1="441" y1="84" x2="430" y2="98" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
        <line x1="465" y1="84" x2="476" y2="98" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
        <line x1="447" y1="102" x2="445" y2="120" stroke="#B45309" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="459" y1="102" x2="461" y2="120" stroke="#B45309" stroke-width="3.5" stroke-linecap="round"/>
        <text x="453" y="138" text-anchor="middle" font-size="8.8" font-weight="600" fill="#92400E">乐享 M1 小迷你</text>
        <text x="453" y="152" text-anchor="middle" font-size="8.2" fill="#475569">高安全 · 家庭/康养</text>
      </svg>`;
  }
  // 6B. 关节执行器模组：一体化关节解剖示意图
  else if (id === "rt_joint_act") {
    caption = "一体化机器人关节模组内部解剖（驱控 FOC → 无框力矩电机 → 减速器/丝杠 → 双编码器输出）";
    svg = `
      <svg viewBox="0 0 520 148" width="100%" style="display:block;height:auto">
        <defs><marker id="arJ" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563EB"/></marker></defs>
        <rect x="10" y="18" width="500" height="114" rx="12" fill="#F8FAFC" stroke="#94A3B8" stroke-dasharray="5 3"/>
        <text x="260" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">一体化执行器壳体（占整机 BOM 50%+）</text>

        <rect x="24" y="50" width="98" height="66" rx="8" fill="#0F172A"/>
        <text x="73" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#34D399">FOC 驱控板</text>
        <text x="73" y="96" text-anchor="middle" font-size="9" fill="#94A3B8">电流环/力矩控</text>

        <line x1="124" y1="83" x2="144" y2="83" stroke="#2563EB" stroke-width="2" marker-end="url(#arJ)"/>

        <rect x="148" y="50" width="106" height="66" rx="8" fill="#EFF6FF" stroke="#3B82F6"/>
        <text x="201" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">无框力矩电机</text>
        <text x="201" y="96" text-anchor="middle" font-size="9" fill="#2563EB">高转速动力源</text>

        <line x1="256" y1="83" x2="276" y2="83" stroke="#2563EB" stroke-width="2" marker-end="url(#arJ)"/>

        <rect x="280" y="50" width="114" height="66" rx="8" fill="#EEF2FF" stroke="#6366F1"/>
        <text x="337" y="72" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312E81">减速器 / 丝杠</text>
        <text x="337" y="89" text-anchor="middle" font-size="8.8" fill="#4F46E5">下肢行星/滚柱丝杠</text>
        <text x="337" y="104" text-anchor="middle" font-size="8.8" fill="#4F46E5">上肢谐波高精度</text>

        <line x1="396" y1="83" x2="416" y2="83" stroke="#2563EB" stroke-width="2" marker-end="url(#arJ)"/>

        <rect x="420" y="50" width="78" height="66" rx="8" fill="#ECFDF5" stroke="#10B981"/>
        <text x="459" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#065F46">双编码器</text>
        <text x="459" y="96" text-anchor="middle" font-size="9" fill="#059669">位置+力矩</text>
      </svg>`;
  }
  // 6C. 灵巧手与末端执行器：四大末端形态对比图
  else if (id === "rt_dex_hand") {
    caption = "四大末端执行器形态与商业权衡对比（成本/耐用度 vs 通用泛化上限）";
    svg = `
      <svg viewBox="0 0 520 154" width="100%" style="display:block;height:auto">
        <rect x="8" y="12" width="118" height="130" rx="9" fill="#ECFDF5" stroke="#6EE7B7"/>
        <text x="67" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">二指工业夹爪</text>
        <rect x="52" y="42" width="30" height="16" rx="3" fill="#059669"/>
        <rect x="46" y="58" width="7" height="28" rx="2" fill="#047857"/>
        <rect x="81" y="58" width="7" height="28" rx="2" fill="#047857"/>
        <rect x="57" y="68" width="20" height="16" rx="2" fill="#A7F3D0" stroke="#059669"/>
        <text x="67" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#065F46">便宜皮实 · 80%场景</text>
        <text x="67" y="126" text-anchor="middle" font-size="8.5" fill="#475569">CNC / 盒装 / 料箱</text>

        <rect x="136" y="12" width="118" height="130" rx="9" fill="#EFF6FF" stroke="#93C5FD"/>
        <text x="195" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">真空吸盘末端</text>
        <rect x="187" y="42" width="16" height="22" rx="3" fill="#2563EB"/>
        <polygon points="175,76 215,76 205,64 185,64" fill="#3B82F6"/>
        <rect x="172" y="78" width="46" height="12" rx="2" fill="#DBEAFE" stroke="#2563EB"/>
        <text x="195" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#1E40AF">极速单面吸附</text>
        <text x="195" y="126" text-anchor="middle" font-size="8.5" fill="#475569">密集药盒 / 软包装袋</text>

        <rect x="264" y="12" width="118" height="130" rx="9" fill="#F5F3FF" stroke="#C4B5FD"/>
        <text x="323" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4C1D95">五指灵巧手</text>
        <rect x="307" y="64" width="32" height="24" rx="6" fill="#7C3AED"/>
        <line x1="311" y1="64" x2="309" y2="45" stroke="#5B21B6" stroke-width="4" stroke-linecap="round"/>
        <line x1="319" y1="64" x2="319" y2="41" stroke="#5B21B6" stroke-width="4" stroke-linecap="round"/>
        <line x1="327" y1="64" x2="328" y2="43" stroke="#5B21B6" stroke-width="4" stroke-linecap="round"/>
        <line x1="335" y1="64" x2="338" y2="49" stroke="#5B21B6" stroke-width="4" stroke-linecap="round"/>
        <line x1="307" y1="76" x2="296" y2="66" stroke="#5B21B6" stroke-width="4" stroke-linecap="round"/>
        <text x="323" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#5B21B6">6-20+ DoF 通用上限</text>
        <text x="323" y="126" text-anchor="middle" font-size="8.5" fill="#475569">用人类工具 · 贵且易损</text>

        <rect x="392" y="12" width="120" height="130" rx="9" fill="#FFFBEB" stroke="#FCD34D"/>
        <text x="452" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">气电快换末端</text>
        <rect x="432" y="44" width="40" height="14" rx="4" fill="#0F172A"/>
        <line x1="452" y1="58" x2="452" y2="70" stroke="#D97706" stroke-width="2" stroke-dasharray="2 2"/>
        <rect x="414" y="72" width="24" height="16" rx="4" fill="#FDE68A" stroke="#D97706"/><text x="426" y="83" text-anchor="middle" font-size="8" fill="#92400E">夹爪</text>
        <rect x="441" y="72" width="24" height="16" rx="4" fill="#FDE68A" stroke="#D97706"/><text x="453" y="83" text-anchor="middle" font-size="8" fill="#92400E">吸盘</text>
        <rect x="468" y="72" width="28" height="16" rx="4" fill="#FDE68A" stroke="#D97706"/><text x="482" y="83" text-anchor="middle" font-size="8" fill="#92400E">拧紧</text>
        <text x="452" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="#92400E">10秒自主切换工具</text>
        <text x="452" y="126" text-anchor="middle" font-size="8.5" fill="#475569">当下商业性价比之王</text>
      </svg>`;
  }
  // 6D. 多模态传感器套件：机器人全身传感器分布图
  else if (id === "rt_sensors") {
    caption = "具身机器人全身多模态传感器空间布局图（头、躯干、腕、指、足端协同感知）";
    svg = `
      <svg viewBox="0 0 520 156" width="100%" style="display:block;height:auto">
        <!-- Center Robot Silhouette -->
        <circle cx="260" cy="34" r="14" fill="#0F172A"/>
        <rect x="242" y="52" width="36" height="44" rx="8" fill="#1E293B"/>
        <line x1="242" y1="60" x2="212" y2="92" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
        <line x1="278" y1="60" x2="308" y2="92" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
        <line x1="251" y1="96" x2="245" y2="140" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
        <line x1="269" y1="96" x2="275" y2="140" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
        <!-- Sensor dots -->
        <circle cx="260" cy="30" r="4" fill="#38BDF8"/>
        <circle cx="260" cy="70" r="4" fill="#34D399"/>
        <circle cx="212" cy="92" r="4" fill="#F59E0B"/>
        <circle cx="308" cy="92" r="4" fill="#A78BFA"/>
        <circle cx="245" cy="140" r="4" fill="#FB7185"/>

        <!-- Left Callouts -->
        <rect x="12" y="12" width="164" height="36" rx="7" fill="#E0F2FE" stroke="#38BDF8"/>
        <text x="94" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#0369A1">头部：RGB-D + LiDAR + 麦阵</text>
        <text x="94" y="42" text-anchor="middle" font-size="8.5" fill="#0284C7">全局建图、导航避障、远场听音</text>
        <line x1="176" y1="30" x2="255" y2="30" stroke="#38BDF8" stroke-dasharray="3 2"/>

        <rect x="12" y="66" width="164" height="36" rx="7" fill="#FFFBEB" stroke="#F59E0B"/>
        <text x="94" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#92400E">腕部：近景相机 + 六维力</text>
        <text x="94" y="96" text-anchor="middle" font-size="8.5" fill="#B45309">消除抓取最后 10cm 遮挡与测力</text>
        <line x1="176" y1="84" x2="208" y2="92" stroke="#F59E0B" stroke-dasharray="3 2"/>

        <rect x="12" y="114" width="164" height="32" rx="7" fill="#FFF1F2" stroke="#FB7185"/>
        <text x="94" y="134" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9F1239">足端/关节：编码器 + 接触感知</text>
        <line x1="176" y1="130" x2="241" y2="140" stroke="#FB7185" stroke-dasharray="3 2"/>

        <!-- Right Callouts -->
        <rect x="344" y="42" width="164" height="36" rx="7" fill="#ECFDF5" stroke="#34D399"/>
        <text x="426" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#065F46">躯干中心：高频 IMU 惯导</text>
        <text x="426" y="72" text-anchor="middle" font-size="8.5" fill="#059669">1kHz 姿态倾角与抗推加速度</text>
        <line x1="344" y1="62" x2="265" y2="70" stroke="#34D399" stroke-dasharray="3 2"/>

        <rect x="344" y="94" width="164" height="36" rx="7" fill="#F5F3FF" stroke="#A78BFA"/>
        <text x="426" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#4C1D95">指尖：视触觉 / 电子皮肤</text>
        <text x="426" y="124" text-anchor="middle" font-size="8.5" fill="#6D28D9">微纹理感知与毫秒级滑移检测</text>
        <line x1="344" y1="110" x2="312" y2="94" stroke="#A78BFA" stroke-dasharray="3 2"/>
      </svg>`;
  }
  // 6E. 端侧异构算力 / 实时总线与安全 MCU
  else if (["rt_compute", "rt_comm_bus", "bd_sdk_fw", "bd_safety_cert"].includes(id)) {
    caption = "端侧双域隔离架构（AI 算力域 ↔ 实时控制/硬件安全 MCU ↔ EtherCAT 1kHz 总线）";
    svg = `
      <svg viewBox="0 0 520 148" width="100%" style="display:block;height:auto">
        <defs><marker id="arS" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs>
        <rect x="10" y="14" width="152" height="54" rx="8" fill="#EFF6FF" stroke="#3B82F6"/>
        <text x="86" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">AI 异构算力域</text>
        <text x="86" y="54" text-anchor="middle" font-size="9.2" fill="#3B82F6">Jetson Orin · 感知/VLA</text>

        <rect x="10" y="80" width="152" height="54" rx="8" fill="#FEF2F2" stroke="#EF4444"/>
        <text x="86" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#991B1B">实时控制 + 安全 MCU</text>
        <text x="86" y="120" text-anchor="middle" font-size="9.2" fill="#DC2626">RT-Linux · 硬件急停 STO</text>

        <line x1="164" y1="41" x2="198" y2="66" stroke="#334155" stroke-width="1.8" marker-end="url(#arS)"/>
        <line x1="164" y1="107" x2="198" y2="82" stroke="#DC2626" stroke-width="2" marker-end="url(#arS)"/>

        <rect x="202" y="30" width="136" height="88" rx="9" fill="#0F172A"/>
        <text x="270" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F8FAFC">EtherCAT / CAN-FD</text>
        <text x="270" y="80" text-anchor="middle" font-size="10" fill="#34D399">1kHz 确定性实时总线</text>
        <text x="270" y="98" text-anchor="middle" font-size="9" fill="#94A3B8">抖动 &lt; 50μs · 防死机硬拦截</text>

        <line x1="340" y1="74" x2="372" y2="74" stroke="#334155" stroke-width="2" marker-end="url(#arS)"/>

        <rect x="376" y="24" width="134" height="100" rx="9" fill="#ECFDF5" stroke="#10B981"/>
        <text x="443" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">全身 30+ 电机节点</text>
        <text x="443" y="70" text-anchor="middle" font-size="9.5" fill="#047857">• 毫秒级同步下发力矩</text>
        <text x="443" y="88" text-anchor="middle" font-size="9.5" fill="#047857">• 回读编码器与温度</text>
        <text x="443" y="106" text-anchor="middle" font-size="9.5" fill="#DC2626">• 异常 &lt;5ms 切断动力</text>
      </svg>`;
  }
  // 6F. 电池与热管理 / 自动换电补能
  else if (["rt_power", "bz_power_sta"].includes(id)) {
    caption = "动力电池 BMS、主动风道散热与 24h 自动回充 / 3 分钟热插拔换电闭环";
    svg = `
      <svg viewBox="0 0 520 148" width="100%" style="display:block;height:auto">
        <defs><marker id="arPw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs>
        <rect x="10" y="20" width="144" height="108" rx="10" fill="#ECFDF5" stroke="#10B981"/>
        <text x="82" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">高倍率锂电 + BMS</text>
        <rect x="34" y="56" width="96" height="28" rx="6" fill="#10B981"/>
        <text x="82" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">续航 2–4 小时</text>
        <text x="82" y="104" text-anchor="middle" font-size="9" fill="#047857">承受双足峰值大电流</text>
        <text x="82" y="118" text-anchor="middle" font-size="8.8" fill="#047857">电芯均衡与 SOH 监控</text>

        <line x1="156" y1="74" x2="186" y2="74" stroke="#059669" stroke-width="2" marker-end="url(#arPw)"/>

        <rect x="190" y="20" width="144" height="108" rx="10" fill="#FFFBEB" stroke="#F59E0B"/>
        <text x="262" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">功耗分配与主动散热</text>
        <text x="262" y="68" text-anchor="middle" font-size="9.5" fill="#B45309">• 算力板 60–150W 散热</text>
        <text x="262" y="88" text-anchor="middle" font-size="9.5" fill="#B45309">• 大关节持续温升防降额</text>
        <text x="262" y="108" text-anchor="middle" font-size="9.5" fill="#B45309">• 风道与 IP 防护平衡</text>

        <line x1="336" y1="74" x2="366" y2="74" stroke="#059669" stroke-width="2" marker-end="url(#arPw)"/>

        <rect x="370" y="20" width="140" height="108" rx="10" fill="#0F172A"/>
        <text x="440" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#F8FAFC">24h 补能策略</text>
        <rect x="384" y="56" width="112" height="26" rx="5" fill="#1E293B" stroke="#38BDF8"/>
        <text x="440" y="73" text-anchor="middle" font-size="9.2" fill="#7DD3FC">波谷自动视觉回充</text>
        <rect x="384" y="88" width="112" height="26" rx="5" fill="#1E293B" stroke="#34D399"/>
        <text x="440" y="105" text-anchor="middle" font-size="9.2" fill="#6EE7B7">3 分钟自动换电柜</text>
      </svg>`;
  }
  // 6G. 机电降本与量产烤机标定（S1）
  else if (["bd_me_bom", "bd_mfg_qa"].includes(id)) {
    caption = "从实验室样机到千台量产一致性工程链路（DFM 降本 → 产线自动标定 → 7×24h 烤机准出）";
    svg = `
      <svg viewBox="0 0 520 144" width="100%" style="display:block;height:auto">
        <defs><marker id="arM" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0F172A"/></marker></defs>
        <rect x="10" y="22" width="146" height="100" rx="9" fill="#EFF6FF" stroke="#3B82F6"/>
        <text x="83" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">DFM / BOM 降本</text>
        <text x="83" y="70" text-anchor="middle" font-size="9.2" fill="#2563EB">• 国产核心部件替代</text>
        <text x="83" y="88" text-anchor="middle" font-size="9.2" fill="#2563EB">• 模块快拆 15min 维修</text>
        <text x="83" y="106" text-anchor="middle" font-size="9.2" fill="#2563EB">• 线束防疲劳寿命设计</text>

        <line x1="158" y1="72" x2="184" y2="72" stroke="#0F172A" stroke-width="2" marker-end="url(#arM)"/>

        <rect x="188" y="22" width="146" height="100" rx="9" fill="#EEF2FF" stroke="#6366F1"/>
        <text x="261" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#312E81">产线自动化标定</text>
        <text x="261" y="70" text-anchor="middle" font-size="9.2" fill="#4F46E5">• 关节机械零位标定</text>
        <text x="261" y="88" text-anchor="middle" font-size="9.2" fill="#4F46E5">• 多相机手眼外参标定</text>
        <text x="261" y="106" text-anchor="middle" font-size="9.2" fill="#4F46E5">• 写入机身 EEPROM</text>

        <line x1="336" y1="72" x2="362" y2="72" stroke="#0F172A" stroke-width="2" marker-end="url(#arM)"/>

        <rect x="366" y="22" width="144" height="100" rx="9" fill="#ECFDF5" stroke="#10B981"/>
        <text x="438" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">7×24h 烤机与一致性</text>
        <text x="438" y="70" text-anchor="middle" font-size="9.2" fill="#047857">• 筛除早期硬件失效</text>
        <text x="438" y="88" text-anchor="middle" font-size="9.2" fill="#047857">• 保障千台表现一致</text>
        <text x="438" y="106" text-anchor="middle" font-size="9.2" fill="#047857">• 同套模型跨机即用</text>
      </svg>`;
  }
  // 7. Data Pyramid (Teleop / UMI / Video / Synth / Clean / Recipe)
  else if (["bd_teleop", "bd_umi", "bd_video_data", "bd_synth_gen", "bd_clean_label", "bd_recipe"].includes(id)) {
    caption = "具身智能「多源数据金字塔」与清洗配方流水线示意图";
    svg = `
      <svg viewBox="0 0 520 156" width="100%" style="display:block;height:auto">
        <defs><marker id="arD" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#4F46E5"/></marker></defs>
        <!-- Pyramid on Left -->
        <polygon points="116,14 70,54 162,54" fill="#2563EB"/>
        <text x="116" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">真机遥操</text>
        <polygon points="66,58 166,58 198,96 34,96" fill="#4F46E5"/>
        <text x="116" y="81" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">UMI 便携 + 仿真扩增</text>
        <polygon points="30,100 202,100 226,138 6,138" fill="#0F172A"/>
        <text x="116" y="123" text-anchor="middle" font-size="9.5" font-weight="700" fill="#E2E8F0">互联网海量第一视角人类视频</text>

        <text x="168" y="34" font-size="8.5" fill="#2563EB">↑ 高纯度/成本高</text>
        <text x="116" y="151" text-anchor="middle" font-size="8.5" fill="#64748B">↓ 越往下规模越大、边际成本越低</text>

        <line x1="234" y1="78" x2="268" y2="78" stroke="#4F46E5" stroke-width="2" marker-end="url(#arD)"/>

        <!-- Pipeline on Right -->
        <rect x="272" y="14" width="238" height="128" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
        <text x="391" y="35" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">DataOps 清洗与配方引擎</text>
        <rect x="286" y="45" width="210" height="24" rx="5" fill="#EFF6FF" stroke="#93C5FD"/>
        <text x="391" y="61" text-anchor="middle" font-size="9.5" fill="#1E40AF">1. 多模态时钟对齐 + 剔除死帧/废轨迹</text>
        <rect x="286" y="75" width="210" height="24" rx="5" fill="#EEF2FF" stroke="#A5B4FC"/>
        <text x="391" y="91" text-anchor="middle" font-size="9.5" fill="#3730A3">2. VLM 自动细粒度切片 &amp; LeRobot 格式</text>
        <rect x="286" y="105" width="210" height="24" rx="5" fill="#ECFDF5" stroke="#6EE7B7"/>
        <text x="391" y="121" text-anchor="middle" font-size="9.5" fill="#065F46">3. 科学配方配比 → 送入预训练/微调</text>
      </svg>`;
  }
  // 8. Simulation / RL / Model Training / Sim2Real / Eval / Flywheel
  else if (["bd_sim_engine", "bd_urdf_id", "bd_scene_twin", "bd_dr", "bd_pretrain", "bd_wm_train", "bd_rl_train", "bd_posttrain", "bd_quant", "bd_sim_eval", "bd_sim2real", "bd_real_eval", "bd_badcase"].includes(id)) {
    caption = "Real2Sim2Real 与现场 Bad Case 数据回流闭环示意图";
    svg = `
      <svg viewBox="0 0 520 154" width="100%" style="display:block;height:auto">
        <defs>
          <marker id="arG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker>
          <marker id="arA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#D97706"/></marker>
        </defs>
        <rect x="12" y="16" width="114" height="54" rx="9" fill="#F5F3FF" stroke="#8B5CF6"/>
        <text x="69" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4C1D95">仿真与域随机化</text>
        <text x="69" y="55" text-anchor="middle" font-size="9" fill="#7C3AED">Isaac / 3DGS / DR</text>

        <line x1="128" y1="43" x2="154" y2="43" stroke="#059669" stroke-width="2" marker-end="url(#arG)"/>

        <rect x="158" y="16" width="116" height="54" rx="9" fill="#EFF6FF" stroke="#3B82F6"/>
        <text x="216" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">训推与端侧量化</text>
        <text x="216" y="55" text-anchor="middle" font-size="9" fill="#2563EB">VLA / RL / FP8 加速</text>

        <line x1="276" y1="43" x2="302" y2="43" stroke="#059669" stroke-width="2" marker-end="url(#arG)"/>

        <rect x="306" y="16" width="96" height="54" rx="9" fill="#ECFDF5" stroke="#10B981"/>
        <text x="354" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">仿真/真机评测</text>
        <text x="354" y="55" text-anchor="middle" font-size="9" fill="#059669">黑盒准出 TCR</text>

        <line x1="404" y1="43" x2="428" y2="43" stroke="#059669" stroke-width="2" marker-end="url(#arG)"/>

        <rect x="432" y="16" width="78" height="54" rx="9" fill="#0F172A"/>
        <text x="471" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">真机运行</text>
        <text x="471" y="55" text-anchor="middle" font-size="9" fill="#34D399">Sim2Real</text>

        <!-- Flywheel Return -->
        <rect x="96" y="96" width="328" height="44" rx="9" fill="#FFFBEB" stroke="#F59E0B" stroke-dasharray="4 3"/>
        <text x="260" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">现场 Bad Case 自动化回流飞轮（Shadow Mode）</text>
        <text x="260" y="131" text-anchor="middle" font-size="9.5" fill="#B45309">失败切片 + 接管正样本 → 预标注入库 + 仿真对抗重现 → 周级 OTA 进化</text>

        <path d="M471 72 L471 118 L428 118" fill="none" stroke="#D97706" stroke-width="2" marker-end="url(#arA)"/>
        <path d="M94 118 L69 118 L69 74" fill="none" stroke="#D97706" stroke-width="2" marker-end="url(#arA)"/>
      </svg>`;
  }
  // 9. HITL 1:N Remote Operations & Delivery
  else if (["bz_hitl_route", "bz_hitl_ops", "bz_hrc_safety", "bz_site_survey", "bz_sop"].includes(id)) {
    caption = "1:N 远程接管坐席（HITL）架构图：用 5% 低成本远控把 95% 自主能力变成 99.9% 商业交付";
    svg = `
      <svg viewBox="0 0 520 152" width="100%" style="display:block;height:auto">
        <defs><marker id="arO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#D97706"/></marker></defs>
        <!-- Left: Multiple Robots -->
        <rect x="10" y="14" width="114" height="32" rx="7" fill="#ECFDF5" stroke="#10B981"/>
        <text x="67" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#065F46">机台 #01 · 自主作业</text>
        <rect x="10" y="54" width="114" height="36" rx="7" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.8"/>
        <text x="67" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#991B1B">机台 #02 · 异常求助!</text>
        <rect x="10" y="98" width="114" height="32" rx="7" fill="#ECFDF5" stroke="#10B981"/>
        <text x="67" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#065F46">机台 #03~08 · 自主</text>

        <line x1="126" y1="72" x2="164" y2="72" stroke="#D97706" stroke-width="2" marker-end="url(#arO)"/>

        <rect x="168" y="36" width="128" height="72" rx="9" fill="#FFFBEB" stroke="#F59E0B"/>
        <text x="232" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">异常路由 &amp; WebRTC</text>
        <text x="232" y="78" text-anchor="middle" font-size="9.5" fill="#B45309">延迟 &lt; 150ms 图传</text>
        <text x="232" y="94" text-anchor="middle" font-size="9" fill="#B45309">附带失败前 5s 上下文</text>

        <line x1="298" y1="72" x2="332" y2="72" stroke="#D97706" stroke-width="2" marker-end="url(#arO)"/>

        <rect x="336" y="16" width="174" height="114" rx="10" fill="#0F172A"/>
        <text x="423" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#F8FAFC">1 名远程坐席（管 8 台）</text>
        <rect x="350" y="48" width="146" height="24" rx="5" fill="#1E293B" stroke="#38BDF8"/>
        <text x="423" y="64" text-anchor="middle" font-size="9.5" fill="#7DD3FC">80%：点选目标 5 秒脱困</text>
        <rect x="350" y="78" width="146" height="24" rx="5" fill="#1E293B" stroke="#F59E0B"/>
        <text x="423" y="94" text-anchor="middle" font-size="9.5" fill="#FCD34D">20%：手柄/VR 30 秒遥操</text>
        <text x="423" y="120" text-anchor="middle" font-size="9" fill="#34D399">接管轨迹自动沉淀为训练集</text>
      </svg>`;
  }
  // 10. Business Integration / Studio / Fleet Ops / Workcell / RNV
  else {
    caption = "B 端部署态业务闭环示意图（客户单流 → 低代码编排/机队运维 → 标准作业单元 → RNV 商业账本）";
    svg = `
      <svg viewBox="0 0 520 150" width="100%" style="display:block;height:auto">
        <defs><marker id="arE" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs>
        <rect x="10" y="20" width="106" height="106" rx="9" fill="#EFF6FF" stroke="#3B82F6"/>
        <text x="63" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">客户业务单流</text>
        <text x="63" y="68" text-anchor="middle" font-size="9.5" fill="#2563EB">MES / PLC</text>
        <text x="63" y="86" text-anchor="middle" font-size="9.5" fill="#2563EB">WMS / OMS</text>
        <text x="63" y="106" text-anchor="middle" font-size="9" fill="#64748B">自动接单回写</text>

        <line x1="118" y1="73" x2="144" y2="73" stroke="#059669" stroke-width="2" marker-end="url(#arE)"/>

        <rect x="148" y="20" width="114" height="106" rx="9" fill="#EEF2FF" stroke="#6366F1"/>
        <text x="205" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312E81">编排与机队运维</text>
        <text x="205" y="68" text-anchor="middle" font-size="9.5" fill="#4F46E5">低代码 Skill 台</text>
        <text x="205" y="86" text-anchor="middle" font-size="9.5" fill="#4F46E5">端云降级 / OTA</text>
        <text x="205" y="106" text-anchor="middle" font-size="9" fill="#64748B">预测维护监控</text>

        <line x1="264" y1="73" x2="290" y2="73" stroke="#059669" stroke-width="2" marker-end="url(#arE)"/>

        <rect x="294" y="20" width="102" height="106" rx="9" fill="#0F172A"/>
        <text x="345" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">Workcell 现场</text>
        <text x="345" y="68" text-anchor="middle" font-size="9.5" fill="#93C5FD">微规范单元</text>
        <text x="345" y="86" text-anchor="middle" font-size="9.5" fill="#93C5FD">换电 / 快换站</text>
        <text x="345" y="106" text-anchor="middle" font-size="9" fill="#34D399">24h 持续产出</text>

        <line x1="398" y1="73" x2="424" y2="73" stroke="#059669" stroke-width="2" marker-end="url(#arE)"/>

        <rect x="428" y="20" width="84" height="106" rx="9" fill="#ECFDF5" stroke="#10B981"/>
        <text x="470" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">RNV 账本</text>
        <text x="470" y="70" text-anchor="middle" font-size="9.5" fill="#047857">替代产出</text>
        <text x="470" y="88" text-anchor="middle" font-size="9.5" fill="#DC2626">-折旧运维</text>
        <text x="470" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">= 净值回本</text>
      </svg>`;
  }

  return `
    <div class="visual-card">
      <div class="visual-head">
        <span>原理 / 结构图解</span>
        <span class="hint-text">矢量示意图</span>
      </div>
      <div class="visual-svg-box">${svg}</div>
      <div class="visual-caption">${caption}</div>
    </div>`;
};
