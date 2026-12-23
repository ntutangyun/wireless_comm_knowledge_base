---
id: 2026-11-30_arxiv-marl-federated-learning-lossy-wireless-udp-rul-prediction
date_published: 2026-11-24
date_found: 2026-11-30
technology: edge-ai
type: academic-paper
title_en: "Multi Agent Reinforcement Learning enhanced Federated Learning for Predicting Remaining Useful Lifetime"
title_zh: "多智能体强化学习增强的联邦学习用于剩余使用寿命预测"
url: "https://arxiv.org/abs/2611.31880"
source_quality: full
topics: [federated-learning, MARL, QMIX, lossy-wireless, UDP, packet-loss, retransmission, layer-selection, CMAPSS]
topic_primary: edge-federated-learning
topics_secondary: [edge-ai-networking]
novelty_score: 2
cover: "https://arxiv.org/html/2611.31880v1/Fig1.png"
cover_kind: figure
---

## Summary (EN)

The paper (Rajarshi Chattopadhyay and Chen-Khong Tham, National University of Singapore; arXiv cs.LG, 24 November 2026; 10 pages) considers federated learning (FL) of a remaining-useful-life (RUL) predictor where the clients (for example vehicular or airborne components) reach the central server over lossy wireless links using UDP, so model weights are dropped in transit.

Link: simulated lossy wireless channel. The channel is modelled only as a per-weight packet-drop probability; a dropped weight keeps its previous value at the client on the downlink, and is left out of the weighted average on the uplink. Each FL client has a cooperative multi-agent reinforcement learning (MARL) agent, trained with QMIX value-function factorisation, that chooses two things per round: which fraction of the model's layers to transmit (bottom quarter, half and so on) and the maximum number of retransmissions per weight (zero means the client skips the round). The agent observes its probing loss, last upload latency, number of UDP packets used, layers selected and data size, and its reward balances accuracy gain against communication cost. The model trained is a Graph Convolution Position-Aware Transformer (GCPATr) on the CMAPSS turbofan dataset (FD001-FD004) with non-IID clients.

The abstract reports lower mean square error than standard FL, with the largest gain at high packet loss (up to 18% on FD003 at 50% loss). Results are mixed on FD004, and the ablation shows that retransmission control alone often reaches the lowest final MSE at 30% loss.

## Summary (ZH)

论文（新加坡国立大学 Rajarshi Chattopadhyay、Chen-Khong Tham；arXiv cs.LG，2026 年 11 月 24 日；10 页）研究剩余使用寿命（RUL）预测器的联邦学习（FL）：客户端（例如车辆或飞机部件）通过有损无线链路并使用 UDP 与中心服务器通信，模型权重在传输中会丢失。

所经链路：仿真的有损无线信道。信道仅建模为逐权重丢包概率；下行丢失的权重在客户端沿用旧值，上行丢失的权重不参与加权平均。每个 FL 客户端配有一个协作式多智能体强化学习（MARL）智能体，采用 QMIX 值函数分解训练，每轮决定两件事：传输模型的哪一部分层（底部四分之一、一半等）以及每个权重的最大重传次数（取 0 表示该客户端本轮不参与）。智能体观测探测损失、上次上传时延、使用的 UDP 包数、所选层数和数据量，奖励在精度提升与通信开销之间权衡。训练的模型为图卷积位置感知 Transformer（GCPATr），数据为 CMAPSS 涡扇数据集（FD001–FD004），客户端为非独立同分布。

摘要报告其均方误差低于标准 FL，高丢包下增益最大（FD003 在 50% 丢包时最多 18%）。FD004 上结果好坏参半，消融实验显示在 30% 丢包下仅做重传控制往往就能达到最低的最终 MSE。

## Key technical points (EN)

- The link-dependent knobs are layer-subset size and a retransmission cap, chosen per client per round by the learned policy; transmitted volume therefore grows with loss (the paper reports communication load increasing monotonically with the loss rate, with more than 50,000 for FD002 and FD004 at 50% loss in its own load metric).
- FD003 gains over standard FL are about 10.7%, 12.5% and 18.0% at the three higher loss rates in its tables; FD001 and FD002 also improve at high loss, while FD004 is mixed (worse than FL at some loss rates).
- Ablation (FD001, FD002 at 10% and 30% loss): retransmission-only control gives the lowest final MSE at 30% loss on both; layer-selection-only helps less; the full policy gives the smoothest convergence.
- The channel is simulated (per-weight drop probability); the authors list training against variable loss in actual wireless networks as future work.

## Key technical points (ZH)

- 与链路相关的控制量为层子集大小和重传上限，由学得的策略逐客户端逐轮选取；因此传输量随丢包率增加（论文报告通信负载随丢包率单调上升，FD002 与 FD004 在 50% 丢包时按其自身负载度量超过 50,000）。
- 表中 FD003 在三个较高丢包率下相对标准 FL 的增益约为 10.7%、12.5% 和 18.0%；FD001 和 FD002 在高丢包下也有改进，FD004 则好坏参半（部分丢包率下比 FL 更差）。
- 消融（FD001、FD002，10% 与 30% 丢包）：在 30% 丢包下仅重传控制在两个数据集上均给出最低最终 MSE；仅层选择效果较弱；完整策略收敛最平稳。
- 信道为仿真（逐权重丢包概率）；作者把在真实无线网络的可变丢包下训练列为未来工作。

## Why it matters / what's new (EN)

It is a small, clearly-scoped example of a wireless link shaping a learning loop: a learned per-client policy picks how many layers to send and how many retransmissions to allow; in the paper's results, retransmissions rise with the loss rate while the number of layers selected stays relatively stable. The evidence is limited to a drop-probability simulation, one dataset family and mixed results on one subset, so it is incremental research rather than a link measurement.

## Why it matters / what's new (ZH)

这是无线链路塑造学习环路的一个范围明确的小例子：由学得的逐客户端策略决定发送多少层、允许多少次重传；论文结果显示，重传次数随丢包率上升，而所选层数在不同丢包率下基本稳定。证据仅限于丢包概率仿真、单一数据集系列以及某一子集上的好坏参半结果，因此属于增量研究，而非链路实测。
