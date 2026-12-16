---
id: 2026-12-16_arxiv-satr-ntn-cross-orbital-recovery-industrial-iot-multi-orbit-6g
date_published: 2026-12-12
date_found: 2026-12-16
type: academic-paper
technology: satellite
title_en: "SATR-NTN: Satisfaction-Preserving Cross-Orbital Recovery of Industrial IoT Services in Multi-Orbit 6G Non-Terrestrial Networks"
title_zh: "SATR-NTN：多轨道 6G 非地面网络中工业物联网服务的保满意度跨轨道恢复"
url: "https://arxiv.org/abs/2612.19746"
source_quality: full
topics: [multi-orbit NTN, network slicing, failure recovery, industrial IoT, LEO MEO GEO, virtual network functions, MISOCP]
topic_primary: sat-iot
topics_secondary: [leo-constellations, sat-ai]
novelty_score: 3
---

## Summary (EN)

This paper (Basu et al., Ericsson Research India, IIT Kharagpur and Meharry Medical College; arXiv, 12 Dec 2026; submitted to the IEEE Internet of Things Journal) considers industrial sites such as mines, offshore platforms and pipelines that reach their operators over satellite links. In the 6G setting the authors describe, their monitoring, control and analytics functions run as virtual network functions (VNFs) in a network slice spanning LEO, MEO and GEO, split into one sub-slice per orbit, with compute available in ground data centres at the teleports and on the satellites. The question studied is how the sub-slices back each other up when a host becomes unavailable: a power or cooling fault at a teleport, a hardware fault, a regional disaster taking out neighbouring sites together, or a satellite shedding compute in eclipse.

Recovery follows a three-part operating rule: recover inside the home sub-slice first, escalate to other orbits only if that is not enough, and do not harm the services still running (the incumbents). Quality is scored by a Satisfaction Index (SI) that measures each service against its own pre-failure service time: 1 when the service is back within a tolerance band, falling linearly to 0 at its deadline. The paper formulates recovery as a lexicographic mixed-integer second-order cone program, proves that a slower orbit costs more CPU the more quality is demanded, shows the problem is strongly NP-hard, and bounds the price of recovering at home first.

The proposed slack-aware tiered recovery (Satr) runs in polynomial time. The authors report that it comes within 0.001 SI of the exact optimum on average after one site failure and provably within about 0.01 after two or three. In a geometry-based simulator with six real teleport sites, its home-first variant gains 0.07 to 0.24 SI over same-sub-slice recovery and 0.26 to 0.89 SI over adapted prior methods, and a 6 dB carrier-to-noise floor on recovery options halves the bit error rate of moved services relative to before the failure, at a cost of 0.003 SI.

## Summary (ZH)

本文（Basu 等，爱立信印度研究院、印度理工学院卡拉格普尔分校与 Meharry 医学院；arXiv，2026 年 12 月 12 日；已投 IEEE Internet of Things Journal）关注矿山、海上平台和管道等通过卫星链路与运营方相连的工业场所。在作者设想的 6G 场景中，其监测、控制与分析功能以虚拟网络功能（VNF）形式运行在跨 LEO、MEO 与 GEO 的网络切片中，每个轨道一个子切片，算力既位于信关站的地面数据中心，也位于卫星上。论文研究当某个主机不可用时（信关站供电或制冷故障、硬件故障、区域性灾害同时摧毁相邻站点，或卫星在日蚀期间减少算力），各子切片如何相互备份。

恢复遵循三部分运行规则：先在本轨道子切片内恢复，仅当不足时才升级到其他轨道，且不损害仍在运行的业务（在位业务）。质量用满意度指数（SI）评分，它以每项业务自身故障前的服务时间为基准：恢复到容差带内为 1，并线性下降到其截止时间处的 0。论文将恢复建模为字典序混合整数二阶锥规划，证明轨道越慢、要求的质量越高，所需 CPU 越多，证明该问题强 NP 难，并给出先在本轨道恢复所付出代价的界。

所提的松弛感知分层恢复（Satr）为多项式时间算法。作者报告，单站点故障后其平均与精确最优相差不超过 0.001 SI，两到三个站点故障后可证明在约 0.01 以内。在含六个真实信关站的几何仿真器中，其"本轨优先"变体比同子切片恢复高 0.07 至 0.24 SI，比改造后的已有方法高 0.26 至 0.89 SI；对恢复选项设置 6 dB 载噪比下限，可使被迁移业务的误码率相对故障前减半，代价为 0.003 SI。

## Key technical points (EN)

- Orbit-dependent CPU cost: a slower path leaves less time for processing, so the same satisfaction needs more CPU, and the penalty grows with the satisfaction demanded. Recovery schemes that redeploy a VNF with its old CPU cannot use a slower orbit.
- Worked example in the paper: a function that ran on a GEO ground host is re-hosted, after the host fails, on remaining parts of GEO (0.285 s one-way latency), MEO (0.095 s) or LEO (0.035 s) hosts; the one-way latencies are illustrative 3GPP TS 22.261 targets.
- Placement is atomic, so recovery is a packing problem; the paper proves strong NP-hardness and that applying the home-first rule request by request in arrival order can lose half of the recoverable services.
- Incumbent protection comes in three modes; the paper evaluates robustness to these modes, satellite failures with rerouting, and a link-quality-aware option filter.
- Evaluation compares Satr with the exact optimum, certified bounds and six baselines in a simulator using the 3GPP link budget and six real teleport sites; a 42-page supplement holds the proofs, algorithms and simulator description.
- The work extends a four-page study accepted for the COMSNETS 2027 Graduate Forum; the authors list intelligent VNF pre-selection and multi-agent coordination between sub-slice controllers as future work.

## Key technical points (ZH)

- 与轨道相关的 CPU 代价：路径越慢，留给处理的时间越少，同样的满意度需要更多 CPU，且惩罚随所要求的满意度增大。以旧 CPU 重新部署 VNF 的恢复方案无法使用较慢的轨道。
- 论文中的算例：原运行在 GEO 地面主机上的功能在该主机故障后，被迁移到剩余的 GEO（单向时延 0.285 s）、MEO（0.095 s）或 LEO（0.035 s）主机部分容量上；这些单向时延取自 3GPP TS 22.261 的目标值，仅作示意。
- 放置不可拆分，因此恢复是装箱问题；论文证明其强 NP 难，并证明按到达顺序逐个请求应用"本轨优先"规则可能损失一半可恢复的业务。
- 在位业务保护有三种模式；论文评估了对这些模式、带重路由的卫星故障以及链路质量感知选项过滤的鲁棒性。
- 评估将 Satr 与精确最优、可证明的界以及六种基线对比，仿真器采用 3GPP 链路预算与六个真实信关站；42 页补充材料包含证明、算法与仿真器说明。
- 本工作扩展了一篇已被 COMSNETS 2027 研究生论坛接收的四页研究；作者将智能 VNF 预选择以及子切片控制器之间的多智能体协调列为后续工作。

## Why it matters / what's new (EN)

The paper frames failure recovery for satellite-hosted and teleport-hosted compute as a cross-orbit problem in which latency becomes a CPU cost, and it measures recovery against each service's own pre-failure timing instead of only whether it still runs. The authors state that in the prior work they found, a VNF's compute demand is fixed or not modelled, and recovered quality is not measured against the service's own pre-failure performance. All performance figures are simulations; the paper does not report field deployments.

## Why it matters / what's new (ZH)

论文将卫星与信关站上算力的故障恢复表述为跨轨道问题，其中时延转化为 CPU 代价，并且以每项业务自身故障前的时序来衡量恢复质量，而不只看其是否仍在运行。作者称，在其找到的已有工作中，VNF 的算力需求固定或未被建模，恢复后的质量也未与业务自身故障前的性能对比。所有性能数据均来自仿真；论文未报告现场部署。

## Images

None.
