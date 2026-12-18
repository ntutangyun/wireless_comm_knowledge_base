---
id: 2026-12-18_arxiv-polycod-polynomial-time-xapp-conflict-detection-open-ran
date_published: 2026-12-15
date_found: 2026-12-18
technology: cellular
type: academic-paper
title_en: "PolyCoD: A Polynomial-Time Holistic Approach for Conflict Detection in Open RAN"
title_zh: "PolyCoD：Open RAN 中多项式时间的整体式 xApp 冲突检测方法"
url: "https://arxiv.org/abs/2612.24384"
source_quality: full
topics: [O-RAN, xApp, Near-RT-RIC, conflict-detection, hypergraph, conflict-management]
topic_primary: open-ran
topics_secondary: [cellular-ai]
novelty_score: 3
---

## Summary (EN)
In O-RAN, xApps from different vendors run on the Near-RT RIC and optimise different objectives, so their control actions can conflict, for example a throughput-maximising xApp requesting more resources while an energy-saving xApp limits them. PolyCoD is a two-phase conflict detector that models the relationships among xApps, their control parameters and KPIs as hypergraphs and graphs, and detects and classifies conflicts with matrix operations on incidence and adjacency matrices.

The static phase detects direct conflicts (xApps requesting overlapping ranges of the same parameter) and indirect conflicts (xApps affecting the same KPI through different parameters). The dynamic phase detects implicit conflicts that arise at runtime when parameter-to-KPI associations and parameter-to-parameter dependencies change; it is split into implicit direct (IDC) and implicit indirect (IIC) conflicts. PolyCoD sits in the Conflict Detection Controller of a Conflict Management System in the Near-RT RIC and passes the involved xApps, parameters and KPIs to a mitigation controller. The authors claim polynomial-time complexity for detecting all three conflict types and state that, to their knowledge, it is the first work to achieve this.

Evaluation has three parts, run on a Windows workstation (Intel Core i7-13700, 32 GB RAM). A Python study on synthetic hypergraphs (HyperNetX) varies the number of xApps, parameters and KPIs over [20-1000], [50-8000] and [10-600] in seven configurations, averaged over 30 random sets for the static phase and 900 cases for the dynamic phase. A MATLAB 5G Toolbox simulation with 8 xApps, 16 parameters (e.g. CIO, PRB) and 9 KPIs (e.g. HOSR, SINR) shows concrete conflicts. A comparison against four published learning or statistical detectors reports 4.60%-36.96% relative F1 improvement and 25.16%-99.48% relative runtime improvement.

## Summary (ZH)
在 O-RAN 中，来自不同厂商的 xApp 运行在 Near-RT RIC 上并优化各自目标，其控制动作可能相互冲突，例如以吞吐量最大化为目标的 xApp 请求更多资源，而节能 xApp 限制资源。PolyCoD 是一个两阶段冲突检测器，用超图和图建模 xApp、控制参数与 KPI 之间的关系，并通过关联矩阵和邻接矩阵上的矩阵运算检测并分类冲突。

静态阶段检测直接冲突（多个 xApp 对同一参数请求重叠的取值范围）和间接冲突（xApp 通过不同参数影响同一 KPI）。动态阶段检测运行时参数-KPI 关联和参数-参数依赖变化所产生的隐式冲突，并分为隐式直接冲突（IDC）与隐式间接冲突（IIC）。PolyCoD 位于 Near-RT RIC 冲突管理系统的冲突检测控制器中，并把涉及的 xApp、参数和 KPI 交给缓解控制器。作者声称对三类冲突的检测均达到多项式时间复杂度，并称据其所知这是首个做到这一点的工作。

评估分三部分，运行于 Windows 工作站（Intel Core i7-13700、32 GB 内存）。Python 研究在合成超图（HyperNetX）上，于七种配置中把 xApp、参数、KPI 数量分别在 [20-1000]、[50-8000]、[10-600] 范围内变化，静态阶段对 30 组随机样本取平均，动态阶段对 900 个案例取平均。MATLAB 5G Toolbox 仿真使用 8 个 xApp、16 个参数（如 CIO、PRB）和 9 个 KPI（如 HOSR、SINR）展示具体冲突。与四种已发表的学习式或统计式检测器对比，报告 F1 相对提升 4.60%-36.96%，运行时间相对缩短 25.16%-99.48%。

## Key technical points (EN)
- Three conflict types: direct, indirect and implicit; implicit ones are detected in the dynamic phase after parameter-KPI or parameter-parameter relationships change.
- Synthetic setup for the (20 xApps, 50 parameters, 10 KPIs) example: 1-10 parameters per xApp, 6% random parameter-parameter connections, and 10% of parameter-KPI entries updated per dynamic step; in one set the static phase found 155 direct and 530 indirect conflicts and the dynamic phase 38 direct-type and 68 indirect-type implicit conflicts (the authors attribute the indirect excess to the random generation of associations).
- MATLAB example (8 xApps, 16 parameters, 9 KPIs): 50 direct and 15 indirect conflicts in the static phase; 5 IDC and 16 IIC in the dynamic phase. One illustrated direct conflict: for HOSR, xApp TS requests CIO in [2.5, 5.3] dB while MRO requests [4.2, 5.5] dB.
- Comparison with a two-layer GCN detector on (10, 15, 20): the GCN needed 12.84 s for training and 3.06 ms to identify conflicts, versus 2.29 ms for PolyCoD. PolyCoD classified all 200 conflicts correctly, against 163 (81.5%) for the GCN; for implicit conflicts the GCN reached 32.26% precision, 50% recall and 39.22% F1. The authors attribute PolyCoD's 100% to its "correct-by-construction" algorithmic design; the test data are synthetic.
- Real-time evidence is simulation based; the authors state that a real system with diverse conflicts is difficult to construct, and name integrating conflict mitigation as the next step.

## Key technical points (ZH)
- 三类冲突：直接冲突、间接冲突与隐式冲突；隐式冲突在参数-KPI 或参数-参数关系变化后由动态阶段检测。
- (20 个 xApp、50 个参数、10 个 KPI) 示例的合成设置：每个 xApp 关联 1-10 个参数，参数间随机连接比例 6%，每个动态步骤更新 10% 的参数-KPI 条目；在其中一组中，静态阶段发现 155 个直接冲突和 530 个间接冲突，动态阶段发现 38 个直接型和 68 个间接型隐式冲突（作者把间接冲突偏多归因于关联关系的随机生成）。
- MATLAB 示例（8 个 xApp、16 个参数、9 个 KPI）：静态阶段 50 个直接冲突和 15 个间接冲突；动态阶段 5 个 IDC 和 16 个 IIC。一个直接冲突的例子：对 HOSR，xApp TS 请求 CIO 取值 [2.5, 5.3] dB，而 MRO 请求 [4.2, 5.5] dB。
- 在 (10, 15, 20) 配置下与两层 GCN 检测器对比：GCN 训练耗时 12.84 s、识别冲突耗时 3.06 ms，PolyCoD 为 2.29 ms。PolyCoD 正确分类全部 200 个冲突，GCN 为 163 个（81.5%）；对隐式冲突，GCN 的精确率 32.26%、召回率 50%、F1 39.22%。作者把 PolyCoD 的 100% 归因于其“构造即正确”的算法设计；测试数据为合成数据。
- 实时性证据基于仿真；作者指出难以构造含多种冲突的真实系统，并把集成冲突缓解列为下一步。

## Why it matters / what's new (EN)
xApp conflict management is an active O-RAN topic, and the detection overhead under the Near-RT RIC's 10 ms-1 s budget is the problem this paper targets, with a non-learning algorithm whose complexity is analysed rather than trained. The headline numbers come from synthetic and MATLAB-simulated conflicts with a model of conflicts the authors define, so the claimed accuracy and runtime advantages hold for that formulation and have not been shown on a deployed RIC. Mitigation is left as future work.

## Why it matters / what's new (ZH)
xApp 冲突管理是 O-RAN 的活跃话题；本文针对的是在 Near-RT RIC 10 ms-1 s 时间预算下检测开销过高的问题，采用的是经过复杂度分析、无需训练的非学习算法。主要数字来自合成数据和 MATLAB 仿真，冲突模型由作者自行定义，因此所称的准确率与运行时间优势仅对该建模成立，尚未在部署的 RIC 上验证。冲突缓解留待后续工作。

## Images
![Integrating PolyCoD in the Near-RT RIC (Conflict Management System) | PolyCoD 在 Near-RT RIC 冲突管理系统中的集成](https://arxiv.org/html/2612.24384v1/images/ORAN5.png)
![Confusion matrices: PolyCoD vs. GCN model | 混淆矩阵：PolyCoD 与 GCN 模型对比](https://arxiv.org/html/2612.24384v1/images/PolyCoD_vs_GRAPHICA_Confusion_Matrices.png)
