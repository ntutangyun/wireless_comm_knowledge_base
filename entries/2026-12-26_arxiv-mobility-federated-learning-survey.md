---
id: 2026-12-26_arxiv-mobility-federated-learning-survey
date_published: 2026-12-21
date_found: 2026-12-26
type: academic-paper
technology: edge-ai
title_en: "Survey: federated learning in mobile networks organised around client mobility"
title_zh: "综述：以客户端移动性为主线的移动网络联邦学习"
url: "https://arxiv.org/abs/2612.34170"
source_quality: full
topics: [federated-learning, mobility, survey, handover, LEO]
topic_primary: edge-federated-learning
topics_secondary: []
novelty_score: 2
cover: "https://arxiv.org/html/2612.34170v1/5-4-Representative_Application.png"
cover_kind: figure
---

## Summary (EN)
Xing Chang, Marie Siew (Singapore University of Technology and Design) and co-authors (arXiv 21 Dec 2026, 30 pages per the arXiv comment) survey federated learning, where devices train a shared model locally and upload model updates, for clients that move.

The survey looks at how movement affects three things together: whether a selected client's update arrives before the round closes, how local data differ and drift, and whether privacy mechanisms that assume stable participation still work. It sorts methods by these three and reviews uses in vehicles, UAVs, low-Earth-orbit satellites and mobile robots.

It is mainly a literature survey; the authors add three illustrative simulations of their own, on participation, data shift and differential privacy under mobility.

## Summary (ZH)
Xing Chang、Marie Siew（新加坡科技与设计大学）及合作者（arXiv 2026 年 12 月 21 日，arXiv 备注为 30 页）综述了客户端处于移动状态时的联邦学习，即设备在本地训练共享模型并上传模型更新。

综述考察移动性对三方面的综合影响：被选中客户端的更新能否在本轮结束前送达、本地数据如何差异化和漂移、假定参与稳定的隐私机制是否仍然有效。论文按这三方面归类已有方法，并评述其在车辆、无人机、低轨卫星和移动机器人中的应用。

这主要是一篇文献综述；作者另做了三组说明性仿真，分别考察移动性对参与、数据漂移和差分隐私的影响。

## Key technical points (EN)
- Contact time is the common constraint: a client contributes only if training and upload finish while it is still connected.
- Compression and pruning let more clients finish, but each update then carries less information; late updates that are accepted are stale.
- Clients with short or rare contacts are selected less often and discounted more, so their environments are under-represented.
- Dropouts can leave secure aggregation with too few recovery shares and differential privacy with too little noise.
- The authors find that most reviewed participation studies use synthetic or simulated movement, and few use recorded traces or a road testbed.

## Key technical points (ZH)
- 接触时间是共同约束：只有在仍保持连接时完成训练和上传，客户端才有贡献。
- 压缩和剪枝让更多客户端能完成，但每次更新携带的信息变少；被接受的迟到更新则是过时的。
- 接触短或少的客户端被选中更少、被打折更多，因而其所在环境在模型中代表性不足。
- 掉线可能使安全聚合的恢复份额不足，使差分隐私的噪声不够。
- 作者发现，所评述的参与管理研究多用合成或仿真移动轨迹，使用实录轨迹或道路试验台的很少。

## Why it matters / what's new (EN)
It argues that mobility is more than a connectivity problem for scheduling: the same missed uploads also bias the model and weaken privacy guarantees. The authors call for a public benchmark in which each client's movement decides both when it can upload and what data it collects.

## Why it matters / what's new (ZH)
论文认为移动性不只是调度层面的连接问题：同样的上传失败还会使模型产生偏差并削弱隐私保证。作者呼吁建立公开基准，让每个客户端的移动同时决定它何时能上传、能采集到什么数据。

## Images
![Representative federated learning applications in four mobile settings | 四类移动场景中的联邦学习应用](https://arxiv.org/html/2612.34170v1/5-4-Representative_Application.png)
