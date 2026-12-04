---
id: 2026-12-04_arxiv-wifi-based-positioning-channel-charting-app-qr-anchors
date_published: 2026-12-02
date_found: 2026-12-04
technology: wifi
type: academic-paper
title_en: "Wi-Fi-Based Positioning: A Channel Charting App"
title_zh: "基于 Wi-Fi 的定位：一个信道图（Channel Charting）应用"
url: "https://arxiv.org/abs/2612.03925"
source_quality: full
topics: [Wi-Fi CSI, channel charting, indoor positioning, semi-supervised learning, commodity Wi-Fi, dataset]
topic_primary: sensing-csi
topics_secondary: [ai-for-wifi]
novelty_score: 3
---

## Summary (EN)
The paper (Frederik Zumegen, Fatih Özdemir, Olav Tirkkonen, Christoph Studer; arXiv 2612.03925, submitted 2 December 2026; eess.SP) proposes an end-to-end framework for indoor user positioning from uplink Wi-Fi channel-state information (CSI) that avoids costly reference-positioning infrastructure. Channel charting (CC) learns a low-dimensional map of user positions from CSI without labels, but needs spatial constraints to reach real-world coordinates. The authors obtain such constraints from the user: a person carrying the transmitting phone scans QR codes installed at frequently visited places (the paper's examples are an elevator, a sink and a printer), and each scan logs an anchor identifier, its coordinates and a timestamp.

The system model has several distributed Wi-Fi sniffers, implemented as custom receivers on a software-defined radio platform, that passively record and decode packets sent by a commodity phone and compute an uplink OFDM-domain channel estimate per packet; a CSI sample is an array over APs, antennas and subcarriers. In the measurement campaign four APs with four antennas each and 104 subcarriers cover the hallways of an office floor of about 60 m by 30 m at 5 GHz, with an iPhone 15 Pro as the transmitter. The CSI feature vector is the entry-wise magnitude of the channel estimates, stacked and normalised to unit Euclidean norm, and the positioning function is a six-layer fully connected network with batch normalisation, trained with Adam and tuned with an Optuna hyperparameter search.

Training extends the timestamp-based triplet loss (samples close in time should map to nearby positions, far-apart samples farther) with three terms: a velocity-limit loss that penalises position estimates implying a speed above a walking-speed limit; an anchor-vicinity mean-squared-error loss that labels the CSI samples recorded in a time window before each QR scan with that anchor's coordinates; and an in-between anchor-area loss that, for samples recorded between two scans, penalises estimates outside the circle whose diameter is the segment between the two anchors (assuming a mostly direct path). The two anchor-based terms make the training semi-supervised, with only a small fraction of CSI samples labelled.

On a temporally held-out test set (the first ten minutes of the campaign, evaluation run A) the mean absolute positioning error is 2.64 m (median 1.27 m, 95th percentile 8.04 m) for single-shot estimates, measured at CSI samples near anchor visits since the campaign has no other ground truth. A randomly sub-sampled test set (run B) gives 0.34 m mean (0.06 m median, 0.94 m 95th percentile), which the authors say shows that sub-sampled evaluations can be optimistic. Two simplified baselines on run A: a triplet-only pipeline (7.79 m mean, after an affine alignment to real coordinates) and triplet plus anchor-vicinity MSE (2.67 m mean, but estimates scatter widely around the narrow hallways, which the velocity-limit and in-between area losses appear to suppress). Reducing the number of anchor locations used in training degrades run A only marginally and run B more, and the authors read this as generalisation to anchors unseen in training. They list as limitations that ground truth exists only at anchor locations and that the data come from one user, one phone and one environment; filtering the single-shot estimates and richer CSI features such as angle-of-arrival are suggested as future work. The CSI dataset, the phone-app and CC-pipeline source code and the CSI sniffer software are released publicly.

## Summary (ZH)
本文（Frederik Zumegen、Fatih Özdemir、Olav Tirkkonen、Christoph Studer；arXiv 2612.03925，2026 年 12 月 2 日提交；eess.SP）提出一个基于上行 Wi-Fi 信道状态信息（CSI）的端到端室内用户定位框架，避免使用昂贵的参考定位基础设施。信道图（channel charting, CC）可在无标签的情况下从 CSI 学习用户位置的低维地图，但需要空间约束才能对应到真实世界坐标。作者从用户那里获得这类约束：携带发射手机的人在常到之处安装的二维码上扫码（论文中的例子是电梯、水槽和打印机），每次扫码记录一个锚点标识、其坐标和时间戳。

系统模型中有若干分布式 Wi-Fi 嗅探器，实现为软件无线电平台上的定制接收机，被动记录并解码商用手机发出的数据包，并为每个包计算上行 OFDM 域信道估计；一个 CSI 样本是跨 AP、天线和子载波的数组。测量中，四个 AP（各 4 根天线、104 个子载波）在 5 GHz 覆盖约 60 m × 30 m 的办公楼层走廊，发射端为 iPhone 15 Pro。CSI 特征向量取信道估计的逐元素幅度，堆叠后归一化为单位欧氏范数；定位函数是带批归一化的六层全连接网络，用 Adam 训练，并通过 Optuna 超参数搜索调参。

训练在基于时间戳的三元组损失（时间上相近的样本应映射到相近位置，相距较远的样本则更远）之上增加三项：速度限制损失，惩罚隐含速度超过步行速度上限的位置估计；锚点邻近均方误差损失，把每次扫码前一个时间窗内记录的 CSI 样本标注为该锚点的坐标；以及锚点间区域损失，对两次扫码之间记录的样本，惩罚落在以两个锚点连线为直径的圆之外的估计（假设路径基本直接）。两个基于锚点的项使训练成为半监督，仅有一小部分 CSI 样本带标签。

在时间上留出的测试集（活动的前十分钟，评估运行 A）上，单次估计的平均绝对定位误差为 2.64 m（中位数 1.27 m，第 95 百分位 8.04 m），由于活动中没有其他真值，误差是在锚点访问附近的 CSI 样本处测得的。随机子采样的测试集（运行 B）平均误差 0.34 m（中位数 0.06 m，第 95 百分位 0.94 m），作者指出这说明子采样评估可能偏乐观。运行 A 上的两个简化基线：仅三元组流水线（经仿射对齐到真实坐标后平均 7.79 m），以及三元组加锚点邻近 MSE（平均 2.67 m，但估计在狭窄走廊周围大范围散布，速度限制损失与锚点间区域损失似乎抑制了这种散布）。减少训练所用锚点位置的数量，对运行 A 仅有轻微退化，对运行 B 退化更明显，作者据此认为模型可推广到训练中未出现的锚点。他们列出的局限包括：真值只存在于锚点位置，数据来自单个用户、单部手机和单一环境；对单次估计做滤波以及使用到达角等更丰富的 CSI 特征被提为后续工作。CSI 数据集、手机应用与 CC 流水线源代码以及 CSI 嗅探器软件均已公开发布。

## Key technical points (EN)
- Uplink Wi-Fi CSI from distributed software-defined-radio sniffers decoding packets from an unmodified phone; CSI features are normalised magnitudes; positioning function is a six-layer MLP.
- Reference data from users scanning QR codes at known anchor locations (the labels cover only a small fraction of CSI samples) instead of an external positioning system, IMU, camera or BLE ranging.
- Loss = timestamp-based triplet + velocity limit + anchor-vicinity MSE + in-between anchor-area (circle with the two anchors as diameter), trained jointly in one pass; hyperparameters by Optuna.
- Campaign: four APs (4 antennas, 104 subcarriers each), about 60 m by 30 m, 5 GHz, iPhone 15 Pro; run A (temporal hold-out) 2.64 m mean / 1.27 m median / 8.04 m 95th percentile; run B (random sub-sampling) 0.34 m / 0.06 m / 0.94 m.
- Baselines on run A: triplet-only 7.79 m mean; triplet plus anchor-vicinity MSE 2.67 m mean with widely scattered estimates; fewer anchors degrade run A only slightly. Dataset, app code and sniffer software released.

## Key technical points (ZH)
- 分布式软件无线电嗅探器解码未经修改的手机所发数据包得到上行 Wi-Fi CSI；CSI 特征为归一化幅度；定位函数为六层 MLP。
- 参考数据来自用户在已知锚点位置扫描二维码（标签只覆盖一小部分 CSI 样本），而非外部定位系统、IMU、摄像头或 BLE 测距。
- 损失 = 基于时间戳的三元组 + 速度限制 + 锚点邻近 MSE + 锚点间区域（以两锚点为直径的圆），一次训练中联合优化；超参数由 Optuna 搜索。
- 测量：四个 AP（各 4 根天线、104 个子载波），约 60 m × 30 m，5 GHz，iPhone 15 Pro；运行 A（时间留出）平均 2.64 m / 中位数 1.27 m / 第 95 百分位 8.04 m；运行 B（随机子采样）0.34 m / 0.06 m / 0.94 m。
- 运行 A 上的基线：仅三元组平均 7.79 m；三元组加锚点邻近 MSE 平均 2.67 m 但估计散布较广；减少锚点数量对运行 A 仅轻微退化。数据集、应用代码和嗅探器软件已公开。

## Why it matters / what's new (EN)
The paper's own contribution claims are the three added loss terms, the QR-scan method for collecting anchor labels, the evaluation on a real commodity-phone campaign, and the public release of data and code. Its evaluation is single-user, single-environment, and the error is measured only near anchors; the authors stress that the temporally held-out result (2.64 m) is the one that reflects generalisation. The KB's earlier channel-charting entries use 5G NR, passive UWB or cell-free massive MIMO (2026-10-21_arxiv-chronochart-timestamp-supervised-channel-charting-5g-passive-uwb, 2026-11-19_arxiv-channel-chart-driven-antenna-activation-cell-free-massive-mimo); this entry is the Wi-Fi-uplink one and sits beside the KB's other Wi-Fi CSI positioning and sensing entries.

## Why it matters / what's new (ZH)
论文自己声称的贡献是新增的三个损失项、用二维码扫描采集锚点标签的方法、在真实商用手机活动数据上的评估，以及数据和代码的公开发布。其评估为单用户、单环境，误差仅在锚点附近测得；作者强调时间留出的结果（2.64 m）才反映泛化能力。知识库中此前的信道图条目使用 5G NR、被动 UWB 或无蜂窝大规模 MIMO（2026-10-21_arxiv-chronochart-timestamp-supervised-channel-charting-5g-passive-uwb、2026-11-19_arxiv-channel-chart-driven-antenna-activation-cell-free-massive-mimo）；本条是 Wi-Fi 上行的一例，与知识库中其他 Wi-Fi CSI 定位与感知条目相邻。

## Images
![Paper Fig. 1: system overview, anchor visits by QR scan and AP-collected CSI | 论文图 1：系统概览，二维码扫码的锚点访问与 AP 采集的 CSI](https://arxiv.org/html/2612.03925v1/overview_v5.png)
![Paper Fig. 3: channel-charting pipeline at training time | 论文图 3：训练阶段的信道图流水线](https://arxiv.org/html/2612.03925v1/cc_pipeline_diagram.png)
