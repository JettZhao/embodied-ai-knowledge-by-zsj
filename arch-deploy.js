/**
 * 模块 01 · 云端 / 边缘盒 / 端侧运行部署位置映射与量化对比（v1.8）
 * 明确标注全部 70 个模块究竟跑在：
 * - edge   : 端侧运行（机器人机载芯片 Orin / RT-Linux / MCU，硬实时/断网必须可用）
 * - hybrid : 端云协同（端侧轻量快响应/兜底 + 云端或局域网边缘盒跑重推理）
 * - cloud  : 云端 / 机房集群运行（离线训练、仿真农场、机队运维、商业结算）
 * - hw     : 物理本体 / 场端物理硬件设施
 */

window.MODULE_DEPLOY = {
  // ===== 视图 ①：机器人产品应用架构（26 模块） =====
  rt_asr_voice: {
    tier: "hybrid",
    short: "端云",
    detail: "端侧跑麦阵降噪/唤醒/流式轻量 ASR（离线 <1.2s 响应），云端兜底复杂方言、嘈杂混响与开放域语义识别。"
  },
  rt_intent_plan: {
    tier: "hybrid",
    short: "端云",
    detail: "典型 System 2 慢思考（~1Hz）：简单高频指令在端侧 3B–7B VLM 完成；复杂开放长程规划路由至云端或局域网边缘盒大模型。"
  },
  rt_memory_reflect: {
    tier: "hybrid",
    short: "端云",
    detail: "短期任务状态与异常计数常驻端侧（防断网丢进度）；跨天/跨门店长期语义记忆与反思模型同步在云端或边缘服务器。"
  },
  rt_hmi_out: {
    tier: "hybrid",
    short: "端云",
    detail: "基础状态播报、灯效与动作时间轴同步在端侧实时执行；高拟人情感长语音流式 TTS 可端云协同下发。"
  },
  rt_edge_cloud: {
    tier: "hybrid",
    short: "端云",
    detail: "横跨端侧网关与云端入口：端侧负责心跳探活、2.5s 超时熔断与离线降级，云端负责弹性推理路由与计费治理。"
  },

  rt_skill_orch: {
    tier: "edge",
    short: "端侧",
    detail: "必须在端侧运行（10–30Hz Tick）：行为树/状态机负责实时调度原子技能与异常抢占，绝不能因公网抖动中断任务流转。"
  },
  rt_vla: {
    tier: "hybrid",
    short: "端云",
    detail: "主战端侧/局域网边缘盒（需 20–80ms 实时推理）：通常端侧跑 FP8 量化 2B–7B VLA 动作头；重型 VLM 语义主干可异步跑在边缘盒或云端（双频异步架构）。"
  },
  rt_world_model: {
    tier: "hybrid",
    short: "端云",
    detail: "轻量潜空间世界模型（如 6B 量化 SimpleWAM）可压到端侧 <50ms 运行；重型像素级视频生成世界模型仅适合云端/离线集群运行。"
  },
  rt_motion_plan: {
    tier: "edge",
    short: "端侧",
    detail: "严格端侧运行（<50ms）：涉及现场实时障碍物避障与机械臂防碰撞轨迹求解，必须本地闭环保障物理安全。"
  },
  rt_exec_monitor: {
    tier: "edge",
    short: "端侧",
    detail: "严格端侧运行：独立安全与空抓看门狗，必须本地毫秒级拦截 AI 越界指令，断网时依然 100% 生效。"
  },

  rt_wbc: {
    tier: "edge",
    short: "端侧",
    detail: "绝对锁死端侧实时域（500–1000Hz，周期 1–2ms）：任何 5ms 级网络抖动都会导致双足直接摔倒，物理上严禁上云。"
  },
  rt_rl_loco: {
    tier: "edge",
    short: "端侧",
    detail: "严格端侧运行（50–200Hz 策略推理，轻量 MLP/小网络 <1ms）：云端/仿真集群训练完毕后固化下发至机载实时芯片运行。"
  },
  rt_upper_manip: {
    tier: "edge",
    short: "端侧",
    detail: "严格端侧运行（200–1000Hz）：双臂闭链内力同步与防自碰撞必须本地微秒/毫秒级硬实时闭环。"
  },
  rt_force_ctrl: {
    tier: "edge",
    short: "端侧",
    detail: "严格端侧运行（1kHz 力控环）：阻抗/导纳柔顺力控必须在接触瞬间毫秒级卸力，严禁跨网络传输。"
  },

  rt_vision_3d: {
    tier: "edge",
    short: "端侧",
    detail: "主跑端侧 GPU（30Hz）：多路高清 RGB-D 点云带宽极大（数百 Mbps），必须端侧本地解算 6D 位姿与分割，绝不能全量视频帧推公网。"
  },
  rt_slam_nav: {
    tier: "edge",
    short: "端侧",
    detail: "严格端侧运行：激光雷达与视觉定位建图直接决定防撞与导航安全，必须完全离线本地实时运行。"
  },
  rt_semantic_map: {
    tier: "hybrid",
    short: "端云",
    detail: "局部实时物体坐标维护在端侧供导航抓取；跨房间/跨多机共享的全局 3D 语义场景图在局域网边缘盒或云端同步融合。"
  },
  rt_state_est: {
    tier: "edge",
    short: "端侧",
    detail: "绝对锁死端侧实时域（500–1000Hz）：高频融合 IMU 与关节编码器，延迟超过 1ms 就会引发控制发散。"
  },
  rt_tactile: {
    tier: "edge",
    short: "端侧",
    detail: "严格端侧运行（500–1000Hz）：六维力与指尖滑移信号必须在毫秒内触发加大握力或安全停机。"
  },

  rt_structure: { tier: "hw", short: "硬件", detail: "物理本体静态结构基座（机身骨架与构型），承载全部端侧算力、传感与执行器。" },
  rt_joint_act: { tier: "hw", short: "硬件", detail: "物理机电执行层（内置端侧 20kHz FOC 驱动微控板），直接执行力矩闭环。" },
  rt_dex_hand: { tier: "hw", short: "硬件", detail: "物理末端执行层（内置微型驱动/触觉采集板），与端侧主控经高速总线互联。" },
  rt_sensors: { tier: "hw", short: "硬件", detail: "机身物理传感器阵列，所有原始高频流均直接接入端侧异构算力板本地消化。" },
  rt_compute: { tier: "hw", short: "硬件", detail: "端侧运行物理宿主（如 Jetson Orin/Thor + RT-Linux 实时主控），决定了端侧模型的算力、显存与功耗天花板。" },
  rt_comm_bus: { tier: "hw", short: "硬件", detail: "机内硬实时神经干线（EtherCAT 1kHz）与独立硬件安全 MCU，100% 机内物理闭环。" },
  rt_power: { tier: "hw", short: "硬件", detail: "机身动力电池与热管理系统：端侧算力满载常吃掉 30–45% 整机功耗，是决定“该留端侧还是卸载边缘/云端”的核心约束。" },

  // ===== 视图 ②：机器人构建迭代架构（23 模块） =====
  bd_sim_eval: { tier: "cloud", short: "云端", detail: "运行在云端/机房 GPU 仿真集群，代码 PR 提交后自动并发跑数千虚拟回归用例。" },
  bd_sim2real: { tier: "hybrid", short: "端云", detail: "连接云端仿真策略与本地真机：将云端产物经同构 SDK 协议下发至真机端侧验证衰减率。" },
  bd_real_eval: { tier: "edge", short: "端侧", detail: "必须在真实物理评测台与机载端侧芯片上跑满 8 小时连续烤机，验证真实延迟与成功率。" },
  bd_badcase: { tier: "hybrid", short: "端云", detail: "端侧事件触发器本地切片过滤（仅传失败前后 10 秒）→ 异步上传云端数据湖聚类与预标注。" },

  bd_pretrain: { tier: "cloud", short: "云端", detail: "纯云端/超算万卡或千卡 GPU 集群运行，承载海量跨构型多源数据基座预训练。" },
  bd_wm_train: { tier: "cloud", short: "云端", detail: "纯云端大规模 GPU 集群运行，消化百万小时级互联网无标签人类视频学习物理动态。" },
  bd_rl_train: { tier: "cloud", short: "云端", detail: "运行在机房/云端 GPU 仿真集群，单卡并发 4096 个环境分钟级收敛运控策略。" },
  bd_posttrain: { tier: "cloud", short: "云端", detail: "运行在云端或客户私有化训练节点，用少量真机示教小时级微调产出轻量 LoRA 技能包。" },
  bd_quant: { tier: "hybrid", short: "端云", detail: "云端完成 QAT 量化与蒸馏编译，最终在目标端侧芯片（如 Orin）上做 TensorRT 引擎实测校准确保 <50ms。" },

  bd_teleop: { tier: "edge", short: "端侧", detail: "现场真机本地低延迟遥操采集原始多视角与关节轨迹，录制后批量同步至云端数据湖。" },
  bd_umi: { tier: "edge", short: "端侧", detail: "无网离线便携采集，普通人拿手持夹爪深入真实门店/家庭录制后再批量上传云端。" },
  bd_video_data: { tier: "cloud", short: "云端", detail: "纯云端分布式数据管线，自动化抓取、清洗、切片并提取互联网视频三维手部姿态。" },
  bd_synth_gen: { tier: "cloud", short: "云端", detail: "纯云端 GPU 仿真集群运行（MimicGen 等），用算力将 10 条人类示教自动扩增至万级。" },
  bd_clean_label: { tier: "cloud", short: "云端", detail: "纯云端 DataOps 平台运行，自动化时钟校验、死帧剔除与大模型细粒度预标注。" },
  bd_recipe: { tier: "cloud", short: "云端", detail: "纯云端数据湖与版本管理系统（LeRobot / RLDS），统一管理跨团队多源训练配方与血缘。" },

  bd_sim_engine: { tier: "cloud", short: "云端", detail: "部署于云端/研发机房 GPU 服务器（Isaac Lab / MuJoCo MJX），支撑高吞吐并行仿真。" },
  bd_urdf_id: { tier: "hybrid", short: "端云", detail: "现场真机跑激励轨迹测出真实物理参数，在研发工作站/云端拟合生成标准 URDF/USD 模型。" },
  bd_scene_twin: { tier: "hybrid", short: "端云", detail: "现场手持或真机环拍扫描，上传云端 GPU 几分钟重建 3DGS 与带物理属性仿真资产。" },
  bd_dr: { tier: "cloud", short: "云端", detail: "运行在云端仿真训练管线中，根据真机回流 Bad Case 动态注入对抗域随机化扰动。" },

  bd_me_bom: { tier: "hw", short: "硬件", detail: "物理机电工程与供应链制造环节，奠定整机成本与可靠性基线。" },
  bd_sdk_fw: { tier: "edge", short: "端侧", detail: "运行于机器人端侧实时主控与底层驱控板，向上提供虚实一致的轻量 C++/Python SDK。" },
  bd_mfg_qa: { tier: "hw", short: "硬件", detail: "制造工厂自动化标定工装与 7×24h 烤机产线，标定外参固化写入机载 EEPROM。" },
  bd_safety_cert: { tier: "hw", short: "硬件", detail: "面向整机物理与电气安全的实验室合规测试认证环节（ISO / EMC / CE / CCC）。" },

  // ===== 视图 ③：场景与商业交付架构（21 模块） =====
  bz_erp_mes: { tier: "cloud", short: "云端", detail: "部署于客户云端或厂区私有内网机房，通过标准协议网关与机器人调度平台对接单流。" },
  bz_facility: { tier: "hybrid", short: "端云", detail: "场端 IoT 硬件盒（梯控/门禁/PLC）与云端/局域网调度协同握手，确保毫秒级联锁安全。" },
  bz_rnv: { tier: "cloud", short: "云端", detail: "云端/私有化 BI 价值看板，汇聚机队有效产出与接管成本，实时核算 RNV 与回本周期。" },
  bz_billing: { tier: "cloud", short: "云端", detail: "云端企业财务与 RaaS 订阅计费平台，按月/按件生成对账单与 SLA 结算凭证。" },

  bz_studio: { tier: "cloud", short: "云端", detail: "Web 端低代码可视化技能编排工作台，编排好的 Workflow 配置文件下发至机器人端侧运行。" },
  bz_sdk_eco: { tier: "hybrid", short: "端云", detail: "面向 SI/ISV 提供云端文档沙箱与端侧容器化安全插件运行环境。" },
  bz_store: { tier: "cloud", short: "云端", detail: "云端技能应用商店，负责技能包签名审核、版本托管与按需订阅下发。" },
  bz_scheduler: { tier: "cloud", short: "云端", detail: "云端或厂区边缘服务器运行多机波次排程与充电优化，向各单机端侧下发任务队列。" },

  bz_cloud_edge: { tier: "hybrid", short: "端云", detail: "端云高可用核心枢纽：正常走云端/边缘盒增强，弱网或断网时端侧离线自治状态机无缝接管。" },
  bz_ota: { tier: "hybrid", short: "端云", detail: "云端控灰度策略与差分包分发，端侧 A/B 双分区静默写入、自检校验与异常秒级回滚。" },
  bz_monitor: { tier: "cloud", short: "云端", detail: "云端 7×24h 机队监控告警中心，接收各地端侧轻量遥测代理上报的健康度指标。" },
  bz_pm_maint: { tier: "cloud", short: "云端", detail: "云端预测性维护分析引擎，基于历史电流/温升基线提前触发区域备件仓保养工单。" },

  bz_hitl_route: { tier: "cloud", short: "云端", detail: "云端低延迟异常工单排队与智能派席中心，将现场求助秒级分发给最优空闲坐席。" },
  bz_hitl_ops: { tier: "hybrid", short: "端云", detail: "现场端侧推 WebRTC 低延迟多视角流（<150ms），云端/中心坐席实时远程点选或手柄脱困。" },
  bz_hrc_safety: { tier: "edge", short: "端侧", detail: "严格端侧本地运行：近人降速、安全区悬停与声光意图播报必须零网络依赖、绝对可靠。" },
  bz_site_survey: { tier: "hw", short: "现场", detail: "交付前一线物理现场勘查与准入评估环节（地面/光照/网络/工位尺寸摸底）。" },
  bz_sop: { tier: "hybrid", short: "端云", detail: "一线标准化进场部署手册结合云端自动化 8 小时烤机黑盒验收报告导出。" },

  bz_workcell: { tier: "hw", short: "现场", detail: "客户现场物理作业单元与千元微规范工装（上料区/补光/定位码/安全地标）。" },
  bz_power_sta: { tier: "hw", short: "现场", detail: "部署于客户现场的自动视觉回充桩或 3 分钟自动换电柜物理设施。" },
  bz_tool_rack: { tier: "hw", short: "现场", detail: "部署于工位旁的标准化末端工具快换架（夹爪/吸盘/专用工具自主切换）。" },
  bz_edge_box: { tier: "hw", short: "边缘盒", detail: "部署在客户机房/工位旁的局域网共享 GPU 算力盒与专网：兼得高算力、低延迟与数据不出厂。" }
};

/**
 * 云端模型 vs 局域网边缘盒 vs 端侧模型 8 维深度量化对比
 */
window.CLOUD_EDGE_COMPARE = {
  rules: [
    {
      badge: "铁律 ① · <50ms 锁死端侧",
      text: "小脑运控（WBC/RL 1kHz）、柔顺力控、SLAM/视觉防撞与硬件安全拦截，必须 100% 跑在机载端侧芯片，物理上严禁上公网。"
    },
    {
      badge: "铁律 ② · 双频异步拆开跑",
      text: "VLA/VLM 采用“快慢分离”：端侧跑轻量化 2B–7B 动作头/快响应（20–80ms），重型语义规划放局域网边缘盒或云端（~1Hz），弱网瞬间降级保底。"
    },
    {
      badge: "铁律 ③ · 算清 Capex vs Opex 账",
      text: "全端侧推高单机 BOM 且吃光续航；全推公云月度视频 Token 费惊人且大客户拒过数据隐私——集群 ≥5 台时「轻端侧 + 厂区局域网边缘盒」往往是商业最优解。"
    }
  ],
  rows: [
    {
      dim: "典型承载模型 / 模块",
      edge: "小脑 WBC/RL（1kHz）、视觉/6D/SLAM（30Hz）、量化 2B–7B VLA 动作头、离线唤醒 ASR、安全看门狗",
      localBox: "共享 7B–32B VLM/VLA 语义主干、多机波次排程、私有化 3D 语义图、本地 OTA 缓存",
      cloud: "70B+ 超大 VLM 长程规划、重型世界模型/视频生成、跨店记忆、离线预训练/仿真集群、1:N 远程接管路由"
    },
    {
      dim: "端到端延迟与抖动",
      edge: "1–50 ms（硬实时、零网络抖动，唯一能进高频控制环的位置）",
      localBox: "15–120 ms（局域网 Wi-Fi 6 / 5G 专网，可控低抖动，需防 AP 漫游瞬断）",
      cloud: "500–3,000+ ms（公网 RTT + 排队抖动，仅适合 System 2 慢思考与异步任务）"
    },
    {
      dim: "算力与参数规模上限",
      edge: "受限机载空间与功耗（如 Orin 275 TOPS / 64GB），实用上限 2B–7B（FP8/INT8）",
      localBox: "市电供电无续航焦虑（300–1000W），轻松承载 14B–70B 大模型",
      cloud: "近乎弹性无限 GPU 集群，可运行千亿级旗舰推理与多模态大模型"
    },
    {
      dim: "断网 / 弱网可用性",
      edge: "100% 离线可用（地下室、电梯、信号盲区照常稳健安全作业）",
      localBox: "断公网依然 100% 可用（仅依赖厂内局域网，极其契合工业车间）",
      cloud: "断网直接失联，必须依赖端侧熔断降级策略接管兜底防僵直"
    },
    {
      dim: "机身续航与散热影响",
      edge: "极高：机载 GPU 满载 60–150W 吃掉 30%–45% 整机功耗，显著压缩续航并引发热降额",
      localBox: "极低：计算卸载出机身，机载只需轻量主控，大幅延长续航并减重",
      cloud: "极低：机身算力开销极小，仅保留高清视频压缩推流的无线网卡功耗"
    },
    {
      dim: "商业成本结构（算账）",
      edge: "推高单机硬件 BOM（Capex 增数千至万元+），但后续边际推理费用为 0",
      localBox: "1 台边缘盒服务 5–10 台机器，单机摊销成本极低且无按量云账单",
      cloud: "压低单机硬件 BOM，但 24h 多路视频帧上云 Token/带宽月费（Opex）极易吞噬毛利"
    },
    {
      dim: "数据隐私与安全合规",
      edge: "最高：所有画面数据不出机身，家庭/康养/涉密产线最易过审",
      localBox: "高：数据不出客户厂区/门店局域网，完美满足头部制造业安全红线",
      cloud: "敏感：车间工艺与家庭卧室视频上公有云常触发大客户隐私合规红线"
    },
    {
      dim: "模型迭代与升级速度",
      edge: "偏慢（周/月级）：强依赖车规级 A/B 分区 OTA 灰度推送与端侧量化回归",
      localBox: "较快（天/周级）：局域网机房集中更新，免逐台大包无线下发",
      cloud: "极快（分钟级）：云端热更新，全国机队立刻同步获得更强认知大脑"
    }
  ]
};
