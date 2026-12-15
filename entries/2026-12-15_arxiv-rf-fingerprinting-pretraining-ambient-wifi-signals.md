---
id: 2026-12-15_arxiv-rf-fingerprinting-pretraining-ambient-wifi-signals
date_published: 2026-12-11
date_found: 2026-12-15
type: academic-paper
technology: wifi
title_en: "Data-Efficient RF Fingerprinting via Pre-Training on Ambient Over-the-Air Signals"
title_zh: "基于环境空口信号预训练的数据高效射频指纹识别"
url: "https://arxiv.org/abs/2612.18358"
source_quality: full
topics: [RF-fingerprinting, physical-layer-authentication, contrastive-learning, few-shot, MAC-randomization, legacy-preamble]
topic_primary: security-privacy
topics_secondary: [ai-for-wifi]
novelty_score: 3
---

## Summary (EN)
Radio frequency fingerprint identification (RFFI) tells transmitters apart by the device-specific distortions that analog front-end imperfections leave in the waveform. The authors (Southeast University, Nanjing University of Posts and Telecommunications and Queen's University Belfast) argue that deep-learning RFFI is held back by the labeled packets that must be actively collected from every legitimate device. Their framework replaces most of that collection with passive harvesting of ambient Wi-Fi transmissions.

The pipeline has three stages. First, a receiver (a USRP B210 running a GNU Radio Wi-Fi receiver built by extending the open-source gr-wifi project) decodes ambient packets in offices, lecture rooms and public libraries, keeps only the legacy preamble (L-STF and L-LTF), and trains an encoder with unsupervised contrastive learning. Because commercial devices randomize MAC addresses, the paper treats the ambient set as fully unlabeled. A module called CIAug creates two views of each preamble with independent synthetic multipath, residual carrier frequency offset, phase rotation and noise, so that the encoder is pushed toward the hardware impairment rather than the shared channel. Second, each legitimate device sends a few labeled enrollment packets and a prototypical network (ProtoNet) fine-tunes the encoder; the per-device prototypes are stored as fingerprints. Third, an incoming preamble is identified by nearest-fingerprint matching.

The evaluation uses 93,373 unlabeled ambient packets for pre-training, a labeled set from 28 ESP32 boards for a supervised pre-training baseline, and 50,000 packets from 10 commercial Wi-Fi USB dongles (1,000 per device in each of five indoor scenarios) for enrollment and identification. The prototype's dongle and ESP32 transmissions are 802.11g SISO, 20 MHz on channel 11; the ambient set was captured while scanning active channels. Enrolling on the first K packets of the line-of-sight location (LocA), the paper reports 96.74 % accuracy at K = 10 in LocA and 90.16 % on average over four unseen locations, against 97.01 % and 81.13 % for the supervised ESP32 baseline. Without pre-training, ProtoNet stays below 53 % even at K = 100. In the CIAug ablation at K = 10, removing the multipath augmentation drops LocA accuracy to 63.76 %.

## Summary (ZH)
射频指纹识别（RFFI）利用模拟前端的器件缺陷在波形中留下的设备特有失真来区分发射机。作者（东南大学、南京邮电大学、贝尔法斯特女王大学）指出，深度学习 RFFI 受制于必须从每台合法设备主动采集的带标签数据包，其框架则以被动采集环境 Wi-Fi 传输来取代其中的大部分工作。

整体流程分三步。第一步，接收端（USRP B210，运行基于开源 gr-wifi 扩展的 GNU Radio Wi-Fi 接收机）在办公室、教室和公共图书馆中解码环境数据包，仅保留 legacy 前导（L-STF 与 L-LTF），并用无监督对比学习训练编码器；由于商用设备会随机化 MAC 地址，论文将环境数据集视为完全无标签。名为 CIAug 的模块为每个前导生成两个视图，二者分别叠加独立的合成多径、残余载波频偏、相位旋转和噪声，使编码器更多地学习硬件失真而非共享的信道特征。第二步，每台合法设备只发送少量带标签的注册数据包，由原型网络（ProtoNet）微调编码器，并将各设备的原型存为指纹。第三步，对到达的前导按最近指纹匹配进行识别。

评估使用 93,373 个无标签环境数据包做预训练，使用 28 块 ESP32 的带标签数据集作为有监督预训练基线，并使用 10 个商用 Wi-Fi USB 网卡的 50,000 个数据包（五个室内场景中每设备每场景 1,000 个）做注册与识别。原型中的网卡与 ESP32 发射均为 802.11g SISO、20 MHz、11 信道；环境数据集在扫描活跃信道时采集。以视距位置（LocA）的前 K 个数据包注册时，论文报告 K = 10 时 LocA 准确率为 96.74 %，四个未见位置的平均准确率为 90.16 %；有监督 ESP32 基线分别为 97.01 % 和 81.13 %。不做预训练时，ProtoNet 即使在 K = 100 时仍低于 53 %。在 K = 10 的 CIAug 消融中，去掉多径增强会使 LocA 准确率降至 63.76 %。

## Key technical points (EN)
- Pre-training data: 93,373 unlabeled ambient Wi-Fi packets; only the legacy preamble (160-sample L-STF plus 160-sample L-LTF) is kept, and packets that fail decoding are discarded.
- Contrastive objective: NT-Xent over two CIAug views per preamble; CIAug emulates multipath, residual CFO, phase rotation and Gaussian noise in the time domain.
- Enrollment: two stages, ProtoNet fine-tuning with on-the-fly CIAug, then registration of per-device mean embeddings (256-dimensional features) computed from clean enrollment packets; the best setting freezes the first block and fine-tunes the rest at learning rate 10^-3 for 100 episodes.
- Identification: one encoder pass plus a distance to each stored fingerprint; the paper reports sub-millisecond per-packet identification.
- Result at K = 10: 96.74 % in the enrollment location and 90.16 % across four unseen locations (including a mobile-receiver case); unsupervised ambient pre-training passes the supervised ESP32 baseline across unseen locations once K >= 5 (85.96 % vs. 79.94 % at K = 5).
- Data-source finding: on the ESP32 set alone, unsupervised pre-training reaches 57.15 % in LocA, so the gain is attributed by the authors to the diversity of ambient signals; unseen-location accuracy is 90.08 % with 67 % of the ambient set and 90.16 % with 100 %.
- The authors note that 802.11n/ac/ax/be and the upcoming 802.11bn keep the legacy preamble, so the same input applies; the experiments themselves use 802.11g only.

## Key technical points (ZH)
- 预训练数据：93,373 个无标签环境 Wi-Fi 数据包；仅保留 legacy 前导（160 样点 L-STF 加 160 样点 L-LTF），解码失败的数据包被丢弃。
- 对比目标：对每个前导的两个 CIAug 视图使用 NT-Xent；CIAug 在时域模拟多径、残余 CFO、相位旋转和高斯噪声。
- 注册：分两阶段，先用 ProtoNet 配合即时 CIAug 微调，再用干净注册数据包计算各设备的平均嵌入（256 维特征）并登记；最佳设置为冻结第一个模块，其余部分以 10^-3 学习率微调 100 个 episode。
- 识别：一次编码器前向加对各已存指纹的距离计算；论文报告单包识别在亚毫秒级。
- K = 10 时的结果：注册位置 96.74 %，四个未见位置（含接收机移动场景）平均 90.16 %；K >= 5 时，无监督环境预训练在未见位置上超过有监督 ESP32 基线（K = 5 时 85.96 % 对 79.94 %）。
- 数据来源发现：仅在 ESP32 数据集上，无监督预训练在 LocA 只有 57.15 %，作者将增益归因于环境信号的多样性；环境数据集用到 67 % 时未见位置准确率为 90.08 %，用到 100 % 时为 90.16 %。
- 作者指出 802.11n/ac/ax/be 以及即将到来的 802.11bn 都保留 legacy 前导，因此同样的输入可沿用；实验本身仅使用 802.11g。

## Why it matters / what's new (EN)
The paper addresses a practical cost of physical-layer device authentication: the labeled training set. Its claim is that unlabeled ambient Wi-Fi, which cannot be labeled by MAC address because of address randomization, can still supply the pre-training stage, leaving only a handful of enrollment packets per device. The numbers come from one lab prototype with 10 USB dongles on 2.4 GHz and a single SDR receiver, so they say little yet about larger device populations or newer PHY generations. Within the KB, two earlier RF-fingerprint entries (2026-11-17_arxiv-rf-fingerprint-cross-corpus-wisig-smorffi-lora-identity, a cross-corpus evaluation, and 2026-11-19_arxiv-gsdf-capc-null-subcarrier-rffi-80211ag-cross-domain, cross-domain fingerprinting with unlabeled-capture prototype calibration) address other aspects of the topic; this one is distinguished by its use of ambient traffic for pre-training.

## Why it matters / what's new (ZH)
本文针对物理层设备认证的一个现实成本，即带标签训练集。其主张是：因地址随机化而无法按 MAC 地址打标签的无标签环境 Wi-Fi 信号，仍可承担预训练阶段，使每台设备仅需少量注册数据包。结果来自一个实验室原型（10 个 2.4 GHz USB 网卡和一台 SDR 接收机），因此对更大规模设备群或更新的 PHY 代际尚无定论。在本知识库内，两个较早的射频指纹条目（2026-11-17_arxiv-rf-fingerprint-cross-corpus-wisig-smorffi-lora-identity，跨语料评估；2026-11-19_arxiv-gsdf-capc-null-subcarrier-rffi-80211ag-cross-domain，带无标签采集原型校准的跨域指纹识别）涉及该主题的其他方面；本条目的特点是将环境流量用于预训练。

## Images
![System overview of the RFFI framework: ambient pre-training, few-shot enrollment, distance-based identification | RFFI 框架概览：环境预训练、少样本注册、基于距离的识别](https://arxiv.org/html/2612.18358v1/system_overview.png)
![ProtoNet-based few-shot enrollment and identification | 基于 ProtoNet 的少样本注册与识别](https://arxiv.org/html/2612.18358v1/few_shot_enrollment.png)
