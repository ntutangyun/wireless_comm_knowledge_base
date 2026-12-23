---
id: 2026-12-02_arxiv-td-ckm-task-driven-channel-knowledge-map-leo-edge-offloading
date_published: 2026-11-27
date_found: 2026-12-02
technology: edge-ai
type: academic-paper
title_en: "Task-Driven Maintenance of Dynamic Channel Knowledge Maps in LEO-Assisted Edge Networks"
title_zh: "LEO 辅助边缘网络中动态信道知识图的任务驱动维护"
url: "https://arxiv.org/abs/2611.37525"
source_quality: full
topics: [channel-knowledge-map, LEO-assisted-edge, computation-offloading, user-association, decision-regret, Kalman-filtering]
topic_primary: edge-orchestration
topics_secondary: [compute-offloading]
novelty_score: 2
cover: "https://arxiv.org/html/2611.37525v1/sim_scene.png"
cover_kind: figure
---

## Summary (EN)

The paper (Linghao Zhang, Zixiang Ren, Haitao Zhao, Bo Xu and Rui Zhang; arXiv eess.SY, v1 27 November 2026, 13 pages) considers LEO satellite-assisted edge networks in which terminals can use computing and communication services from base stations and from satellites. Network-level decisions such as user association and partial computation offloading query a channel knowledge map (CKM) for large-scale channel gain and SNR, and the authors point out that this knowledge ages within minutes while refreshing it costs extra measurements.

Link: simulated terrestrial and satellite links. Terrestrial links follow 3GPP urban macro, urban micro and rural macro models and satellite links follow the 3GPP non-terrestrial network model, at 3.5 GHz and 20 GHz carriers with 10 MHz per user, in a 3 km by 3 km district with 89 macro and 64 micro base stations and a Walker-delta LEO shell (550 km, 72 planes of 22 satellites). No over-the-air measurement is involved.

Instead of maintaining the CKM by error, uncertainty or age, the authors value each extra measurement by the expected reduction in decision regret for the decisions that query the map. They model the CKM as a Gaussian belief over environment residuals indexed by cell, base station and satellite sky direction, updated by Kalman filtering, and propose TD-CKM with a closed-form value per candidate measurement and an adaptive Lagrangian price for the measurement budget. They report that TD-CKM matches the regret of the strongest baseline with 30% to 40% fewer extra measurements, and that map-centric policies reduce map error more but reduce decision regret by less than 4%, compared with 36% for TD-CKM.

## Summary (ZH)

论文（Linghao Zhang、Zixiang Ren、Haitao Zhao、Bo Xu、Rui Zhang；arXiv eess.SY，v1 2026 年 11 月 27 日，13 页）考虑 LEO 卫星辅助的边缘网络，终端可同时使用基站和卫星提供的计算与通信服务。用户关联、部分计算卸载等网络级决策需要查询信道知识图（CKM）获取大尺度信道增益和信噪比；作者指出这些知识在数分钟内就会失效，而刷新需要额外测量。

所经链路：仿真的地面与卫星链路。地面链路采用 3GPP 城市宏小区、城市微小区和乡村宏小区模型，卫星链路采用 3GPP 非地面网络模型，载频 3.5 GHz 和 20 GHz，每用户 10 MHz；场景为 3 km × 3 km 的城区，含 89 个宏基站、64 个微基站和一个 Walker-delta LEO 星座（550 km，72 个轨道面，每面 22 颗卫星）。不涉及空口实测。

作者不再按误差、不确定性或时效来维护 CKM，而是按每次额外测量对查询该图的决策遗憾的期望降低量来评估其价值。他们把 CKM 建模为按小区、基站和卫星天空方向索引的环境残差高斯信念，用卡尔曼滤波更新，并提出 TD-CKM：对每个候选测量给出闭式价值，并用自适应拉格朗日价格满足测量预算。作者报告，TD-CKM 以少 30% 至 40% 的额外测量达到最强基线的遗憾水平；以地图为中心的策略能更多降低地图误差，却只使决策遗憾降低不到 4%，而 TD-CKM 为 36%。

## Key technical points (EN)

- Two decision types query the map: user association (discrete) and partial offloading (continuous, depends only on the serving link). Tasks have 0.3 to 6 Mbit of input and 150 to 1500 cycles per bit; local computing 1 to 2 GHz, base station 5 GHz, satellite 2.5 GHz.
- About 2,600 dual-mode terminals; routine reports every 30 s (about 1,050 per 10 s slot among about 4,700 candidate reports); association re-evaluated every 60 s and offloading tasks started every 30 s on average.
- The simulated channels include effects outside the CKM model: random 8 to 16 dB blockages, a moving rain cell and a campus arrival surge.
- Five baselines (Regret-priority, Demand-weighted, Max-variance, MSE greedy, AoI) plus Routine-only and All-candidates references; 10 seeds with 95% confidence intervals.
- At a budget of 150 measurements per slot, TD-CKM measures 4% of the candidates left after routine reports and closes 76% of the regret gap between Routine-only and All-candidates; its association rate loss is 15% lower than Regret-priority's while the excess offloading delay differs by about 1%.

## Key technical points (ZH)

- 两类决策查询该图：用户关联（离散）和部分卸载（连续，仅依赖服务链路）。任务输入 0.3 至 6 Mbit，计算强度 150 至 1500 周期/比特；本地算力 1 至 2 GHz，基站 5 GHz，卫星 2.5 GHz。
- 约 2,600 个双模终端；常规上报每 30 s 一次（每个 10 s 时隙约 1,050 条，候选上报约 4,700 条）；关联每 60 s 重评估一次，卸载任务平均每 30 s 启动一次。
- 仿真信道包含 CKM 模型之外的效应：随机 8 至 16 dB 遮挡、移动雨区和校园到达激增。
- 五个基线（Regret-priority、Demand-weighted、Max-variance、MSE greedy、AoI）及仅常规上报和测量全部候选两个参照；10 个随机种子，95% 置信区间。
- 在每时隙预算 150 次测量时，TD-CKM 测量常规上报后剩余候选的 4%，弥合了仅常规上报与测量全部候选之间 76% 的遗憾差距；其关联速率损失比 Regret-priority 低 15%，而额外卸载时延相差约 1%。

## Why it matters / what's new (EN)

Here the satellite and terrestrial links are the object of the optimisation and the offloading split ratio is one of the two decisions whose regret the method minimises, so channel knowledge and computation placement are treated together. The compute content is thin (partial offloading of generic tasks, not AI) and everything is simulated; the percentages are the authors' own results against their listed baselines.

## Why it matters / what's new (ZH)

这里卫星与地面链路本身就是优化对象，卸载划分比例是方法所最小化遗憾的两个决策之一，因此信道知识与计算放置被放在一起考虑。计算内容较薄（通用任务的部分卸载，非 AI），且全部为仿真；百分比为作者相对其所列基线的结果。
