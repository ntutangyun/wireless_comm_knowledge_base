---
id: 2026-12-23_arxiv-sc-deeploc-single-cell-5g-ssb-beam-timing-localization
date_published: 2026-12-22
date_found: 2026-12-23
technology: cellular
type: academic-paper
title_en: "SC-DeepLoc: Single Cell Deep Localization Using Multiple Beam Timing Signature"
title_zh: "SC-DeepLoc：利用多波束时间特征的单小区深度定位"
url: "https://arxiv.org/abs/2612.36157"
source_quality: full
topics: [5G NR, localization, SSB, beam, TDOA, DNN]
topic_primary: 5g-nr
topics_secondary: [cellular-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2612.36157v1/fig/SystemArchitectureOfSC-DeepLoc.png"
cover_kind: figure
---

## Summary (EN)

The authors address two obstacles to cellular positioning: time- and angle-based methods usually need several base stations, and fingerprints go stale as the channel changes. SC-DeepLoc uses the multi-beam structure of one commercial 5G NR base station. Its input, the Multiple Beam Timing Signature (MBTS), is built from pairwise timing differences among the Synchronization Signal Blocks (SSBs) sent by that base station, and a DNN classifier maps it to one of a set of predefined reference locations.

The design studies feature selection guided by SHAP, how much recent data to mix into training, how large the training set should be, which replacement rule to use and how many consecutive inferences to vote over. It settles on a fixed training budget updated first-in first-out, periodic retraining and five-inference voting, giving an estimate in about 100 ms.

The field evaluation uses USRP B210 radios and a software modem against a commercial LGU+ gNB that transmits 7 SSBs at 3.45072 GHz, with four reference locations. Average accuracy is 95.63%, with 97.3%, 95.7%, 94.2% and 95.3% at the four locations, and between 92% and 100% across all location and day combinations over six consecutive days. The task is recognising which of four known locations the device is at, not estimating arbitrary coordinates.

## Summary (ZH)

作者针对蜂窝定位的两个障碍：基于时间和角度的方法通常需要多个基站，而指纹会随信道变化而过时。SC-DeepLoc 利用单个商用 5G NR 基站的多波束结构，其输入“多波束时间特征”（MBTS）由该基站发送的各同步信号块（SSB）之间的两两时间差构成，由 DNN 分类器映射到一组预定义参考位置之一。

文中研究了基于 SHAP 的特征选择、训练集中掺入多少近期数据、训练集应有多大、采用何种替换规则以及对多少次连续推理做投票。最终采用固定训练数据预算、先进先出更新、定期重训练和 5 次推理投票，约 100 ms 给出一次估计。

外场评估使用 USRP B210 与软件调制解调器，接收商用 LGU+ gNB 信号（3.45072 GHz，发送 7 个 SSB），设 4 个参考位置。平均准确率为 95.63%，四个位置分别为 97.3%、95.7%、94.2% 和 95.3%；连续六天的所有“位置—日期”组合在 92% 到 100% 之间。任务是识别设备处于四个已知位置中的哪一个，而不是估计任意坐标。

## Key technical points (EN)

- Single-cell signature from SSB pairwise timing differences; no neighbouring base stations or inter-cell synchronisation needed.
- Keeping 14 of the MBTS features instead of all 21 changes accuracy from 72.92% to 73.43% in the feature study.
- Replacing historical training samples with target-day samples: 70.01% with none, 82.26% with all.
- Mean accuracy by update rule: static 65.12%, uniform history 73.75%, FIFO 76.56%.
- One inference (20 ms) gives about 74.6%; five (about 100 ms) about 92.0%.
- A newly added location starts at about 28% accuracy and reaches about 96% with 20,000 samples from it.

## Key technical points (ZH)

- 单小区特征取自 SSB 两两时间差，无需邻近基站或小区间同步。
- 特征研究中，MBTS 由全部 21 个特征减为 14 个时，准确率从 72.92% 变为 73.43%。
- 用目标日样本替换历史训练样本：不替换为 70.01%，全部替换为 82.26%。
- 各更新规则的平均准确率：静态 65.12%，均匀历史 73.75%，先进先出 76.56%。
- 单次推理（20 ms）约 74.6%；5 次（约 100 ms）约 92.0%。
- 新增位置初始准确率约 28%，加入该位置 20,000 个样本后约 96%。

## Why it matters / what's new (EN)

The work draws a location signature from broadcast SSBs of a single commercial cell and tests online retraining against channel drift in the field. The evaluation covers four reference locations, so the figures do not describe positioning over a wider area.

## Why it matters / what's new (ZH)

该工作从单个商用小区广播的 SSB 中提取位置特征，并在外场测试了应对信道漂移的在线重训练。评估仅覆盖四个参考位置，因此这些数值并不代表更大范围内的定位性能。

## Images
![SC-DeepLoc system architecture | SC-DeepLoc 系统架构](https://arxiv.org/html/2612.36157v1/fig/SystemArchitectureOfSC-DeepLoc.png)
![Prototype and field measurement setup | 原型与外场测量设置](https://arxiv.org/html/2612.36157v1/fig/measurement_setup_nomascot.png)
