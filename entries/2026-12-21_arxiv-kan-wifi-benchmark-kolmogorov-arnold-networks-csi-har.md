---
id: 2026-12-21_arxiv-kan-wifi-benchmark-kolmogorov-arnold-networks-csi-har
date_published: 2026-10-26
date_found: 2026-12-21
technology: wifi
type: academic-paper
title_en: "KAN-WiFi: Benchmarking Kolmogorov-Arnold Networks for Wi-Fi CSI-Based Human Activity Recognition"
title_zh: "KAN-WiFi：基于 Wi-Fi CSI 的人体活动识别中 Kolmogorov-Arnold 网络的基准评测"
url: "https://arxiv.org/abs/2612.27242"
source_quality: full
topics: [Wi-Fi-sensing, CSI, activity-recognition, KAN, benchmark]
topic_primary: sensing-csi
topics_secondary: [ai-for-wifi]
novelty_score: 2
---

## Summary (EN)
KAN-WiFi is a benchmark of ten Kolmogorov-Arnold Network (KAN) variants for Wi-Fi CSI-based human activity recognition (HAR). KANs replace the fixed activations of multilayer perceptrons (MLPs) with learnable univariate functions on edges. The variants (EfficientKAN, FastKAN, FasterKAN, BSRBF-KAN, ChebyKAN, JacobiKAN, FourierKAN, WavKAN, ReLU-KAN, RationalKAN) differ in basis function and are trained under one pipeline: CSI amplitude, time pooling, flattening, and a two-layer KAN.

Three Intel 5300 CSI datasets are used (MultiEnv with three environments, StanWiFi, and the authors' MINE lab dataset, each with six activity classes), against a small MLP, a parameter-matched MLP, a 1D CNN and a BiLSTM. On MultiEnv every KAN beats the small MLP (mean accuracy 90.28-93.61% versus 89.44%), with WavKAN best at 93.61%. On MINE lab the small MLP (84.31%) beats six of the ten KANs, and the parameter-matched MLP (90.69%) beats all of them. StanWiFi accuracy saturates near 100% under its random window-level split, so the authors leave it out of rankings.

The 1D CNN is the most accurate model on every dataset (96.67% mean on MultiEnv). The authors state the differences among leading KANs are within the uncertainty of a single split, and a controlled ablation shows normalisation and residual design, not only the basis, determine the ranking. A recording-level split removes the StanWiFi saturation and lowers KAN accuracy by a few points. In cross-environment tests on MultiEnv all KANs stay below the majority-class rate, even with unlabeled target-environment normalisation. Code and protocols are at github.com/thai-duy-quy/KAN-WiFI.

## Summary (ZH)
KAN-WiFi 是针对 Wi-Fi CSI 人体活动识别（HAR）的十种 Kolmogorov-Arnold 网络（KAN）变体基准评测。KAN 将多层感知机（MLP）的固定激活函数替换为边上的可学习一元函数。十种变体（EfficientKAN、FastKAN、FasterKAN、BSRBF-KAN、ChebyKAN、JacobiKAN、FourierKAN、WavKAN、ReLU-KAN、RationalKAN）的区别在于基函数，并在同一流程下训练：CSI 幅度、时间池化、展平，以及两层 KAN。

实验使用三个 Intel 5300 CSI 数据集（含三种环境的 MultiEnv、StanWiFi 以及作者自有的 MINE lab 数据集，各含六类活动），对比小型 MLP、参数量匹配的 MLP、1D CNN 和 BiLSTM。在 MultiEnv 上所有 KAN 均优于小型 MLP（平均准确率 90.28-93.61%，小型 MLP 为 89.44%），WavKAN 最佳为 93.61%。在 MINE lab 上小型 MLP（84.31%）胜过十个 KAN 中的六个，参数量匹配的 MLP（90.69%）胜过全部 KAN。StanWiFi 在随机窗口级划分下准确率接近 100% 而饱和，作者因此将其排除在排名之外。

1D CNN 在所有数据集上都是最准确的模型（MultiEnv 平均 96.67%）。作者指出领先 KAN 之间的差异处于单次划分的不确定性范围内，受控消融表明排名不仅取决于基函数，也取决于归一化与残差设计。记录级划分消除了 StanWiFi 的饱和，并使 KAN 准确率下降数个百分点。在 MultiEnv 的跨环境测试中，所有 KAN 均低于多数类比率，即使使用无标签目标环境归一化也是如此。代码与协议见 github.com/thai-duy-quy/KAN-WiFI。

## Key technical points (EN)
- Pipeline: CSI amplitude, average pooling over time (factor 10 / 20 / 20 for MultiEnv / MINE lab / StanWiFi), flatten and z-score, two KAN layers [n_in, 64, 6]; trained with AdamW, 30 epochs, batch size 64.
- Within-dataset results (single split, single seed): MINE lab accuracy ranges from 69.1% (ChebyKAN, FourierKAN) to 86.8% (WavKAN); the MultiEnv mean ranges 90.3-93.6%.
- Size and cost: WavKAN has the fewest parameters among KANs (1.96 M on MultiEnv) but is the slowest to train (35-52 s for 30 epochs); the small MLP has 0.49 M and the 1D CNN 0.13 M parameters on MultiEnv.
- Window overlap: MINE lab windows of the same recording share 85% of packets (stride 150 of 1,000); a recording-level split yields 212 MINE lab and 477 StanWiFi recordings.
- The authors do not evaluate interpretability; claims concern accuracy, robustness and cost under the tested pipeline only.

## Key technical points (ZH)
- 流程：CSI 幅度、时间平均池化（MultiEnv / MINE lab / StanWiFi 的池化因子分别为 10 / 20 / 20）、展平与 z-score 标准化、两层 KAN [n_in, 64, 6]；使用 AdamW，训练 30 个 epoch，批大小 64。
- 数据集内结果（单次划分、单个种子）：MINE lab 准确率从 69.1%（ChebyKAN、FourierKAN）到 86.8%（WavKAN）；MultiEnv 平均值为 90.3-93.6%。
- 规模与代价：WavKAN 在 KAN 中参数最少（MultiEnv 上 1.96 M），但训练最慢（30 个 epoch 需 35-52 秒）；MultiEnv 上小型 MLP 为 0.49 M 参数，1D CNN 为 0.13 M。
- 窗口重叠：MINE lab 同一记录的窗口共享 85% 的数据包（窗口 1,000、步长 150）；记录级划分得到 MINE lab 212 条、StanWiFi 477 条记录。
- 作者未评估可解释性；结论仅涉及所测试流程下的准确率、鲁棒性与代价。

## Why it matters / what's new (EN)
The paper reports that, on the three tested CSI datasets, KANs show no consistent advantage over an MLP of the same size, and it documents that random window-level splits with overlapping windows saturated StanWiFi accuracy, while the measured overlap on MINE lab did not translate into a measurable accuracy gain. It evaluates amplitude-only inputs on Intel 5300 data, and all splits are stated not to be subject-independent. It adds a benchmark-style entry to the CSI-HAR material in the KB; see also 2026-12-16_arxiv-pi-dann-physics-informed-zero-shot-cross-domain-wifi-sensing for another cross-domain CSI result.

## Why it matters / what's new (ZH)
论文报告称，在所测的三个 CSI 数据集上，KAN 相对同等规模 MLP 没有一致优势，并记录了重叠窗口的随机窗口级划分使 StanWiFi 准确率饱和，而 MINE lab 上测得的窗口重叠并未带来可测的准确率增益。评测仅使用 Intel 5300 数据的幅度输入，且作者说明所有划分均非按受试者独立划分。本条目为 KB 中 CSI-HAR 内容增添了一条基准类条目；跨域 CSI 的另一结果可参见 2026-12-16_arxiv-pi-dann-physics-informed-zero-shot-cross-domain-wifi-sensing。

## Images
![KAN-WiFi validation accuracy across datasets | KAN-WiFi 各数据集验证准确率](https://arxiv.org/html/2612.27242v1/figures/all/1_scores.png)
