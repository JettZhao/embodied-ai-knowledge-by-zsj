/**
 * 具身智能专业名词深度原理词典 & 概念级矢量图解（v1.3）
 * - 支持正文内自动高亮专业名词，点击弹出右侧抽屉/弹窗查看：
 *   1. 一句话白话定义
 *   2. 底层实现原理（分步拆解，讲清“怎么实现的”）
 *   3. 概念原理图解（SVG 示意图）
 *   4. 真实工程示例与 PM 视角提醒
 */

window.TERM_WIKI = {
  /* ==================== 一、交互与认知大脑 ==================== */
  beamforming_aec: {
    title: "波束成形与回声消除（Beamforming & AEC）",
    category: "多模态交互",
    aliases: ["波束成形", "回声消除", "AEC", "声源定位", "远场麦阵"],
    oneLiner: "让机器人在嘈杂房间和自身电机噪音中，像装了“定向聚光灯”一样只听清目标说话人的声音。",
    howItWorks: [
      "1. 声波到达阵列中不同麦克风存在微秒级时间差（TDOA），算法据此反算出说话人的空间方位角（声源定位）。",
      "2. 波束成形（Beamforming）对各麦克风信号施加精确延迟补偿后叠加：目标方向人声同相增强，侧面噪音与电机声反相抵消。",
      "3. 回声消除（AEC）拿到机器人自己喇叭正在播的参考音频，经自适应滤波器预测并减掉回声，使人类能在机器人说话时随时打断。"
    ],
    examples: "头部环状 4–6 麦阵列（常见于服务/交互人形机器人），配合端侧降噪芯片实现 3–5 米远场唤醒与 <500ms 全双工打断。",
    pmNote: "机器人比智能音箱更难在“关节电机近场高频啸叫”会随动作变化，硬件立项时麦阵必须远离风扇与大减速器并做减震隔离。",
    visualKey: "beamforming"
  },
  affordance: {
    title: "物理可操作性（Affordance）",
    category: "具身认知规划",
    aliases: ["Affordance", "可操作性"],
    oneLiner: "不只是认出“这是个杯子”，而是看懂“杯柄可以捏、杯口朝上不能倒、抽屉把手要往外拉”。",
    howItWorks: [
      "1. 视觉编码器提取场景图像与 3D 点云，识别物体几何部位而非整体标签。",
      "2. Affordance 预测头在物体表面生成热力图或关键点+作用方向向量（例如门把手的按压点与旋转弧线）。",
      "3. 结合当前机器人自身臂展、夹爪开度与负载上限，过滤掉“理论上能抓但本机够不到/拿不动”的无效方案。"
    ],
    examples: "SayCan、VoxPoser、ManipLLM 等模型利用 Affordance 避免大模型规划出“去抓滚烫锅身”或“推开拉门”的荒唐动作。",
    pmNote: "通用 VLM 最大的短板就是缺 Affordance 直觉；落地时常通过 3D 关键点热力图或前置可达性校验补齐这一环。",
    visualKey: "affordance"
  },
  kv_cache: {
    title: "KV-Cache（键值缓存）",
    category: "大模型推理优化",
    aliases: ["KV-Cache"],
    oneLiner: "把大模型已经算过的历史视频帧和对话上下文“记在显存草稿纸上”，避免每生成一步就从头重算一遍。",
    howItWorks: [
      "1. Transformer 自注意力计算需要为每个历史 Token 生成 Key（键）和 Value（值）向量。",
      "2. 开启 KV-Cache 后，历史 Token 的 K/V 直接缓存复用，新来一帧图像或新输出一个动作 Token 只需计算当前步增量。",
      "3. 在长视频流具身任务中，通过滑窗裁剪或 Token 压缩丢弃冗余静态背景帧，防止端侧显存爆炸。"
    ],
    examples: "端侧 7B VLM/VLA 开启 KV-Cache 复用后，连续决策帧延迟可从数百毫秒压低至几十毫秒级。",
    pmNote: "端侧芯片（如 Jetson Orin）显存极宝贵，KV-Cache 大小直接限制机器人能记住多长的连续操作视频窗口。",
    visualKey: "kv_cache"
  },
  behavior_tree: {
    title: "行为树与状态机（Behavior Tree & FSM）",
    category: "技能调度与编排",
    aliases: ["行为树", "Behavior Tree", "状态机", "FSM", "Skill Registry"],
    oneLiner: "把复杂的机器人任务写成模块化积木流程，明确规定“先做什么、失败怎么重试、卡死往哪兜底”。",
    howItWorks: [
      "1. 行为树（BT）以树形节点组织任务：顺序节点（Sequence，依次执行全成功才算成）、选择节点（Fallback，首选失败自动走备选兜底）。",
      "2. 运行时引擎按固定频率（如 10–30Hz）从根节点向下发 Tick 脉冲，实时检查安全条件（如电量/障碍物）并抢占中断。",
      "3. 每个叶子节点绑定 Skill Registry 中的一个原子技能（既可以是传统导航，也可以是一个 VLA 神经策略），返回 Success / Running / Failure。"
    ],
    examples: "工业界 ROS2 Nav2、Skill Studio 低代码编排画布底层几乎全部基于行为树（BehaviorTree.CPP）构建。",
    pmNote: "它是“大模型泛化”与“工业级确定性验收”的最佳粘合剂——让 AI 在行为树划定的安全框架内发挥，出了错立刻能定位到具体节点。",
    visualKey: "behavior_tree"
  },

  /* ==================== 二、VLA 与世界模型策略 ==================== */
  action_chunking: {
    title: "动作分块预测（Action Chunking）",
    category: "具身策略模型",
    aliases: ["Action Chunking", "动作分块", "动作块"],
    oneLiner: "模型看一眼画面，不是只憋出“下一毫秒动 1 毫米”，而是一口气规划好未来连续 0.5–1 秒的一整段流畅动作。",
    howItWorks: [
      "1. 传统单步预测（1-step Policy）在面对“从左边绕或右边绕都行”的演示数据时，容易左右摇摆抖动，且微小误差迅速累积。",
      "2. Action Chunking（源自 ACT / Diffusion Policy / π0）让策略一次前向推理输出未来连续 H 步（如 16–50 步）的目标轨迹序列。",
      "3. 执行端一边平滑播放当前动作块，一边异步计算下一个动作块，并通过时间加权融合（Temporal Ensemble）消除块与块之间的接缝抖动。"
    ],
    examples: "ALOHA、π0、GR00T、V3-0 等主流 VLA 均以 Action Chunking 为核心输出机制，大幅提升叠衣、插拔等精细操作流畅度。",
    pmNote: "Chunk 长度是关键权衡：块越长动作越丝滑、抗人类示教停顿越强，但面对突发外力撞击时的实时反应会变钝。",
    visualKey: "action_chunking"
  },
  diffusion_flow: {
    title: "扩散策略与流匹配（Diffusion Policy & Flow Matching）",
    category: "具身策略模型",
    aliases: ["Diffusion", "Flow Matching", "扩散策略", "流匹配"],
    oneLiner: "把“画画的扩散模型”搬来生成机械臂动作——从一团随机噪声里，几步雕塑出最丝滑精准的操作轨迹。",
    howItWorks: [
      "1. 人类完成同一任务常有多种合法走法（如绕过杯子左侧或右侧）；传统均方误差回归会把两种走法取平均，结果直接撞向杯子正中间！",
      "2. Diffusion / Flow Matching 学习的是条件动作概率分布：推理时从纯高斯噪声出发，以视觉图像和语言为引导，沿最优流场迭代去噪 5–10 步，直接采样出一条清晰的合法轨迹。",
      "3. Flow Matching（如 π0 采用）把弯曲的扩散去噪路径拉直为直线传输，用更少去噪步数实现同等精度，端侧推理速度更快。"
    ],
    examples: "Physical Intelligence π0（Flow Matching）、哥大 Diffusion Policy、NVIDIA GR00T 均采用此路线作为动作专家头。",
    pmNote: "它解释了为什么 2025-2026 年的机器人动作突然不再像以前那样“卡顿抽搐”，而是呈现出接近人类的丝滑轨迹。",
    visualKey: "flow_matching"
  },
  world_model: {
    title: "世界模型与潜空间预测（World Model & WAM）",
    category: "具身大模型",
    aliases: ["World Model", "世界模型", "Latent WAM", "SimpleWAM", "JEPA", "VGM"],
    oneLiner: "在机器人脑子里建一个“物理直觉模拟器”：还没真正伸手，先推演一下这么推杯子会不会倒。",
    howItWorks: [
      "1. 编码器将当前视觉帧压缩为紧凑的潜空间状态向量（Latent State）或视觉 Token。",
      "2. 动力学预测网络输入“当前状态 + 候选动作”，预测下一刻物理世界的演化结果（物体位移、倾倒、遮挡变化）。",
      "3. 潜空间路线（JEPA / WAM）跳过耗时耗算力的像素渲染，只预测对动作关键的物理特征，可将端侧推理压到 <50ms。"
    ],
    examples: "至简动力 SimpleWAM、逐际动力 VGM（视频生成动作）、NVIDIA Cosmos 世界基础模型。",
    pmNote: "真机动作数据极贵，世界模型的核心商业价值在于“用海量互联网无标签视频学物理常识”，大幅降低对昂贵遥操数据的依赖。",
    visualKey: "world_model"
  },
  ik_motion_plan: {
    title: "逆运动学与无碰撞规划（IK & RRT* / A*）",
    category: "传统运动规划",
    aliases: ["逆运动学", "IK", "RRT*", "A*", "OMPL", "MoveIt", "cuRobo"],
    oneLiner: "已知手掌想去抓取的三维坐标，反算出肩、肘、腕 7 个关节该各自转多少度，并保证整条手臂绝不撞到货架。",
    howItWorks: [
      "1. 正运动学（FK）是已知关节角算手在哪；逆运动学（IK）反过来，已知手想去的目标 6D 位姿，通过雅可比矩阵迭代或解析法反求所有关节角度。",
      "2. 7 自由度机械臂有无穷多组解（冗余自由度），规划器（如 RRT*、OMPL、GPU 并行 cuRobo）在关节配置空间里搜索出远离障碍物、最顺滑的无碰撞曲线。",
      "3. 移动底盘则用 A* / Hybrid A* 在 2D/3D 地图上搜出全局最短避障路线。"
    ],
    examples: "工业机械臂 MoveIt、NVIDIA cuRobo（GPU 毫秒级无碰撞轨迹求解）是大范围移动与避障的标准底座。",
    pmNote: "神经网络不保证绝对不撞机台，工程上常采用“传统 IK/无碰撞规划负责大范围安全接近 + VLA 负责最后 15cm 精细接触”。",
    visualKey: "ik_plan"
  },

  /* ==================== 三、小脑运控与动力学 ==================== */
  zmp_wbc: {
    title: "全身运动控制与零力矩点（WBC & ZMP / MPC）",
    category: "小脑运控",
    aliases: ["WBC", "Whole-Body Control", "ZMP", "零力矩点", "CoM", "质心", "MPC", "QP-WBC", "QP"],
    oneLiner: "双足机器人站稳不倒的物理秘诀：每毫秒算一遍全身几十个关节怎么协同发力，把“受力平衡点”死死锁在脚底支撑范围内。",
    howItWorks: [
      "1. 零力矩点（ZMP）是地面反作用力让机身不发生倾覆的等效作用点；只要 ZMP 落在双脚围成的“支撑多边形”内，机器人就不会向前或侧翻。",
      "2. 模型预测控制（MPC）向前推演未来几百毫秒的质心（CoM）与落脚点轨迹；QP-WBC（二次规划全身控制）则在 1000Hz 下把平衡、防碰撞、手臂追踪按优先级写成数学约束，实时解出每个关节的最优力矩 τ。",
      "3. 现代学习型 WBC（WBT）进一步用强化学习替代手工动力学建模，显著增强抗打滑和受外力猛推时的稳态恢复。"
    ],
    examples: "逐际动力 LimX-WBT、宇树 H1/G1 全身控制、波士顿动力 Atlas 动态平衡。",
    pmNote: "这就是为什么机器人干活时“防摔永远排第一优先级”——一旦上半身举重物导致 ZMP 飘出脚掌范围，小脑会立刻牺牲手臂精度先迈步稳住身体。",
    visualKey: "zmp_wbc"
  },
  impedance_force: {
    title: "阻抗与导纳柔顺力控（Impedance & Admittance Control）",
    category: "力控与精密操作",
    aliases: ["阻抗控制", "导纳控制", "阻抗/导纳控制", "柔顺力控", "力位混合"],
    oneLiner: "用算法给坚硬的金属机械臂套上一层“虚拟弹簧和海绵”，碰到硬物时柔和卸力不撞坏，插孔歪 1 毫米能顺势滑进去。",
    howItWorks: [
      "1. 传统位置控制会死磕目标坐标：哪怕差 0.5 毫米撞在金属壁上，电机也会把电流拉爆直接顶弯工件或烧毁减速器。",
      "2. 阻抗控制建立力与位置偏差的虚拟弹簧-阻尼方程：F = K·Δx + D·ẋ（K 是软硬刚度，D 是防震阻尼）。外力越大，允许偏让越多。",
      "3. 导纳控制则通过腕部六维力传感器实时读出接触力 F，反算出该往哪退让多少位移 Δx 再交给位置环执行，极适合高精度插装与恒力擦拭。"
    ],
    examples: "CNC 机床精密装夹、3C 内存条/排线插拔、擦玻璃及人机安全碰撞卸力。",
    pmNote: "没有柔顺力控的机器人就像“失去痛觉的铁棒”——只要视觉有几毫米误差，刚性接触任务就必卡死或撞毁。",
    visualKey: "impedance"
  },
  loco_manipulation: {
    title: "全身移动操作（Loco-manipulation）",
    category: "小脑运控",
    aliases: ["Loco-manipulation", "移动操作"],
    oneLiner: "打破“先走到位停死、再伸手抓”的机器人割裂态，像人一样边迈步、边弯腰探身、边用双手推门或搬箱子。",
    howItWorks: [
      "1. 传统机器人把底盘移动（Locomotion）和手臂抓取（Manipulation）当成两个互不沟通的子系统，遇到重门或地上物品手臂够不到就束手无策。",
      "2. Loco-manipulation 在统一的全身控制空间里联合优化下肢迈步、腰部屈伸与双臂轨迹，利用下肢反作用力帮手臂推拉重物。",
      "3. 实时补偿行走带来的躯干晃动，保证机身起伏时末端手爪在世界坐标系中依然纹丝不动。"
    ],
    examples: "逐际动力 Oli 一镜到底自主移动取衣收纳、至简动力 i7 Pro 移动上下料。",
    pmNote: "工程落地时要务实权衡：纯搬运/推门必须全身耦合，但毫米级精密插装仍建议“走到位稳住重心再精细操作”。",
    visualKey: "zmp_wbc"
  },

  /* ==================== 四、感知、建图与状态估计 ==================== */
  pose_6d: {
    title: "6D 物体位姿与点云（6D Pose & RGB-D）",
    category: "视觉感知",
    aliases: ["6D 位姿", "6D 姿态", "6D 物体位姿", "RGB-D", "手眼标定"],
    oneLiner: "不只是在平面照片里框出物体，而是精确算出物体在三维空间里的“位置（XYZ）+ 歪了多少度（横滚/俯仰/偏航）”。",
    howItWorks: [
      "1. RGB-D 深度相机（双目立体、结构光或 ToF）同时采集彩色图与每个像素的物理距离，还原出三维点云。",
      "2. 实例分割先抠出目标物体点云，再通过模板配准或深度学习网络（如 FoundationPose）解算出 3 个平移自由度（X/Y/Z）+ 3 个旋转自由度（Roll/Pitch/Yaw）。",
      "3. 经由“手眼标定外参矩阵”，将相机坐标系下的 6D 位姿精确转换到机器人基座坐标系下，供机械臂规划抓取。"
    ],
    examples: "工业料箱无序分拣（Bin Picking）、药房标准药盒定位、腕部近景消遮挡精细对准。",
    pmNote: "深度相机天然怕“透明玻璃、镜面反光、纯黑吸光”，遇到这类 SKU 必须叠加防反光补光或深度补全模型。",
    visualKey: "pose_6d"
  },
  slam_3dgs: {
    title: "V-SLAM 与 3D 高斯泼溅（SLAM & 3DGS）",
    category: "定位建图与重建",
    aliases: ["V-SLAM", "SLAM", "3DGS", "3D Gaussian Splatting", "Scene Graph", "3D 场景图", "3D 语义场景图"],
    oneLiner: "SLAM 让机器人边走边画地图并知道自己在哪；3DGS 则是用无数彩色半透明 3D 椭球极速重建照片级逼真三维世界。",
    howItWorks: [
      "1. SLAM（同步定位与建图）通过匹配连续帧激光点云或视觉特征点，结合 IMU 里程计推算自身位姿，并在回到熟悉地点时“回环检测”消除累积漂移。",
      "2. 在几何地图上叠加 VLM 物体识别结果，生成层级化的 3D 语义场景图（房间 → 货架 → 具体药盒/门把手），让大模型能用自然语言查坐标。",
      "3. 3DGS（3D Gaussian Splatting）用数百万个带位置、颜色、透明度的 3D 高斯椭球拟合真实空间，手机绕拍一圈几分钟就能生成逼真可渲染的仿真资产。"
    ],
    examples: "工厂/药房自主导航、Real2Sim 快速扫描真实车间重建高保真仿真训练场景。",
    pmNote: "3DGS 极大降低了“给每个客户建仿真场景”的昂贵美术成本，但目前只有外观没有物理属性，仍需结合网格碰撞体使用。",
    visualKey: "slam_3dgs"
  },
  ekf_state: {
    title: "扩展卡尔曼滤波状态估计（EKF & IMU）",
    category: "本体状态估计",
    aliases: ["EKF", "扩展卡尔曼滤波", "IMU", "因子图", "状态估计"],
    oneLiner: "高频融合“带噪点的多个传感器”，像老练飞行员的仪表盘一样，每毫秒给出最稳、不飘移的机身真实姿态与速度。",
    howItWorks: [
      "1. 单靠 IMU（加速度计+陀螺仪）积分算速度几秒就会漂移飞掉；单靠腿部关节编码器算位移，一旦脚底打滑数据立刻失真。",
      "2. EKF 采用“预测-观测修正”两步循环：先用 IMU 运动学预测下一毫秒姿态，再用足底接触与编码器观测值按各自噪声置信度（卡尔曼增益）加权修正。",
      "3. 以 500–1000Hz 稳定输出无跳变的机身倾角、线速度与角速度，直接喂给小脑 WBC 维持平衡。"
    ],
    examples: "几乎所有双足、四足机器人的底层状态估计核心标配。",
    pmNote: "如果机器人平地无缘无故突然剧烈抖动或原地抽搐摔倒，排查顺序第一项往往是 IMU 零偏漂移或状态估计发散。",
    visualKey: "ekf"
  },
  tactile_6axis: {
    title: "六维力矩与视触觉传感（6-Axis F/T & GelSight）",
    category: "触觉与力觉感知",
    aliases: ["六维力", "六维力矩", "GelSight", "视触觉", "电子皮肤"],
    oneLiner: "给机器人装上“手感”——手腕感知推拉扭转六个方向的力，指尖看清物体表面纹理和刚要滑落的瞬间。",
    howItWorks: [
      "1. 腕部六维力传感器内置精密应变片或光学微形变结构，实时解耦测出沿 X/Y/Z 轴的推拉力（Fx/Fy/Fz）以及绕三轴的旋转力矩（Tx/Ty/Tz）。",
      "2. 视触觉传感器（如 GelSight）在指尖覆盖一层带反光涂层的透明硅胶，内部微型相机配三色 LED 照亮硅胶受压凹陷，把接触力与滑移直接转化成高分辨率图像。",
      "3. 结合力觉与触觉信号，机器人能在视觉完全被手掌挡死的最后 1 厘米盲操拧螺丝、插线束或捏稳鸡蛋。"
    ],
    examples: "精密轴孔装配（腕部六维力）、Dexterous Hand 指尖触觉滑移防掉落控制。",
    pmNote: "目前六维力单颗仍偏贵、硅胶触觉耐磨寿命有限；产品选型时要算清“该场景是否真的需要指尖触觉，还是腕部六维力/电流力控就够用”。",
    visualKey: "tactile_6axis"
  },

  /* ==================== 五、核心机电硬件与总线 ==================== */
  qdd_actuator: {
    title: "准直驱关节与三大传动对比（QDD / 谐波 / 滚柱丝杠）",
    category: "核心执行器硬件",
    aliases: ["QDD", "准直驱", "谐波减速器", "行星减速器", "滚柱丝杠", "行星滚柱丝杠", "无框力矩电机"],
    oneLiner: "决定机器人“力气多大、准不准、耐不耐摔、多少钱”的核心肌肉——不同部位必须配不同减速传动方案。",
    howItWorks: [
      "1. 电机本身高转速低力气，必须搭配减速机构放大扭矩（就像自行车挂低速档爬坡）。",
      "2. QDD 准直驱（大扭矩无框电机 + 低减速比行星减速器）：齿轮摩擦极小、易反驱、极其耐冲击，落地瞬间像弹簧肌肉一样吸能，还能直接用电流精准控力（下肢动态步态首选）。",
      "3. 谐波减速器利用柔轮弹性形变传动，体积小、零背隙、精度极高但怕重摔（上肢手臂首选）；行星滚柱丝杠把旋转变超高推力直线运动，载重大且自锁，常用于承重膝踝推杆。"
    ],
    examples: "宇树/逐际下肢广泛采用 QDD 行星关节；上肢精密臂多用绿的谐波；Tesla Optimus 下肢大量采用行星滚柱丝杠。",
    pmNote: "关节执行器占整机 BOM 一半以上！读懂这三种传动的成本与特性，就能一眼看透各家主机厂硬件路线为什么长这样。",
    visualKey: "actuator_compare"
  },
  foc_control: {
    title: "磁场定向控制（FOC）",
    category: "电机底层驱动",
    aliases: ["FOC", "FOC 驱动标定"],
    oneLiner: "电机的“精准油门”——把交流电分解为专门管出力的电流分量，让关节在低速重载时也能丝滑安静地输出精确力矩。",
    howItWorks: [
      "1. 通过高精编码器实时读取电机转子角度，利用 Clark / Park 数学变换将三相交流电转换为随转子旋转的直轴（Id，产磁）和交轴（Iq，产力矩）直流分量。",
      "2. 令 Id = 0，直接按比例精准闭环控制 Iq 电流（频率高达 20kHz），实现“要多少牛米力矩就输出多少牛米”。",
      "3. 相比传统方波控制，FOC 显著消除低速顿挫噪音、提升能效并赋予机器人细腻的电流力控手感。"
    ],
    examples: "所有现代无刷力矩关节模组内置驱动板的底层核心算法。",
    pmNote: "FOC 电流环标定一致性差，会导致同款两台机器出力手感完全不同，是量产一致性测试的必检项。",
    visualKey: "ethercat_sto"
  },
  ethercat_sto: {
    title: "EtherCAT 实时总线与硬件急停（STO）",
    category: "实时通信与功能安全",
    aliases: ["EtherCAT", "CAN-FD", "STO", "安全力矩关断", "RT-Linux"],
    oneLiner: "EtherCAT 是全身 30 个电机的“微秒级同步神经干线”；STO 则是绕过所有软件、物理断电保命的“硬核保险丝”。",
    howItWorks: [
      "1. EtherCAT 采用“飞读飞写（Processing on the fly）”机制：主站发出一帧以太网报文串行穿过全身 30 个关节，每个关节在纳秒级顺手拿走自己的指令、填上自己的传感器回传，1 毫秒内完成全机 1kHz 同步闭环。",
      "2. 搭配 RT-Linux 实时内核确保控制线程准时唤醒（抖动 <50μs），不被 AI 大模型卡顿干扰。",
      "3. STO（Safe Torque Off）由独立安全芯片控制：一旦拍下急停或监测超限，直接从硬件电路切断电机驱动桥供电，哪怕主控彻底死机也能 <5ms 停止施力。"
    ],
    examples: "全尺寸人形（如 Oli、远征、H1）普遍采用 EtherCAT 1kHz 贯穿全身关节 + 独立安全 MCU 回路。",
    pmNote: "车规/工业客户审核安全性时，绝不相信“AI 软件里写了 if 安全判断”，只认独立硬件级 STO 熔断回路。",
    visualKey: "ethercat_sto"
  },

  /* ==================== 六、仿真、数据与模型训练 ==================== */
  sim2real_dr: {
    title: "Sim2Real 与域随机化（Domain Randomization）",
    category: "仿真与迁移",
    aliases: ["Sim2Real", "Real2Sim2Real", "Sim-to-Real", "域随机化", "Domain Randomization", "系统辨识"],
    oneLiner: "在虚拟电脑里低成本练出绝世武功，并通过故意制造各种恶劣扰动，让策略一上真机就能直接打实战。",
    howItWorks: [
      "1. 系统辨识先测准真机质量、惯量、摩擦与通信延迟，尽可能让仿真物理贴近现实。",
      "2. 域随机化（DR）在仿真训练中随机狂改地面滑度、手拎重物克数、灯光色温与外力推搡——逼迫神经网络把真实世界当成它见过的无数随机变体中的普通一种。",
      "3. Real2Sim2Real 更进一步：先用 3DGS 把客户真实车间扫进仿真大规模强化训练，再一键切换 SDK IP 部署回真机。"
    ],
    examples: "逐际动力 SDK 本地仿真切真机 IP 无缝部署、宇树/NVIDIA Isaac Lab 强化学习步态零样本上真机。",
    pmNote: "行走运控的 Sim2Real 已经非常成熟；但柔性物体（软袋/衣物）接触操作的仿真差距仍大，必须靠真机数据闭环补齐。",
    visualKey: "sim2real"
  },
  rl_actor_critic: {
    title: "非对称强化学习（PPO & Asymmetric Actor-Critic）",
    category: "运控与策略训练",
    aliases: ["PPO", "SAC", "Actor-Critic", "非对称 Actor-Critic", "奖励函数", "Reward Shaping"],
    oneLiner: "训练时给教练开“上帝透视挂”加速指导，上场考试时让选手只凭真实传感器就能发挥出顶级水平。",
    howItWorks: [
      "1. 强化学习（如 PPO）在 GPU 仿真里同时开 4096 个机器人试错，按奖励函数（走稳加分、摔倒/费电扣分）自动优化动作策略。",
      "2. 非对称 Actor-Critic 把网络拆成两个：打分教练（Critic）训练时能直接看到仿真上帝真值（真实地面摩擦、精确质心速度），极其精准地指导更新；",
      "3. 实际部署上真机的只有执行选手（Actor），它只依赖真实 IMU 和编码器历史序列，却继承了教练教出的隐式物理直觉。"
    ],
    examples: "几乎所有现代双足/四足盲走抗干扰、爬楼梯、摔倒自恢复运控策略的标准训练范式。",
    pmNote: "它巧妙绕开了“真机装不起昂贵地面摩擦力传感器”的硬件限制，用仿真训练时的特权信息换真机部署时的极简传感。",
    visualKey: "actor_critic"
  },
  umi_mimicgen: {
    title: "便携采数与仿真扩增（UMI & MimicGen）",
    category: "数据引擎降本",
    aliases: ["UMI", "MimicGen", "LeRobot", "RLDS"],
    oneLiner: "破解“真机数采太贵太慢”的两大省钱神器：UMI 甩掉昂贵机器人直接拿夹爪采数，MimicGen 把 10 条数据自动裂变成 10000 条。",
    howItWorks: [
      "1. UMI（手持同构夹爪）装上和真机一模一样的腕部鱼眼相机与空间追踪模块，几千元一套，普通人拿去真实商店/家庭干活就能低成本采出高多样性数据。",
      "2. MimicGen 拿到 10 条人类演示后，把轨迹拆成相对物体的局部子段，在仿真中随机挪动桌椅物体位置，自动重新规划衔接并检验物理成功，批量生成上万条有效轨迹。",
      "3. 多源数据最终统一转为 LeRobot / RLDS 标准格式入库，方便全公司不同模型混训复用。"
    ],
    examples: "斯坦福 UMI 体系、NVIDIA MimicGen 合成数据管线、HuggingFace LeRobot 开源数据生态。",
    pmNote: "谁能把单条有效真机等效数据成本压低 10 倍，谁就能在具身“数据军备竞赛”里率先跑赢商业模型。",
    visualKey: "umi_mimicgen"
  },
  lora_quant: {
    title: "轻量化微调与端侧量化（LoRA / SFT / FP8 / TensorRT）",
    category: "模型微调与部署",
    aliases: ["LoRA", "SFT", "FP8", "INT8", "QAT", "TensorRT", "蒸馏剪枝", "灾难性遗忘"],
    oneLiner: "LoRA 是给通用大模型插一张“轻量场景技能卡”；量化与 TensorRT 则是把庞然大物压缩进机载芯片里毫秒级飞奔。",
    howItWorks: [
      "1. LoRA 冻结基座大模型 99% 参数不动，只在旁边外挂极小低秩矩阵（<1% 参数）做下游场景 SFT 微调，既省显存、收敛快，又彻底避免“学会新任务忘掉旧任务”（灾难性遗忘）。",
      "2. 端侧量化把 16 位浮点权重压缩到 FP8/INT8，配合量化感知训练（QAT）保住精细抓取坐标精度，显存减半、带宽压力骤降。",
      "3. TensorRT 编译引擎进一步合并冗余算子，将 6B–7B 具身模型压到边缘芯片 <50ms 实时推理。"
    ],
    examples: "单一通用 VLA 基座 + 几十个客户工位独立 LoRA 技能包（换线只需切换几十 MB 插件权重）。",
    pmNote: "这是支撑“Skill Store 技能商店”和“小时级换线交付”的核心工程技术——没有 LoRA 与端侧加速，每个客户都要重训整个大模型根本赚不到钱。",
    visualKey: "lora_quant"
  },

  /* ==================== 七、商业交付、运维与经济账 ==================== */
  mes_opcua: {
    title: "工业业务集成协议（MES / PLC / OPC-UA / Modbus）",
    category: "企业级系统集成",
    aliases: ["MES", "PLC", "WMS", "OMS", "OPC-UA", "Modbus"],
    oneLiner: "让机器人听懂工厂机床和商业订单系统的“行业普通话”，实现自动接单、安全开关机床门与自动报工。",
    howItWorks: [
      "1. MES（制造执行系统）管生产工单与良率；WMS/OMS 管仓储库位与线上零售订单；PLC 则是直接控制机床门、传送带、安全光幕的工业硬控制器。",
      "2. 机器人通过标准化工业网关（OPC-UA 现代安全协议 / Modbus 经典串口以太网协议）与 PLC 实时握手：“机床加工完开门 → 机器人伸手换料 → 退出确认 → 机床关门加工”。",
      "3. 作业完成自动回写 MES/OMS 核销单据，形成无人化业务闭环。"
    ],
    examples: "至简动力 CNC 具身产线与机床联锁、无人药房机器人直连美团/京东健康 OMS 自动接单拣药。",
    pmNote: "B 端大项目 40% 的延期都死在“和客户老旧 IT/PLC 接口联调”；提前沉淀标准协议适配网关能把交付周期砍半。",
    visualKey: "mes_plc"
  },
  hitl_webrtc: {
    title: "1:N 远程接管与超低延迟图传（HITL & WebRTC）",
    category: "人机协同商业杠杆",
    aliases: ["HITL", "WebRTC", "1:N", "远程接管", "MTBF", "MTTR"],
    oneLiner: "在机器人还做不到 100% 全能的当下，用 1 个后台坐席远程兜底 8 台现场机，同时把每次救场免费变成训练数据。",
    howItWorks: [
      "1. 当现场机器遇到超纲遮挡或连续重试失败，安全熔断悬停并经由 WebRTC（点对点 UDP 超低延迟音视频，<150ms）把多视角画面秒级推给后台空闲坐席。",
      "2. 坐席优先用极简“点选目标/微调路径”在 5 秒内帮机器脱困，极难情况再切手柄/VR 遥操 30 秒搞定，随后一键交还自主模式。",
      "3. 系统自动把这 30 秒高质量人类脱困轨迹入库微调，下周模型学会后同类异常不再求助，运维比（1:N）越滚越高。"
    ],
    examples: "前置仓夜间多店值守坐席台、柔性产线班长远程异常脱困工作台。",
    pmNote: "算 ROI 时一定要盯紧 1:N 配比：1:1 陪护必亏钱，做到 1:8 以上配合低门槛点选介入，商业经济账立刻翻正！",
    visualKey: "hitl_flow"
  },
  ota_ab: {
    title: "车规级 A/B 双分区 OTA 与金丝雀灰度",
    category: "机队运维保障",
    aliases: ["OTA", "A/B 双分区", "金丝雀灰度", "差分升级"],
    oneLiner: "像给飞行中的飞机换引擎却绝不坠机：在备用槽装好新版、先挑 1% 机器试飞，有一点不对劲 1 秒切回老版本。",
    howItWorks: [
      "1. 机身存储划分完全独立的 A/B 两套系统分区：当前在 A 分区干活时，后台闲时静默下载差分补丁包并写入 B 分区，全程不停产。",
      "2. 充电窗口重启切入 B 分区，自动运行传感器、总线、基础关节自检；若任何一项报错或启动失败，引导程序自动秒级回滚 A 分区（永不变砖）。",
      "3. 发布节奏严格执行 1% 试点 → 10% 观察 48h → 全网放量，把软件 Bug 的爆炸半径锁死在极小范围。"
    ],
    examples: "智能电动汽车（特斯拉/理想）标配 OTA 架构向千台级具身机队的直接工程平移。",
    pmNote: "这是你在车企练就的绝对降维打击能力——当主机厂从 10 台样机走向 1000 台客户现场机时，没有车规级 OTA 迟早出大事故。",
    visualKey: "ota_ab"
  },
  rnv_raas: {
    title: "机器人净值与 RaaS 商业账本（RNV & RaaS）",
    category: "商业化度量",
    aliases: ["RNV", "机器人净值", "RaaS", "Capex", "Opex", "稼动率"],
    oneLiner: "不看机器人多会翻跟头，只算一张硬账：它干活替老板赚/省的钱，扣掉折旧和后台运维后到底是不是正数。",
    howItWorks: [
      "1. 核心净值公式：RNV =（替代人力薪资社保 × 任务有效率 + 增量营收/止损） − （硬件折旧摊销 + 后台 1:N 接管与维护成本）。",
      "2. 有效稼动率 = 真正干有效活的时间 ÷ 总排班时间（扣掉充电、卡顿等接管、故障停机），直接决定分母产出。",
      "3. RaaS（按月订阅）把客户买断设备的 Capex 重资本门槛，转化为直接对标“夜班员工月薪”的 Opex 预算，大幅加速 B 端签约。"
    ],
    examples: "逐际动力提出的 RNV 商业价值标尺、工厂两班倒 18-24 个月回本测算模型。",
    pmNote: "B 端客户老板永远只关心两件事：第一，别影响我正常生产（稳定安全）；第二，两年内能不能帮我把买机器的钱真省回来（RNV > 0）。",
    visualKey: "rnv_waterfall"
  }
};

/**
 * 为名词弹窗渲染精准的概念级原理图解（SVG）
 */
window.renderTermVisual = function (visualKey) {
  const wrap = (svg, cap) => `
    <div class="term-visual-box">
      <div class="term-visual-svg">${svg}</div>
      <div class="term-visual-cap">${cap}</div>
    </div>`;

  switch (visualKey) {
    case "beamforming":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <circle cx="48" cy="66" r="16" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
          <text x="48" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#1E3A8A">说话人</text>
          <path d="M72 52 Q96 66 72 80" fill="none" stroke="#2563EB" stroke-width="2"/>
          <path d="M84 44 Q112 66 84 88" fill="none" stroke="#3B82F6" stroke-width="1.8" opacity="0.7"/>
          <polygon points="118,66 226,28 226,104" fill="#2563EB" opacity="0.12"/>
          <rect x="228" y="24" width="22" height="84" rx="6" fill="#0F172A"/>
          <circle cx="239" cy="40" r="4" fill="#38BDF8"/><circle cx="239" cy="58" r="4" fill="#38BDF8"/><circle cx="239" cy="76" r="4" fill="#38BDF8"/><circle cx="239" cy="94" r="4" fill="#38BDF8"/>
          <text x="239" y="122" text-anchor="middle" font-size="9" fill="#334155">麦阵</text>
          <text x="168" y="22" text-anchor="middle" font-size="9.5" fill="#DC2626">✗ 侧面电机/环境噪声反相抵消</text>
          <rect x="278" y="22" width="190" height="38" rx="7" fill="#ECFDF5" stroke="#10B981"/>
          <text x="373" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#065F46">波束成形：目标方向同相增强</text>
          <rect x="278" y="72" width="190" height="38" rx="7" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="373" y="95" text-anchor="middle" font-size="10" font-weight="700" fill="#92400E">AEC：减掉自播回声 → 支持打断</text>
          <line x1="252" y1="54" x2="276" y2="41" stroke="#059669" stroke-width="1.8"/>
          <line x1="252" y1="78" x2="276" y2="91" stroke="#D97706" stroke-width="1.8"/>
        </svg>`,
        "原理图：多麦阵利用声波微秒时差锁定人声波束，同时经 AEC 消除自播回声实现随时打断"
      );

    case "action_chunking":
      return wrap(
        `<svg viewBox="0 0 480 138" width="100%" style="display:block;height:auto">
          <rect x="8" y="10" width="222" height="118" rx="9" fill="#FEF2F2" stroke="#FCA5A5"/>
          <text x="119" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991B1B">传统单步预测（易抖动卡顿）</text>
          <polyline points="26,96 58,64 88,92 122,56 154,88 188,60 212,78" fill="none" stroke="#DC2626" stroke-width="2.2"/>
          <text x="119" y="114" text-anchor="middle" font-size="9" fill="#B91C1C">每帧孤立决策 → 误差累积 + 遇多解左右摇摆</text>

          <rect x="248" y="10" width="224" height="118" rx="9" fill="#ECFDF5" stroke="#6EE7B7"/>
          <text x="360" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">Action Chunking（一次预测 H 步）</text>
          <path d="M266 96 C 300 44, 344 50, 384 68 S 432 82, 456 54" fill="none" stroke="#059669" stroke-width="2.8"/>
          <circle cx="266" cy="96" r="3.5" fill="#059669"/><circle cx="308" cy="61" r="3.5" fill="#059669"/><circle cx="352" cy="58" r="3.5" fill="#059669"/><circle cx="396" cy="72" r="3.5" fill="#059669"/><circle cx="456" cy="54" r="3.5" fill="#059669"/>
          <rect x="262" y="42" width="104" height="60" rx="5" fill="none" stroke="#10B981" stroke-dasharray="3 2"/>
          <text x="360" y="114" text-anchor="middle" font-size="8.8" fill="#047857">Chunk 1 与 Chunk 2 重叠平滑融合</text>
        </svg>`,
        "原理图：Action Chunking 一次输出连续 H 步轨迹并重叠平滑融合，彻底消除单步抖动"
      );

    case "flow_matching":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <defs><marker id="arFM" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#4F46E5"/></marker></defs>
          <rect x="10" y="22" width="100" height="86" rx="9" fill="#F1F5F9" stroke="#94A3B8"/>
          <text x="60" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">纯高斯噪声</text>
          <circle cx="42" cy="68" r="2.5" fill="#64748B"/><circle cx="58" cy="82" r="2.5" fill="#64748B"/><circle cx="76" cy="62" r="2.5" fill="#64748B"/><circle cx="68" cy="92" r="2.5" fill="#64748B"/><circle cx="48" cy="88" r="2.5" fill="#64748B"/><circle cx="80" cy="80" r="2.5" fill="#64748B"/>
          <path d="M116 65 C 168 32, 224 96, 286 65" fill="none" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="4 3"/>
          <text x="200" y="34" text-anchor="middle" font-size="9" fill="#64748B">传统 Diffusion：弯曲多步去噪</text>
          <line x1="116" y1="65" x2="282" y2="65" stroke="#4F46E5" stroke-width="2.8" marker-end="url(#arFM)"/>
          <text x="200" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4F46E5">Flow Matching：直线流场极速去噪（5–10步）</text>
          <rect x="292" y="18" width="178" height="94" rx="9" fill="#EEF2FF" stroke="#6366F1"/>
          <text x="381" y="39" text-anchor="middle" font-size="10" font-weight="700" fill="#312E81">多模态合法轨迹采样</text>
          <path d="M314 78 Q380 42 448 76" fill="none" stroke="#059669" stroke-width="2.2"/>
          <path d="M314 78 Q380 104 448 76" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="3 2"/>
          <circle cx="381" cy="76" r="9" fill="#EF4444" opacity="0.85"/>
          <text x="381" y="79" text-anchor="middle" font-size="8" fill="#fff">障</text>
          <text x="381" y="106" text-anchor="middle" font-size="8.5" fill="#3730A3">只选清晰左绕或右绕，绝不取平均撞障碍</text>
        </svg>`,
        "原理图：Flow Matching 将噪声沿直线流场快速雕塑为合法无碰撞动作，完美解决多解平均撞墙问题"
      );

    case "zmp_wbc":
      return wrap(
        `<svg viewBox="0 0 480 136" width="100%" style="display:block;height:auto">
          <rect x="10" y="12" width="194" height="112" rx="9" fill="#F5F3FF" stroke="#C4B5FD"/>
          <text x="107" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4C1D95">ZMP 必须在双脚支撑多边形内</text>
          <polygon points="56,104 158,104 142,84 72,84" fill="#DDD6FE" stroke="#7C3AED" stroke-width="1.5"/>
          <circle cx="107" cy="94" r="5" fill="#059669"/>
          <text x="107" y="118" text-anchor="middle" font-size="9" fill="#065F46">● 绿点 ZMP 在多边形内 → 稳态不倒</text>
          <circle cx="107" cy="54" r="6" fill="#DC2626"/>
          <line x1="107" y1="60" x2="107" y2="90" stroke="#DC2626" stroke-dasharray="3 2" stroke-width="1.6"/>
          <text x="140" y="57" font-size="9" font-weight="700" fill="#DC2626">质心 CoM</text>

          <rect x="216" y="12" width="254" height="112" rx="9" fill="#0F172A"/>
          <text x="343" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">WBC 1000Hz 实时求解闭环</text>
          <text x="343" y="58" text-anchor="middle" font-size="9.5" fill="#FCA5A5">优先级 1：平衡约束（锁死 ZMP + 防关节超限）</text>
          <text x="343" y="78" text-anchor="middle" font-size="9.5" fill="#C4B5FD">优先级 2：双臂末端轨迹追踪与接触力目标</text>
          <text x="343" y="102" text-anchor="middle" font-size="9.5" fill="#6EE7B7">QP 求解 → 输出全身 30+ 关节力矩 τ</text>
        </svg>`,
        "原理图：WBC 每毫秒在动力学与平衡优先级约束下求解关节力矩，将 ZMP 锁在双脚支撑面内"
      );

    case "impedance":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <rect x="14" y="24" width="76" height="82" rx="7" fill="#0F172A"/>
          <text x="52" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">机械臂末端</text>
          <!-- Virtual Spring + Damper -->
          <polyline points="90,46 116,46 126,34 140,58 154,34 168,58 182,46 212,46" fill="none" stroke="#2563EB" stroke-width="2.4"/>
          <text x="151" y="27" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563EB">虚拟弹簧刚度 K·Δx</text>
          <line x1="90" y1="86" x2="136" y2="86" stroke="#7C3AED" stroke-width="2.2"/>
          <rect x="136" y="74" width="32" height="24" fill="none" stroke="#7C3AED" stroke-width="2.2"/>
          <line x1="150" y1="78" x2="150" y2="94" stroke="#7C3AED" stroke-width="3"/>
          <line x1="150" y1="86" x2="212" y2="86" stroke="#7C3AED" stroke-width="2.2"/>
          <text x="151" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7C3AED">虚拟阻尼防震 D·ẋ</text>
          <rect x="212" y="24" width="66" height="82" rx="7" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
          <text x="245" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#065F46">接触物体</text>
          <text x="245" y="78" text-anchor="middle" font-size="9" fill="#059669">← 外力 F</text>
          <rect x="296" y="20" width="174" height="90" rx="9" fill="#EFF6FF" stroke="#93C5FD"/>
          <text x="383" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">F = K·Δx + D·ẋ</text>
          <text x="383" y="66" text-anchor="middle" font-size="9.5" fill="#334155">• 碰硬物自动柔和卸力不撞坏</text>
          <text x="383" y="84" text-anchor="middle" font-size="9.5" fill="#334155">• 轴孔偏差 1mm 顺倒角滑入</text>
          <text x="383" y="100" text-anchor="middle" font-size="9.5" fill="#059669">• 擦拭/打磨保持恒定压力</text>
        </svg>`,
        "原理图：阻抗/导纳控制用算法模拟“弹簧+阻尼”，把刚硬铁臂变成柔和抗误差的“人手”"
      );

    case "tactile_6axis":
      return wrap(
        `<svg viewBox="0 0 480 136" width="100%" style="display:block;height:auto">
          <rect x="10" y="12" width="218" height="112" rx="9" fill="#FFFBEB" stroke="#FCD34D"/>
          <text x="119" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">腕部六维力（3 力 + 3 力矩）</text>
          <circle cx="119" cy="76" r="14" fill="#F59E0B"/>
          <line x1="119" y1="76" x2="119" y2="42" stroke="#DC2626" stroke-width="2"/>
          <line x1="119" y1="76" x2="165" y2="76" stroke="#2563EB" stroke-width="2"/>
          <line x1="119" y1="76" x2="88" y2="100" stroke="#059669" stroke-width="2"/>
          <text x="136" y="47" font-size="9" fill="#DC2626" font-weight="700">Fz / Tz</text>
          <text x="168" y="79" font-size="9" fill="#2563EB" font-weight="700">Fx / Tx</text>
          <text x="52" y="104" font-size="9" fill="#059669" font-weight="700">Fy / Ty</text>

          <rect x="242" y="12" width="228" height="112" rx="9" fill="#F5F3FF" stroke="#C4B5FD"/>
          <text x="356" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4C1D95">指尖视触觉（GelSight 剖面）</text>
          <rect x="266" y="42" width="180" height="14" rx="4" fill="#CBD5E1"/>
          <text x="356" y="52" text-anchor="middle" font-size="8.5" fill="#0F172A">透明弹性硅胶层（接触物体凹陷变形）</text>
          <rect x="266" y="60" width="180" height="22" rx="4" fill="#EDE9FE" stroke="#8B5CF6"/>
          <text x="356" y="74" text-anchor="middle" font-size="8.5" fill="#5B21B6">三色 LED 照亮微形变 → 微型相机成像</text>
          <rect x="266" y="88" width="180" height="24" rx="5" fill="#0F172A"/>
          <text x="356" y="103" text-anchor="middle" font-size="9" fill="#34D399">实时算出三维受力分布与毫秒滑移信号</text>
        </svg>`,
        "原理图：腕部六维力测宏观推拉扭力，指尖视触觉通过硅胶形变光学成像看清微纹理与滑移"
      );

    case "actuator_compare":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <rect x="8" y="12" width="148" height="108" rx="9" fill="#EFF6FF" stroke="#93C5FD"/>
          <text x="82" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">QDD 行星准直驱</text>
          <text x="82" y="54" text-anchor="middle" font-size="9.2" fill="#2563EB">低减速比 (6~12:1)</text>
          <text x="82" y="74" text-anchor="middle" font-size="9" fill="#334155">✓ 极耐冲击、易反驱力控</text>
          <text x="82" y="92" text-anchor="middle" font-size="9" fill="#334155">✓ 下肢奔跑/抗推首选</text>
          <text x="82" y="109" text-anchor="middle" font-size="8.5" fill="#64748B">宇树 / 逐际下肢关节</text>

          <rect x="166" y="12" width="148" height="108" rx="9" fill="#ECFDF5" stroke="#6EE7B7"/>
          <text x="240" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">谐波减速器关节</text>
          <text x="240" y="54" text-anchor="middle" font-size="9.2" fill="#059669">高减速比 (50~100:1)</text>
          <text x="240" y="74" text-anchor="middle" font-size="9" fill="#334155">✓ 体积小、零背隙高精度</text>
          <text x="240" y="92" text-anchor="middle" font-size="9" fill="#DC2626">✗ 怕剧烈落地冲击崩齿</text>
          <text x="240" y="109" text-anchor="middle" font-size="8.5" fill="#64748B">上肢双臂精密定位首选</text>

          <rect x="324" y="12" width="148" height="108" rx="9" fill="#FFFBEB" stroke="#FCD34D"/>
          <text x="398" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">行星滚柱丝杠</text>
          <text x="398" y="54" text-anchor="middle" font-size="9.2" fill="#D97706">旋转 → 直线超高推力</text>
          <text x="398" y="74" text-anchor="middle" font-size="9" fill="#334155">✓ 承重极强、断电自锁</text>
          <text x="398" y="92" text-anchor="middle" font-size="9" fill="#DC2626">✗ 加工贵、抗侧冲复杂</text>
          <text x="398" y="109" text-anchor="middle" font-size="8.5" fill="#64748B">Optimus 膝踝直线推杆</text>
        </svg>`,
        "原理图：三大关节传动方案的核心物理特性对比，直接对应不同身体部位选型"
      );

    case "ethercat_sto":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <rect x="10" y="16" width="100" height="44" rx="7" fill="#0F172A"/>
          <text x="60" y="35" text-anchor="middle" font-size="10" font-weight="700" fill="#34D399">RT 主控 1kHz</text>
          <text x="60" y="50" text-anchor="middle" font-size="8.5" fill="#94A3B8">发出单帧飞读报文</text>
          <line x1="112" y1="38" x2="146" y2="38" stroke="#2563EB" stroke-width="2.2"/>
          <rect x="148" y="20" width="70" height="36" rx="6" fill="#EFF6FF" stroke="#3B82F6"/><text x="183" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E40AF">关节 #1</text>
          <line x1="220" y1="38" x2="246" y2="38" stroke="#2563EB" stroke-width="2.2"/>
          <rect x="248" y="20" width="70" height="36" rx="6" fill="#EFF6FF" stroke="#3B82F6"/><text x="283" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E40AF">关节 #2</text>
          <line x1="320" y1="38" x2="346" y2="38" stroke="#2563EB" stroke-width="2.2"/>
          <rect x="348" y="20" width="120" height="36" rx="6" fill="#EFF6FF" stroke="#3B82F6"/><text x="408" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E40AF">... 关节 #30 → 回传</text>

          <rect x="10" y="76" width="458" height="44" rx="8" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.8"/>
          <text x="239" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991B1B">独立硬件安全回路 STO（绕过 AI 与 OS）</text>
          <text x="239" y="112" text-anchor="middle" font-size="9" fill="#DC2626">拍急停 / 超温过流 / AI 死机 → 独立安全芯片 &lt;5ms 物理切断驱动供电</text>
        </svg>`,
        "原理图：EtherCAT 单帧串行飞读实现 1kHz 同步闭环，叠加独立硬件 STO 兜底保命"
      );

    case "actor_critic":
      return wrap(
        `<svg viewBox="0 0 480 136" width="100%" style="display:block;height:auto">
          <rect x="10" y="14" width="218" height="108" rx="9" fill="#EEF2FF" stroke="#818CF8"/>
          <text x="119" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312E81">训练期：Critic（开上帝视角）</text>
          <text x="119" y="56" text-anchor="middle" font-size="9.2" fill="#4338CA">可偷看仿真真值：摩擦/速度/外力</text>
          <rect x="30" y="70" width="178" height="36" rx="6" fill="#4F46E5"/>
          <text x="119" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">精准打分指导 PPO 快速收敛</text>

          <rect x="252" y="14" width="218" height="108" rx="9" fill="#ECFDF5" stroke="#34D399"/>
          <text x="361" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">部署期：仅留 Actor 上真机</text>
          <text x="361" y="56" text-anchor="middle" font-size="9.2" fill="#047857">仅输入真实 IMU + 关节编码器</text>
          <rect x="272" y="70" width="178" height="36" rx="6" fill="#059669"/>
          <text x="361" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">无需昂贵传感也能盲走抗摔</text>
        </svg>`,
        "原理图：非对称 Actor-Critic 用仿真特权真值加速训练，真机部署时只需最简传感器"
      );

    case "lora_quant":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <rect x="10" y="18" width="218" height="96" rx="9" fill="#EFF6FF" stroke="#93C5FD"/>
          <text x="119" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">LoRA 轻量技能插件（防遗忘）</text>
          <rect x="24" y="50" width="100" height="50" rx="6" fill="#0F172A"/>
          <text x="74" y="72" text-anchor="middle" font-size="9.5" font-weight="700" fill="#93C5FD">冻结大基座</text>
          <text x="74" y="88" text-anchor="middle" font-size="8.5" fill="#94A3B8">99% 权重不动</text>
          <text x="136" y="79" font-size="14" font-weight="800" fill="#2563EB">+</text>
          <rect x="150" y="50" width="66" height="50" rx="6" fill="#2563EB"/>
          <text x="183" y="72" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">LoRA 卡</text>
          <text x="183" y="88" text-anchor="middle" font-size="8" fill="#DBEAFE">&lt;1% 参数</text>

          <rect x="248" y="18" width="222" height="96" rx="9" fill="#ECFDF5" stroke="#6EE7B7"/>
          <text x="359" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">FP8 量化 + TensorRT 端侧加速</text>
          <rect x="262" y="52" width="84" height="44" rx="6" fill="#FEE2E2" stroke="#F87171"/>
          <text x="304" y="71" text-anchor="middle" font-size="9" font-weight="700" fill="#991B1B">FP16 原模型</text>
          <text x="304" y="86" text-anchor="middle" font-size="8.5" fill="#DC2626">14GB · 120ms</text>
          <text x="358" y="78" font-size="14" font-weight="800" fill="#059669">→</text>
          <rect x="374" y="52" width="84" height="44" rx="6" fill="#059669"/>
          <text x="416" y="71" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">FP8 + TRT</text>
          <text x="416" y="86" text-anchor="middle" font-size="8.5" fill="#D1FAE5">7GB · &lt;45ms</text>
        </svg>`,
        "原理图：LoRA 实现单一基座插拔多场景技能，FP8+TensorRT 将端侧推理压进 50ms 实时红线"
      );

    case "ota_ab":
      return wrap(
        `<svg viewBox="0 0 480 130" width="100%" style="display:block;height:auto">
          <rect x="12" y="18" width="180" height="94" rx="9" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
          <text x="102" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#065F46">A 分区（当前稳定运行）</text>
          <text x="102" y="64" text-anchor="middle" font-size="9.5" fill="#047857">白天正常接单作业不停产</text>
          <text x="102" y="86" text-anchor="middle" font-size="9" fill="#059669">若 B 启动异常 → 1秒自动回滚 A</text>

          <text x="236" y="62" text-anchor="middle" font-size="10" font-weight="700" fill="#2563EB">充电闲时切换</text>
          <text x="236" y="80" text-anchor="middle" font-size="16" font-weight="800" fill="#2563EB">⇄</text>

          <rect x="282" y="18" width="186" height="94" rx="9" fill="#EFF6FF" stroke="#3B82F6" stroke-dasharray="4 3"/>
          <text x="375" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1E3A8A">B 分区（后台静默写入新版）</text>
          <text x="375" y="64" text-anchor="middle" font-size="9.5" fill="#2563EB">差分包下发 + 签名校验</text>
          <text x="375" y="86" text-anchor="middle" font-size="9" fill="#4F46E5">1% 金丝雀 → 10% → 全量放量</text>
        </svg>`,
        "原理图：车规级 A/B 双分区实现后台静默下载、自检失败秒级回滚，杜绝千台现场机升砖"
      );

    case "rnv_waterfall":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <rect x="14" y="20" width="104" height="90" rx="8" fill="#EFF6FF" stroke="#3B82F6"/>
          <text x="66" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">+ 岗位产出</text>
          <text x="66" y="72" text-anchor="middle" font-size="9" fill="#2563EB">替代两班倒人工</text>
          <text x="66" y="90" text-anchor="middle" font-size="9" fill="#2563EB">+ 夜间增量/止损</text>
          <text x="131" y="70" text-anchor="middle" font-size="16" font-weight="800" fill="#DC2626">−</text>
          <rect x="144" y="20" width="96" height="90" rx="8" fill="#FEF2F2" stroke="#F87171"/>
          <text x="192" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991B1B">硬件折旧</text>
          <text x="192" y="72" text-anchor="middle" font-size="9" fill="#DC2626">整机与部署成本</text>
          <text x="192" y="90" text-anchor="middle" font-size="9" fill="#DC2626">按 3 年摊销</text>
          <text x="253" y="70" text-anchor="middle" font-size="16" font-weight="800" fill="#DC2626">−</text>
          <rect x="266" y="20" width="96" height="90" rx="8" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="314" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400E">运维陪护</text>
          <text x="314" y="72" text-anchor="middle" font-size="9" fill="#B45309">1:N 接管人工</text>
          <text x="314" y="90" text-anchor="middle" font-size="9" fill="#B45309">+ 耗材维保电费</text>
          <text x="375" y="70" text-anchor="middle" font-size="16" font-weight="800" fill="#059669">=</text>
          <rect x="388" y="20" width="82" height="90" rx="8" fill="#059669"/>
          <text x="429" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">RNV</text>
          <text x="429" y="72" text-anchor="middle" font-size="9" fill="#D1FAE5">机器人净值</text>
          <text x="429" y="90" text-anchor="middle" font-size="8.8" fill="#fff">必须 &gt; 0</text>
        </svg>`,
        "原理图：RNV 全口径商业账本——只有压低 1:N 陪护成本并拉高稼动率，净值才能为正"
      );

    case "affordance":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <defs><marker id="arAf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs>
          <rect x="12" y="16" width="144" height="100" rx="9" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="84" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#0F172A">普通识别（只认物体）</text>
          <rect x="46" y="48" width="54" height="46" rx="6" fill="#E2E8F0" stroke="#64748B"/>
          <path d="M100 56 C116 56 116 84 100 84" fill="none" stroke="#64748B" stroke-width="4"/>
          <text x="84" y="108" text-anchor="middle" font-size="9" fill="#64748B">标签：“这是一个杯子”</text>

          <line x1="162" y1="66" x2="196" y2="66" stroke="#059669" stroke-width="2.2" marker-end="url(#arAf)"/>

          <rect x="202" y="16" width="266" height="100" rx="9" fill="#ECFDF5" stroke="#34D399"/>
          <text x="335" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">Affordance（看懂“在哪抓、怎么用力”）</text>
          <rect x="234" y="48" width="54" height="46" rx="6" fill="#FEF2F2" stroke="#EF4444" stroke-dasharray="3 2"/>
          <text x="261" y="74" text-anchor="middle" font-size="8.5" fill="#DC2626">烫/禁抓</text>
          <path d="M288 56 C306 56 306 84 288 84" fill="none" stroke="#059669" stroke-width="5"/>
          <circle cx="302" cy="70" r="8" fill="#10B981" opacity="0.35"/><circle cx="302" cy="70" r="3.5" fill="#059669"/>
          <text x="386" y="62" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065F46">● 热力抓取点：杯柄中段</text>
          <text x="386" y="80" text-anchor="middle" font-size="9" fill="#047857">↑ 作用方向：竖直提起防倾倒</text>
          <text x="386" y="98" text-anchor="middle" font-size="8.8" fill="#475569">✓ 已校验本机臂展可达</text>
        </svg>`,
        "原理图：Affordance 在部位级标出可抓取热力点、施力方向与禁碰区，弥补通用视觉短板"
      );

    case "kv_cache":
      return wrap(
        `<svg viewBox="0 0 480 128" width="100%" style="display:block;height:auto">
          <rect x="10" y="16" width="214" height="96" rx="9" fill="#FEF2F2" stroke="#FCA5A5"/>
          <text x="117" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991B1B">无缓存：每步重算全量历史</text>
          <rect x="24" y="48" width="186" height="20" rx="4" fill="#FEE2E2"/><text x="117" y="62" text-anchor="middle" font-size="9" fill="#991B1B">Frame 1 + Frame 2 + ... + Frame N</text>
          <text x="117" y="92" text-anchor="middle" font-size="9.2" fill="#DC2626">计算量随时间平方暴涨 → 端侧卡死</text>

          <rect x="244" y="16" width="226" height="96" rx="9" fill="#ECFDF5" stroke="#34D399"/>
          <text x="357" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">KV-Cache：历史存显存，仅算新帧</text>
          <rect x="258" y="48" width="128" height="24" rx="4" fill="#0F172A"/><text x="322" y="64" text-anchor="middle" font-size="9" fill="#93C5FD">显存复用 K/V (1..N-1)</text>
          <text x="394" y="64" font-size="12" font-weight="800" fill="#059669">+</text>
          <rect x="406" y="48" width="52" height="24" rx="4" fill="#059669"/><text x="432" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">新帧 N</text>
          <text x="357" y="94" text-anchor="middle" font-size="9.2" fill="#047857">增量计算 → 延迟压至数十毫秒级</text>
        </svg>`,
        "原理图：KV-Cache 将历史视觉与语言特征缓存在显存直接复用，新帧只做增量注意力计算"
      );

    case "behavior_tree":
      return wrap(
        `<svg viewBox="0 0 480 138" width="100%" style="display:block;height:auto">
          <rect x="176" y="8" width="128" height="28" rx="6" fill="#0F172A"/>
          <text x="240" y="26" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">Root（10-30Hz Tick）</text>
          <line x1="240" y1="36" x2="120" y2="56" stroke="#64748B" stroke-width="1.6"/>
          <line x1="240" y1="36" x2="360" y2="56" stroke="#64748B" stroke-width="1.6"/>
          <rect x="48" y="56" width="144" height="26" rx="6" fill="#EFF6FF" stroke="#3B82F6"/>
          <text x="120" y="73" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E40AF">Sequence 顺序执行 [→]</text>
          <rect x="288" y="56" width="144" height="26" rx="6" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="360" y="73" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400E">Fallback 失败兜底 [?]</text>
          <line x1="90" y1="82" x2="62" y2="102" stroke="#3B82F6"/><line x1="150" y1="82" x2="178" y2="102" stroke="#3B82F6"/>
          <line x1="330" y1="82" x2="302" y2="102" stroke="#F59E0B"/><line x1="390" y1="82" x2="418" y2="102" stroke="#F59E0B"/>
          <rect x="14" y="102" width="96" height="26" rx="5" fill="#ECFDF5" stroke="#10B981"/><text x="62" y="119" text-anchor="middle" font-size="9" fill="#065F46">Skill: 导航到位</text>
          <rect x="130" y="102" width="96" height="26" rx="5" fill="#ECFDF5" stroke="#10B981"/><text x="178" y="119" text-anchor="middle" font-size="9" fill="#065F46">Skill: VLA 抓取</text>
          <rect x="254" y="102" width="96" height="26" rx="5" fill="#FEF3C7" stroke="#D97706"/><text x="302" y="119" text-anchor="middle" font-size="9" fill="#92400E">换视角重试 ≤2次</text>
          <rect x="370" y="102" width="96" height="26" rx="5" fill="#FEE2E2" stroke="#EF4444"/><text x="418" y="119" text-anchor="middle" font-size="9" fill="#991B1B">呼叫 1:N 接管</text>
        </svg>`,
        "原理图：行为树以顺序（→）和兜底（?）节点编排原子技能，兼顾 AI 泛化与确定性异常出口"
      );

    case "world_model":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <defs><marker id="arWM" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#4F46E5"/></marker></defs>
          <rect x="10" y="20" width="106" height="90" rx="8" fill="#EFF6FF" stroke="#60A5FA"/>
          <text x="63" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#1E3A8A">当前画面 z_t</text>
          <text x="63" y="68" text-anchor="middle" font-size="9.5" fill="#2563EB">+ 候选动作 a_t</text>
          <text x="63" y="88" text-anchor="middle" font-size="8.5" fill="#64748B">压缩至潜空间</text>
          <line x1="118" y1="65" x2="150" y2="65" stroke="#4F46E5" stroke-width="2" marker-end="url(#arWM)"/>
          <rect x="154" y="20" width="136" height="90" rx="9" fill="#0F172A"/>
          <text x="222" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">潜空间世界模型</text>
          <text x="222" y="70" text-anchor="middle" font-size="9.5" fill="#A5B4FC">脑内推演物理后果</text>
          <text x="222" y="90" text-anchor="middle" font-size="8.8" fill="#34D399">跳过像素渲染 &lt;50ms</text>
          <line x1="292" y1="48" x2="324" y2="38" stroke="#DC2626" stroke-width="1.8"/>
          <line x1="292" y1="82" x2="324" y2="92" stroke="#059669" stroke-width="2" marker-end="url(#arWM)"/>
          <rect x="328" y="16" width="142" height="42" rx="7" fill="#FEF2F2" stroke="#FCA5A5"/>
          <text x="399" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991B1B">✗ 动作 A：杯子倾倒</text>
          <text x="399" y="50" text-anchor="middle" font-size="8.5" fill="#DC2626">提前否决，绝不真做</text>
          <rect x="328" y="70" width="142" height="42" rx="7" fill="#ECFDF5" stroke="#34D399"/>
          <text x="399" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065F46">✓ 动作 B：平稳抓起</text>
          <text x="399" y="104" text-anchor="middle" font-size="8.5" fill="#059669">下发真机执行</text>
        </svg>`,
        "原理图：世界模型在行动前先在潜空间推演不同动作的物理后果，淘汰危险动作再执行"
      );

    case "ik_plan":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <rect x="10" y="14" width="218" height="104" rx="9" fill="#F8FAFC" stroke="#CBD5E1"/>
          <text x="119" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F172A">逆运动学 IK：由目标反求关节角</text>
          <circle cx="38" cy="100" r="6" fill="#0F172A"/>
          <line x1="38" y1="100" x2="96" y2="62" stroke="#2563EB" stroke-width="4" stroke-linecap="round"/>
          <circle cx="96" cy="62" r="5" fill="#4F46E5"/>
          <line x1="96" y1="62" x2="168" y2="76" stroke="#2563EB" stroke-width="4" stroke-linecap="round"/>
          <circle cx="174" cy="76" r="7" fill="#059669"/>
          <text x="174" y="58" text-anchor="middle" font-size="9" font-weight="700" fill="#065F46">目标 (X,Y,Z)</text>
          <text x="64" y="96" font-size="9" fill="#1E40AF">θ₁</text><text x="110" y="58" font-size="9" fill="#4F46E5">θ₂</text>

          <rect x="242" y="14" width="228" height="104" rx="9" fill="#EFF6FF" stroke="#93C5FD"/>
          <text x="356" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">RRT* / cuRobo 无碰撞路径</text>
          <rect x="330" y="54" width="46" height="44" rx="4" fill="#EF4444" opacity="0.85"/>
          <text x="353" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">货架障</text>
          <path d="M266 96 C 282 40, 410 34, 446 88" fill="none" stroke="#059669" stroke-width="2.5"/>
          <circle cx="266" cy="96" r="4" fill="#2563EB"/><circle cx="446" cy="88" r="4" fill="#059669"/>
          <text x="356" y="110" text-anchor="middle" font-size="8.8" fill="#1E40AF">数学级保证整条机械臂远离障碍物</text>
        </svg>`,
        "原理图：IK 反解每个关节转角 θ，RRT*/cuRobo 在高维空间规划严格无碰撞平滑轨迹"
      );

    case "pose_6d":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <defs><marker id="ar6D" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284C7"/></marker></defs>
          <rect x="10" y="16" width="144" height="100" rx="9" fill="#E0F2FE" stroke="#38BDF8"/>
          <text x="82" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369A1">3 平移 + 3 旋转 = 6D</text>
          <rect x="58" y="56" width="48" height="36" rx="5" fill="#fff" stroke="#0284C7" stroke-width="1.8" transform="rotate(-12 82 74)"/>
          <line x1="82" y1="74" x2="122" y2="74" stroke="#DC2626" stroke-width="2"/>
          <line x1="82" y1="74" x2="82" y2="42" stroke="#059669" stroke-width="2"/>
          <line x1="82" y1="74" x2="54" y2="96" stroke="#2563EB" stroke-width="2"/>
          <text x="128" y="77" font-size="8.5" fill="#DC2626">X</text><text x="86" y="47" font-size="8.5" fill="#059669">Z</text><text x="44" y="102" font-size="8.5" fill="#2563EB">Y</text>

          <line x1="158" y1="66" x2="190" y2="66" stroke="#0284C7" stroke-width="2" marker-end="url(#ar6D)"/>

          <rect x="194" y="16" width="276" height="100" rx="9" fill="#0F172A"/>
          <text x="332" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#F8FAFC">手眼标定坐标变换链路</text>
          <text x="332" y="62" text-anchor="middle" font-size="9.5" fill="#7DD3FC">相机坐标系下物体 6D (X,Y,Z,Roll,Pitch,Yaw)</text>
          <text x="332" y="82" text-anchor="middle" font-size="9.5" fill="#FCD34D">× 手眼外参矩阵 T_base_cam</text>
          <text x="332" y="102" text-anchor="middle" font-size="9.5" fill="#34D399">= 机械臂基座下毫米级精确抓取目标</text>
        </svg>`,
        "原理图：6D 位姿精确描述物体三维位置与倾角，经手眼标定矩阵转给机械臂执行抓取"
      );

    case "slam_3dgs":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <rect x="10" y="16" width="218" height="100" rx="9" fill="#EFF6FF" stroke="#93C5FD"/>
          <text x="119" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">V-SLAM 定位与回环消漂移</text>
          <path d="M36 92 C 36 48, 198 48, 198 88 C 198 106, 62 106, 42 92" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="4 2"/>
          <circle cx="39" cy="92" r="6" fill="#059669"/>
          <text x="119" y="80" text-anchor="middle" font-size="9" fill="#1E40AF">走回熟悉起点 → 回环校准误差</text>
          <text x="119" y="108" text-anchor="middle" font-size="8.5" fill="#059669">输出厘米级实时地图与自身坐标</text>

          <rect x="242" y="16" width="228" height="100" rx="9" fill="#F5F3FF" stroke="#C4B5FD"/>
          <text x="356" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4C1D95">3DGS 高斯泼溅极速重建</text>
          <ellipse cx="312" cy="70" rx="22" ry="12" fill="#8B5CF6" opacity="0.45" transform="rotate(-18 312 70)"/>
          <ellipse cx="352" cy="68" rx="26" ry="14" fill="#3B82F6" opacity="0.45" transform="rotate(15 352 68)"/>
          <ellipse cx="392" cy="74" rx="22" ry="11" fill="#10B981" opacity="0.45" transform="rotate(-10 392 74)"/>
          <text x="356" y="106" text-anchor="middle" font-size="8.8" fill="#5B21B6">数百万彩色 3D 椭球 → 几分钟还原真实车间</text>
        </svg>`,
        "原理图：SLAM 通过回环检测解决导航漂移，3DGS 用三维高斯椭球极速重建照片级仿真场景"
      );

    case "ekf":
      return wrap(
        `<svg viewBox="0 0 480 128" width="100%" style="display:block;height:auto">
          <defs><marker id="arEK" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284C7"/></marker></defs>
          <rect x="10" y="14" width="128" height="44" rx="7" fill="#EFF6FF" stroke="#60A5FA"/>
          <text x="74" y="33" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E3A8A">IMU 陀螺/加速度</text>
          <text x="74" y="49" text-anchor="middle" font-size="8.5" fill="#DC2626">快但积分易漂移</text>
          <rect x="10" y="70" width="128" height="44" rx="7" fill="#ECFDF5" stroke="#34D399"/>
          <text x="74" y="89" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065F46">编码器 + 足底接触</text>
          <text x="74" y="105" text-anchor="middle" font-size="8.5" fill="#D97706">准但打滑会失真</text>

          <line x1="140" y1="36" x2="176" y2="56" stroke="#0284C7" stroke-width="1.8" marker-end="url(#arEK)"/>
          <line x1="140" y1="92" x2="176" y2="72" stroke="#0284C7" stroke-width="1.8" marker-end="url(#arEK)"/>

          <rect x="180" y="22" width="146" height="84" rx="9" fill="#0F172A"/>
          <text x="253" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">EKF 卡尔曼滤波</text>
          <text x="253" y="68" text-anchor="middle" font-size="9" fill="#7DD3FC">① 动力学预测下一状态</text>
          <text x="253" y="86" text-anchor="middle" font-size="9" fill="#34D399">② 按噪声权重最优修正</text>

          <line x1="328" y1="64" x2="358" y2="64" stroke="#0284C7" stroke-width="2" marker-end="url(#arEK)"/>

          <rect x="362" y="26" width="108" height="76" rx="9" fill="#ECFDF5" stroke="#10B981"/>
          <text x="416" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#065F46">1kHz 平滑真值</text>
          <text x="416" y="74" text-anchor="middle" font-size="9" fill="#047857">无跳变姿态/速度</text>
          <text x="416" y="90" text-anchor="middle" font-size="8.5" fill="#059669">→ 喂给 WBC</text>
        </svg>`,
        "原理图：EKF 取长补短高频融合 IMU 与编码器，消除漂移与打滑噪声，每毫秒输出稳态位姿"
      );

    case "sim2real":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <defs><marker id="arSR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7C3AED"/></marker></defs>
          <rect x="10" y="18" width="176" height="96" rx="9" fill="#F5F3FF" stroke="#A78BFA"/>
          <text x="98" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4C1D95">域随机化训练分布（宽覆盖）</text>
          <ellipse cx="98" cy="76" rx="68" ry="26" fill="#DDD6FE" stroke="#7C3AED" stroke-dasharray="4 2"/>
          <circle cx="116" cy="76" r="10" fill="#059669"/>
          <text x="116" y="79" text-anchor="middle" font-size="8" font-weight="700" fill="#fff">真机</text>
          <text x="64" y="79" text-anchor="middle" font-size="8.5" fill="#5B21B6">摩擦/光照/推力</text>

          <line x1="190" y1="66" x2="226" y2="66" stroke="#7C3AED" stroke-width="2.2" marker-end="url(#arSR)"/>

          <rect x="230" y="18" width="240" height="96" rx="9" fill="#0F172A"/>
          <text x="350" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">为什么域随机化能零样本上真机？</text>
          <text x="350" y="64" text-anchor="middle" font-size="9.2" fill="#C4B5FD">只要真实世界的物理参数落在随机化椭圆内，</text>
          <text x="350" y="82" text-anchor="middle" font-size="9.2" fill="#34D399">策略就会把“真机”当成见过的普通变体直接稳跑！</text>
          <text x="350" y="100" text-anchor="middle" font-size="8.5" fill="#94A3B8">同构 SDK：IP 127.0.0.1 → 真机 IP 一键部署</text>
        </svg>`,
        "原理图：域随机化将真实世界包进仿真训练分布内部，实现低衰减 Sim2Real 零样本迁移"
      );

    case "umi_mimicgen":
      return wrap(
        `<svg viewBox="0 0 480 132" width="100%" style="display:block;height:auto">
          <rect x="10" y="16" width="218" height="100" rx="9" fill="#EFF6FF" stroke="#93C5FD"/>
          <text x="119" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">UMI：甩掉昂贵整机直接采数</text>
          <text x="119" y="60" text-anchor="middle" font-size="9.5" fill="#2563EB">几千元手持同构夹爪 + 腕部鱼眼相机</text>
          <text x="119" y="80" text-anchor="middle" font-size="9" fill="#334155">直接走入真实商店/家庭采集千店千面</text>
          <text x="119" y="102" text-anchor="middle" font-size="8.8" font-weight="700" fill="#059669">采集成本暴降 90%+</text>

          <rect x="242" y="16" width="228" height="100" rx="9" fill="#EEF2FF" stroke="#818CF8"/>
          <text x="356" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312E81">MimicGen：10 条 → 10,000 条</text>
          <text x="356" y="60" text-anchor="middle" font-size="9.5" fill="#4F46E5">拆解相对物体局部轨迹 → 随机改布局</text>
          <text x="356" y="80" text-anchor="middle" font-size="9" fill="#334155">仿真自动重求解 + 过滤仅留物理成功轨</text>
          <text x="356" y="102" text-anchor="middle" font-size="8.8" font-weight="700" fill="#4338CA">统一转为 LeRobot 格式混训复用</text>
        </svg>`,
        "原理图：UMI 降低真实场景采数门槛，MimicGen 用算力在仿真中指数级裂变示教数据"
      );

    case "mes_plc":
      return wrap(
        `<svg viewBox="0 0 480 128" width="100%" style="display:block;height:auto">
          <defs><marker id="arMP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs>
          <rect x="10" y="20" width="114" height="88" rx="8" fill="#EFF6FF" stroke="#3B82F6"/>
          <text x="67" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">MES / OMS</text>
          <text x="67" y="70" text-anchor="middle" font-size="9" fill="#2563EB">下发工单/订单</text>
          <text x="67" y="88" text-anchor="middle" font-size="9" fill="#2563EB">回写完工核销</text>
          <line x1="126" y1="64" x2="156" y2="64" stroke="#059669" stroke-width="2" marker-end="url(#arMP)"/>
          <rect x="160" y="20" width="144" height="88" rx="9" fill="#0F172A"/>
          <text x="232" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff">标准协议网关</text>
          <text x="232" y="68" text-anchor="middle" font-size="9.5" fill="#34D399">OPC-UA / Modbus</text>
          <text x="232" y="88" text-anchor="middle" font-size="8.8" fill="#94A3B8">毫秒级安全联锁握手</text>
          <line x1="306" y1="64" x2="336" y2="64" stroke="#059669" stroke-width="2" marker-end="url(#arMP)"/>
          <rect x="340" y="20" width="130" height="88" rx="8" fill="#ECFDF5" stroke="#10B981"/>
          <text x="405" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">PLC 机床 + 机器人</text>
          <text x="405" y="68" text-anchor="middle" font-size="9" fill="#047857">开门信号 → 上下料</text>
          <text x="405" y="88" text-anchor="middle" font-size="9" fill="#047857">安全撤出 → 关门加工</text>
        </svg>`,
        "原理图：通过 OPC-UA/Modbus 协议网关打通 MES 工单、PLC 机床门联锁与机器人安全作业"
      );

    case "hitl_flow":
      return wrap(
        `<svg viewBox="0 0 480 128" width="100%" style="display:block;height:auto">
          <defs><marker id="arHT" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#D97706"/></marker></defs>
          <rect x="10" y="20" width="114" height="88" rx="8" fill="#FEF2F2" stroke="#F87171"/>
          <text x="67" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#991B1B">8 台现场机</text>
          <text x="67" y="68" text-anchor="middle" font-size="9" fill="#DC2626">5% 长尾异常悬停</text>
          <text x="67" y="86" text-anchor="middle" font-size="8.5" fill="#64748B">95% 全自主作业</text>
          <line x1="126" y1="64" x2="156" y2="64" stroke="#D97706" stroke-width="2" marker-end="url(#arHT)"/>
          <rect x="160" y="20" width="136" height="88" rx="8" fill="#FFFBEB" stroke="#F59E0B"/>
          <text x="228" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#92400E">WebRTC &lt;150ms</text>
          <text x="228" y="68" text-anchor="middle" font-size="9" fill="#B45309">点选目标 5s 脱困</text>
          <text x="228" y="86" text-anchor="middle" font-size="9" fill="#B45309">极难切遥操 30s</text>
          <line x1="298" y1="64" x2="328" y2="64" stroke="#059669" stroke-width="2" marker-end="url(#arHT)"/>
          <rect x="332" y="20" width="138" height="88" rx="8" fill="#0F172A"/>
          <text x="401" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#34D399">飞轮复利</text>
          <text x="401" y="68" text-anchor="middle" font-size="9" fill="#E2E8F0">接管轨迹自动入库</text>
          <text x="401" y="86" text-anchor="middle" font-size="9" fill="#93C5FD">下周 1:8 → 1:12</text>
        </svg>`,
        "原理图：WebRTC 超低延迟支撑 1:N 远程脱困，且每次人工介入都免费变成模型进化的黄金样本"
      );

    default:
      // Clean universal Input → Core Mechanism → Output diagram for remaining keys
      return wrap(
        `<svg viewBox="0 0 480 124" width="100%" style="display:block;height:auto">
          <defs><marker id="arDef" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563EB"/></marker></defs>
          <rect x="12" y="20" width="132" height="84" rx="9" fill="#EFF6FF" stroke="#93C5FD"/>
          <text x="78" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E3A8A">多维物理/数据输入</text>
          <text x="78" y="74" text-anchor="middle" font-size="9" fill="#2563EB">传感 / 历史状态 / 约束</text>
          <line x1="146" y1="62" x2="174" y2="62" stroke="#2563EB" stroke-width="2" marker-end="url(#arDef)"/>
          <rect x="178" y="20" width="136" height="84" rx="9" fill="#0F172A"/>
          <text x="246" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#F8FAFC">核心算法 / 工程机制</text>
          <text x="246" y="74" text-anchor="middle" font-size="9" fill="#34D399">实时求解 · 闭环校准</text>
          <line x1="316" y1="62" x2="344" y2="62" stroke="#2563EB" stroke-width="2" marker-end="url(#arDef)"/>
          <rect x="348" y="20" width="120" height="84" rx="9" fill="#ECFDF5" stroke="#6EE7B7"/>
          <text x="408" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065F46">稳定输出与闭环</text>
          <text x="408" y="74" text-anchor="middle" font-size="9" fill="#047857">可执行信号 · 可量化指标</text>
        </svg>`,
        "原理示意：从物理输入经核心机制处理形成可执行输出与反馈闭环"
      );
  }
};
