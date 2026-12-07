/**
 * 模块 01 · 三视角严格单一标准有向关系图（Single Source of Truth · v1.4）
 * 规则：
 * - ① 机器人产品应用架构：严格只画「运行时实时数据流 / 控制指令流 / 供电能流」（静态物理骨架不伪造运行时输出箭头）
 * - ② 机器人构建迭代架构：严格只画「研发工序产物交付流（Artifact Pipeline）」
 * - ③ 场景与商业交付架构：严格只画「业务工单 / 远程控制权 / 运维与财务价值流」
 * 每条边显式标注传递介质 label，确保上下游 100% 双向一致、语义无歧义。
 */

window.ARCH_RELATIONS = {
  runtime: {
    standardTitle: "连线标准（严格单一）：仅表示机器人「运行时」的实时数据流、控制指令流与供电能流（静态结构设计约束不画为信号流）",
    upBadge: "↑传入",
    downBadge: "↓传出",
    upTitle: "流入本模块（数据 / 指令 / 供电）：",
    downTitle: "本模块流出（信号 / 控制 / 反馈）：",
    staticNotes: {
      rt_structure:
        "静态物理骨架（非运行时信号源）：负责物理承载与空间约束全身所有关节、末端、传感器、算力板与电池的自由度布局和工作包络；它属于设计态结构基座，运行时不向外发送数据或控制指令。"
    },
    edges: [
      // 供电能流
      { from: "rt_power", to: "rt_compute", label: "稳定直流供电" },
      { from: "rt_power", to: "rt_joint_act", label: "高压峰值动力电" },

      // 端侧算力承载（仅连核心高算力推理节点）
      { from: "rt_compute", to: "rt_vision_3d", label: "端侧视觉推理算力" },
      { from: "rt_compute", to: "rt_vla", label: "端侧 VLA 推理算力" },

      // 硬件 → 感知反馈流（向上）
      { from: "rt_sensors", to: "rt_vision_3d", label: "多路 RGB-D / 点云原始帧" },
      { from: "rt_sensors", to: "rt_slam_nav", label: "激光雷达 / 多目视觉帧" },
      { from: "rt_sensors", to: "rt_state_est", label: "1kHz IMU 原始惯导数据" },
      { from: "rt_sensors", to: "rt_asr_voice", label: "远场多麦原始音频流" },
      { from: "rt_sensors", to: "rt_tactile", label: "腕部六维力原始信号" },
      { from: "rt_dex_hand", to: "rt_tactile", label: "指尖触觉与夹爪开合度" },
      { from: "rt_joint_act", to: "rt_state_est", label: "1kHz 关节编码器位置/速度" },
      { from: "rt_joint_act", to: "rt_force_ctrl", label: "关节电机电流力矩反馈" },

      // 感知层内部与向上喂给策略/认知/小脑
      { from: "rt_vision_3d", to: "rt_semantic_map", label: "物体 6D 位姿与实例分割" },
      { from: "rt_vision_3d", to: "rt_vla", label: "多视角视觉特征 Token" },
      { from: "rt_vision_3d", to: "rt_world_model", label: "当前视觉状态帧" },
      { from: "rt_slam_nav", to: "rt_semantic_map", label: "全局定位与空间拓扑" },
      { from: "rt_slam_nav", to: "rt_motion_plan", label: "实时障碍地图与定位" },
      { from: "rt_slam_nav", to: "rt_rl_loco", label: "前视地形 2.5D 高程图" },
      { from: "rt_semantic_map", to: "rt_intent_plan", label: "3D 对象坐标与空间关系" },
      { from: "rt_semantic_map", to: "rt_memory_reflect", label: "环境物体位置变更记录" },
      { from: "rt_state_est", to: "rt_wbc", label: "1kHz 机身姿态与速度真值" },
      { from: "rt_state_est", to: "rt_rl_loco", label: "本体状态与打滑估计" },
      { from: "rt_state_est", to: "rt_slam_nav", label: "高频里程计运动先验" },
      { from: "rt_state_est", to: "rt_vla", label: "当前关节与末端状态" },
      { from: "rt_tactile", to: "rt_force_ctrl", label: "实时接触力与滑移信号" },
      { from: "rt_tactile", to: "rt_vla", label: "触觉接触特征" },
      { from: "rt_tactile", to: "rt_exec_monitor", label: "空抓 / 过载异常信号" },

      // 认知决策 → 技能策略 → 小脑运控 → 硬件执行（向下）
      { from: "rt_asr_voice", to: "rt_intent_plan", label: "结构化用户指令与指向目标" },
      { from: "rt_asr_voice", to: "rt_hmi_out", label: "对话状态与打断事件" },
      { from: "rt_memory_reflect", to: "rt_intent_plan", label: "历史记忆与异常纠偏建议" },
      { from: "rt_intent_plan", to: "rt_edge_cloud", label: "复杂/离线推理路由请求" },
      { from: "rt_edge_cloud", to: "rt_skill_orch", label: "端云决策结果与弱网降级指令" },
      { from: "rt_intent_plan", to: "rt_skill_orch", label: "拆解后的有序子任务目标" },
      { from: "rt_intent_plan", to: "rt_hmi_out", label: "语音回复与意图表达指令" },
      { from: "rt_hmi_out", to: "rt_upper_manip", label: "注视与指向协同动作帧" },
      { from: "rt_world_model", to: "rt_vla", label: "物理后果推演与动作打分" },
      { from: "rt_skill_orch", to: "rt_vla", label: "触发抓取技能与语言条件" },
      { from: "rt_skill_orch", to: "rt_motion_plan", label: "目标位姿与无碰撞规划请求" },
      { from: "rt_skill_orch", to: "rt_exec_monitor", label: "任务预期条件与超时阈值" },
      { from: "rt_vla", to: "rt_upper_manip", label: "10–50Hz 末端连续动作块" },
      { from: "rt_vla", to: "rt_wbc", label: "全身协同目标位姿参考" },
      { from: "rt_motion_plan", to: "rt_upper_manip", label: "无碰撞平滑手臂轨迹" },
      { from: "rt_motion_plan", to: "rt_wbc", label: "全局移动速度与路径参考" },
      { from: "rt_rl_loco", to: "rt_wbc", label: "地形步态落脚与关节目标" },
      { from: "rt_force_ctrl", to: "rt_upper_manip", label: "柔顺阻抗修正力矩" },
      { from: "rt_force_ctrl", to: "rt_wbc", label: "外力接触平衡补偿" },
      { from: "rt_wbc", to: "rt_comm_bus", label: "1kHz 全身目标关节力矩 τ" },
      { from: "rt_upper_manip", to: "rt_comm_bus", label: "双臂与末端执行控制指令" },
      { from: "rt_exec_monitor", to: "rt_memory_reflect", label: "结构化失败错误码与现场快照" },
      { from: "rt_exec_monitor", to: "rt_comm_bus", label: "安全越界刹停 / 熔断拦截信号" },
      { from: "rt_comm_bus", to: "rt_joint_act", label: "微秒级同步关节力矩报文" },
      { from: "rt_comm_bus", to: "rt_dex_hand", label: "末端开合与抓握力指令" }
    ]
  },

  build: {
    standardTitle: "连线标准（严格单一）：仅表示研发数字产线的「上游工序产物交付流」（上一环节产出 → 下一环节输入）",
    upBadge: "↑上游产物",
    downBadge: "↓交付去向",
    upTitle: "上游工序交付物输入：",
    downTitle: "本环节产物交付去向：",
    staticNotes: {},
    edges: [
      { from: "bd_me_bom", to: "bd_urdf_id", label: "整机 CAD 模型与质量惯量参数" },
      { from: "bd_me_bom", to: "bd_sdk_fw", label: "关节总线架构与驱动硬件规格" },
      { from: "bd_me_bom", to: "bd_mfg_qa", label: "BOM 物料清单与产线装配工艺" },
      { from: "bd_mfg_qa", to: "bd_safety_cert", label: "标定合格并通过烤机的整机" },
      { from: "bd_safety_cert", to: "bd_real_eval", label: "通过安全认证的准出真机平台" },

      { from: "bd_urdf_id", to: "bd_sim_engine", label: "精确 URDF/USD 动力学模型" },
      { from: "bd_scene_twin", to: "bd_sim_engine", label: "3DGS 与铰接物理场景资产" },
      { from: "bd_sim_engine", to: "bd_rl_train", label: "千环境 GPU 并行试错环境" },
      { from: "bd_sim_engine", to: "bd_synth_gen", label: "物理碰撞校验与变体合成环境" },
      { from: "bd_sim_engine", to: "bd_sim_eval", label: "自动化批量回归测试环境" },
      { from: "bd_dr", to: "bd_rl_train", label: "动力学/视觉随机扰动分布" },
      { from: "bd_dr", to: "bd_sim2real", label: "真机噪声与鲁棒性对齐参数" },

      { from: "bd_sdk_fw", to: "bd_teleop", label: "低延迟真机遥操控制接口" },
      { from: "bd_sdk_fw", to: "bd_sim2real", label: "仿真/真机同构通信协议 SDK" },
      { from: "bd_teleop", to: "bd_clean_label", label: "真机多视角遥操原始轨迹" },
      { from: "bd_umi", to: "bd_clean_label", label: "便携泛在真实场景原始轨迹" },
      { from: "bd_synth_gen", to: "bd_clean_label", label: "仿真扩增万级物理成功轨迹" },
      { from: "bd_video_data", to: "bd_wm_train", label: "海量无标签第一视角操作视频" },
      { from: "bd_video_data", to: "bd_recipe", label: "手部动作语义先验数据" },
      { from: "bd_clean_label", to: "bd_recipe", label: "清洗对齐的 LeRobot 标准数据" },

      { from: "bd_recipe", to: "bd_pretrain", label: "跨构型多源混合预训练配方" },
      { from: "bd_recipe", to: "bd_posttrain", label: "下游场景精选高质量微调集" },
      { from: "bd_wm_train", to: "bd_pretrain", label: "物理演化表征初始化权重" },
      { from: "bd_wm_train", to: "bd_synth_gen", label: "视频先验驱动的场景动作合成" },
      { from: "bd_pretrain", to: "bd_posttrain", label: "通用 VLA 预训练基座权重" },
      { from: "bd_posttrain", to: "bd_sim_eval", label: "待验证的场景微调策略模型" },
      { from: "bd_posttrain", to: "bd_quant", label: "FP16 待压缩微调模型权重" },
      { from: "bd_rl_train", to: "bd_sim2real", label: "高鲁棒小脑运控强化策略" },

      { from: "bd_sim_eval", to: "bd_sim2real", label: "通过仿真回归门禁的候选策略" },
      { from: "bd_sim2real", to: "bd_real_eval", label: "完成协议对齐的可部署真机策略" },
      { from: "bd_quant", to: "bd_real_eval", label: "端侧 FP8 / TensorRT 加速引擎" },
      { from: "bd_real_eval", to: "bd_badcase", label: "烤机暴露的失败 Bad Case 切片" },
      { from: "bd_badcase", to: "bd_clean_label", label: "困难失败切片与人工接管正样本" },
      { from: "bd_badcase", to: "bd_dr", label: "定向长尾对抗扰动扩增需求" }
    ]
  },

  business: {
    standardTitle: "连线标准（严格单一）：仅表示客户现场的「业务工单流、远程控制权、运维与财务价值流」",
    upBadge: "↑上游单流",
    downBadge: "↓下游流向",
    upTitle: "上游业务/数据输入：",
    downTitle: "下游业务/价值流向：",
    staticNotes: {},
    edges: [
      { from: "bz_erp_mes", to: "bz_scheduler", label: "生产工单 / 零售线上实时订单" },
      { from: "bz_erp_mes", to: "bz_studio", label: "客户工艺 SOP 与接口契约" },
      { from: "bz_sdk_eco", to: "bz_studio", label: "标准化原子技能插件节点" },
      { from: "bz_sdk_eco", to: "bz_store", label: "签名审核上架的行业技能包" },
      { from: "bz_studio", to: "bz_scheduler", label: "编排完成的场景作业流程" },
      { from: "bz_studio", to: "bz_sop", label: "标准化现场快速换线模板" },
      { from: "bz_store", to: "bz_ota", label: "客户订阅下发的技能软件版本" },

      { from: "bz_scheduler", to: "bz_cloud_edge", label: "波次合并后的任务执行队列" },
      { from: "bz_scheduler", to: "bz_facility", label: "呼梯 / 开门 / 机床联锁请求" },
      { from: "bz_scheduler", to: "bz_power_sta", label: "波谷错峰自动回充/换电指令" },
      { from: "bz_edge_box", to: "bz_cloud_edge", label: "低抖动局域网边缘推理算力" },
      { from: "bz_cloud_edge", to: "bz_workcell", label: "现场执行与弱网降级指令" },
      { from: "bz_ota", to: "bz_workcell", label: "灰度下发的固件与模型更新" },
      { from: "bz_ota", to: "bz_monitor", label: "升级成功率与回滚状态上报" },

      { from: "bz_facility", to: "bz_workcell", label: "门禁/机床门就绪安全联锁信号" },
      { from: "bz_power_sta", to: "bz_workcell", label: "自动补能与 24h 续航供给" },
      { from: "bz_tool_rack", to: "bz_workcell", label: "按工序快换夹爪/吸盘末端" },
      { from: "bz_site_survey", to: "bz_workcell", label: "勘场准入与千元微改造规范" },
      { from: "bz_site_survey", to: "bz_sop", label: "甲乙方边界与验收基线" },

      { from: "bz_workcell", to: "bz_monitor", label: "机队实时状态/温升/产量遥测" },
      { from: "bz_workcell", to: "bz_hitl_route", label: "超纲异常熔断与求助现场帧" },
      { from: "bz_workcell", to: "bz_hrc_safety", label: "混流区域安全距离与意图播报" },
      { from: "bz_hitl_route", to: "bz_hitl_ops", label: "按停线损失排序的接管工单" },
      { from: "bz_hitl_ops", to: "bz_workcell", label: "WebRTC 点选/遥操脱困指令" },
      { from: "bz_hitl_ops", to: "bz_rnv", label: "人工接管频次与 1:N 运维成本" },

      { from: "bz_monitor", to: "bz_pm_maint", label: "电流/温升异常触发预警工单" },
      { from: "bz_monitor", to: "bz_rnv", label: "有效稼动率与单量产出数据" },
      { from: "bz_pm_maint", to: "bz_workcell", label: "预防性快拆备件更换维护" },
      { from: "bz_hrc_safety", to: "bz_sop", label: "人机零事故安全达标记录" },
      { from: "bz_sop", to: "bz_rnv", label: "8 小时烤机黑盒验收通过基线" },
      { from: "bz_rnv", to: "bz_billing", label: "月度净值核算与回本对账单" }
    ]
  }
};
