---
id: 2026-12-16_arxiv-world-model-jepa-hybrid-digital-analog-semcom-3d-perception
date_published: 2026-12-13
date_found: 2026-12-16
type: academic-paper
technology: edge-ai
title_en: "World Models as Non-Fading Diversity: Probabilistic 3D JEPA for Hybrid Digital-Analog Semantic Communication"
title_zh: "世界模型作为非衰落分集：面向混合数模语义通信的概率 3D JEPA"
url: "https://arxiv.org/abs/2612.20446"
source_quality: full
topics: [semantic communication, collaborative 3D perception, JEPA world model, hybrid digital-analog, Rayleigh block fading, Slepian-Wolf coding]
topic_primary: task-oriented-communication
novelty_score: 3
---

## Summary (EN)

The paper (arXiv, submitted 13 Dec 2026) targets collaborative 3D perception with multiple edge nodes (UAVs, vehicles and roadside units) that send observations to an edge fusion center over wireless uplinks. The authors state that the lightweight nodes are constrained in computation and uplink bandwidth, and that the semantics in each individual frame are vulnerable to deep fading.

Their multi-node hybrid digital-analog (HDA) semantic communication framework has each node send Slepian-Wolf coded semantic decisions over a digital layer and linear measurements of latent vectors over an analog layer. At the fusion center, a probabilistic 3D joint-embedding predictive architecture (JEPA) world model serves as decoder side information for both layers and plans the next transmission by feeding back posterior error probabilities, while the nodes stay stateless. The authors prove that, for the fused semantic decision, the world-model prior is equivalent to a non-fading diversity branch (error probability derived in an exact integral form), and derive a closed-form MMSE distortion for analog decoding with the prior under Rayleigh block fading.

The link is simulated: Rayleigh block-fading uplinks with a downlink feedback channel, evaluated on three multi-node RGB-D datasets (V2X-Sim 2.0, a close-range multi-UAV dataset, and a wide-area multi-UAV dataset built in AirSim). The paper reports up to 32.2% higher mean intersection over union for 3D semantic mapping than state-of-the-art semantic-communication baselines, with robustness at low SNR using a lightweight transmit module at each node.

## Summary (ZH)

论文（arXiv，2026 年 12 月 13 日提交）面向多个边缘节点（无人机、车辆和路侧单元）通过无线上行向边缘融合中心发送观测的协同 3D 感知。作者指出，轻量节点的计算与上行带宽受限，且单帧中的语义容易受深衰落影响。

其多节点混合数模（HDA）语义通信框架中，每个节点在数字层发送 Slepian-Wolf 编码的语义判决，在模拟层发送潜变量向量的线性测量。融合中心用一个概率 3D 联合嵌入预测架构（JEPA）世界模型作为两层的译码端边信息，并通过反馈后验错误概率来规划下一次传输，而节点保持无状态。作者证明，对于融合后的语义判决，世界模型先验等价于一个非衰落分集支路（错误概率以精确积分形式给出），并推导出在瑞利块衰落下带先验的模拟译码的闭式 MMSE 失真。

链路为仿真：瑞利块衰落上行加下行反馈信道，在三个多节点 RGB-D 数据集上评估（V2X-Sim 2.0、近距多无人机数据集，以及在 AirSim 中构建的广域多无人机数据集）。论文报告 3D 语义建图的平均交并比比最先进的语义通信基线最高提升 32.2%，并在低信噪比下保持稳健，每个节点只需轻量的发送模块。

## Key technical points (EN)

- Link: simulated Rayleigh block-fading uplinks from the nodes to the fusion center plus a downlink carrying posterior error probabilities and decoding acknowledgments; no over-the-air measurement. Evaluated at a bandwidth ratio of 1/16 in the headline comparison.
- Digital layer: Slepian-Wolf coded semantic decisions at rates from {0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4} bits per complex symbol with a 1.5 dB SNR gap for practical codes; analog layer: linear measurements of latent vectors whose number is set from the previous frame's feedback.
- World model: a probabilistic 3D JEPA at the fusion center acts as Wyner-Ziv-style decoder side information; nodes cache only the latest feedback and store no previous frames.
- Theory: Theorem on the error probability of the fused semantic decision shows the prior behaves as a non-fading diversity branch; the MMSE analysis shows that, with few measurements, the predictive variances of the unmeasured directions dominate the distortion.
- Datasets: V2X-Sim 2.0 (built on CARLA; one roadside camera plus two vehicle cameras), close-range multi-UAV (three UAVs spaced 16-36 m), wide-area multi-UAV (AirSim, five UAVs at 74-78 m altitude, first three used by default); 384x640 RGB-D, ten semantic classes.
- Reported numbers: at bandwidth ratio 1/16 the scheme reaches 83.2% on V2X-Sim, 73.0% on the close-range and 61.3% on the wide-area UAV dataset, exceeding the strongest benchmark by 32.2% on V2X-Sim and by at least 15.7% on the multi-UAV datasets.

## Key technical points (ZH)

- 链路：仿真，节点到融合中心为瑞利块衰落上行，另有一条承载后验错误概率与译码确认的下行；没有空口实测。主要对比在带宽比 1/16 下进行。
- 数字层：Slepian-Wolf 编码的语义判决，速率取自 {0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4} 比特/复符号，实际编码有 1.5 dB 的 SNR 间隙；模拟层：潜变量向量的线性测量，其数量由上一帧的反馈确定。
- 世界模型：融合中心的概率 3D JEPA 充当 Wyner-Ziv 式译码端边信息；节点只缓存最新反馈，不存储历史帧。
- 理论：关于融合语义判决错误概率的定理表明先验表现为非衰落分集支路；MMSE 分析表明，测量数较少时，未测量方向的预测方差主导失真。
- 数据集：V2X-Sim 2.0（基于 CARLA，一台路侧相机加两辆车的相机）、近距多无人机（三架无人机，间距 16-36 m）、广域多无人机（AirSim，五架无人机，高度 74-78 m，默认使用前三架）；384x640 RGB-D，十个语义类别。
- 报告数字：在带宽比 1/16 下，该方案在 V2X-Sim 上达到 83.2%，近距无人机数据集 73.0%，广域无人机数据集 61.3%，在 V2X-Sim 上比最强基准高 32.2%，在多无人机数据集上至少高 15.7%。

## Why it matters / what's new (EN)

The task is a downstream computation (3D semantic mapping) and the transmission is designed around it: what the nodes send, how many analog measurements they send, and which voxels get more of them are all driven by the fusion center's world-model uncertainty rather than by reconstruction of the observations. The evidence is simulated fading links and the datasets listed above (two of them simulator-built: V2X-Sim on CARLA and the AirSim wide-area set), so it shows the design principle and a theoretical equivalence, not a deployed system or an over-the-air measurement.

## Why it matters / what's new (ZH)

任务是下游计算（3D 语义建图），传输围绕该任务设计：节点发送什么、发送多少模拟测量、哪些体素分得更多测量，都由融合中心世界模型的不确定性驱动，而不是为了重建观测。证据来自仿真衰落链路以及上述数据集（其中两个由仿真器构建：基于 CARLA 的 V2X-Sim 和 AirSim 广域数据集），因此展示的是设计原理和理论等价性，而不是已部署系统或空口实测。

## Images

![System model: multi-node hybrid digital-analog semantic communication with a fusion-center world model | 系统模型：带融合中心世界模型的多节点混合数模语义通信](https://arxiv.org/html/2612.20446v1/sysmodel.png)
