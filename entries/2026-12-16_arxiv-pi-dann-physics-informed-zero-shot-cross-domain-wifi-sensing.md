---
id: 2026-12-16_arxiv-pi-dann-physics-informed-zero-shot-cross-domain-wifi-sensing
date_published: 2026-12-14
date_found: 2026-12-16
technology: wifi
type: academic-paper
title_en: "PI-DANN: Physics-Informed Domain-Adversarial Networks for Zero-Shot Cross-Domain Wi-Fi Sensing"
title_zh: "PI-DANN：面向零样本跨域 Wi-Fi 感知的物理信息域对抗网络"
url: "https://arxiv.org/abs/2612.22668"
source_quality: full
topics: [Wi-Fi-sensing, CSI, domain-adaptation, activity-recognition, physics-informed]
topic_primary: sensing-csi
topics_secondary: [ai-for-wifi]
novelty_score: 2
---

## Summary (EN)
The paper addresses device-free human activity recognition (HAR) from Wi-Fi channel state information (CSI), where models trained in one room degrade in another because of domain shift. The authors argue that adversarial domain-adaptation networks, in scrubbing room-specific multipath, also remove the weak motion-induced Doppler content, which they call "Semantic Feature Stripping". Their Physics-Informed Domain-Adversarial Neural Network (PI-DANN) is accepted at the 2026 IEEE GLOBECOM Workshops.

PI-DANN uses a 2D CNN spatial extractor followed by a temporal Transformer. The Transformer's global class token is concatenated with a physical feature and passed to a task classifier and, through a gradient-reversal layer, to a domain discriminator. A separate physics-informed regressor is trained to reproduce the autocorrelation function (ACF) of the sanitised, subcarrier-averaged signal power, which the authors treat as an environment-independent prior on Doppler periodicity. The ACF loss is applied to both source and target domains; the CSI is phase-sanitised before the ACF is computed.

Evaluation uses a physics-based CSI simulator written by the authors, not measured Wi-Fi data. Domain 0 (source, 15 ns RMS delay spread, 6 taps) and Domain 1 (target, 50 ns, 14 taps) supply 10,000 training samples; an unseen Domain 2 (30 ns, 10 taps) supplies 3,000 zero-shot test samples, with CFO, SFO, AGC jumps and PLL phase noise injected. PI-DANN reaches 99.6% accuracy on the unseen Domain 2 without target fine-tuning, while a vanilla DANN ablation reaches 36.1%.

## Summary (ZH)
论文针对基于 Wi-Fi 信道状态信息（CSI）的免设备人体活动识别（HAR）：模型在一个房间训练后，换到另一房间会因域偏移而性能下降。作者认为，对抗式域适应网络在抹除房间特有的多径成分时，也会同时抹掉微弱的运动引起的多普勒信息，并将其称为“语义特征剥离”（Semantic Feature Stripping）。所提出的物理信息域对抗神经网络（PI-DANN）已被 2026 IEEE GLOBECOM Workshops 接收。

PI-DANN 先用 2D CNN 提取空间特征，再接时序 Transformer。Transformer 的全局类别 token 与物理特征拼接后，分别送入任务分类器和（经梯度反转层的）域判别器。另有一个物理信息回归器，被训练去重建经过相位清洗、子载波平均的信号功率的自相关函数（ACF），作者将其视为与环境无关的多普勒周期性先验。ACF 损失同时作用于源域和目标域；计算 ACF 之前先对 CSI 做相位清洗。

评估使用作者自行编写的基于物理的 CSI 仿真器，而非实测 Wi-Fi 数据。域 0（源域，均方根时延扩展 15 ns，6 个径）与域 1（目标域，50 ns，14 个径）提供 10,000 个训练样本；未见过的域 2（30 ns，10 个径）提供 3,000 个零样本测试样本，并注入 CFO、SFO、AGC 跳变和 PLL 相位噪声。PI-DANN 在未见域 2 上无需目标域微调即达到 99.6% 准确率，而作为消融的普通 DANN 仅为 36.1%。

## Key technical points (EN)
- Architecture: 2D CNN spatial extractor, temporal Transformer with a prepended class token, task classifier, domain discriminator behind a gradient-reversal layer, and a physics-informed regressor.
- Physical anchor: the normalised autocorrelation function of the mean-centred, subcarrier-averaged signal power, computed after phase sanitisation by linear regression on pilot-subcarrier phases.
- The ACF regression loss is applied across both source and target data; the authors describe this as what counters conditional distribution shift in unseen environments.
- Training: 500 epochs, Adam with cosine annealing; the authors report stable adversarial training over this regime and a domain-classifier accuracy converging to 50%.
- Simulated "Multipath Harmonic Reversal" trap: in Domain 1 deep fading attenuates the fundamental so the second harmonic dominates; the authors designed it to confuse statistical adaptation methods.
- Results (simulated data): 99.6% on unseen Domain 2; vanilla DANN 36.1% there; silhouette score 0.867 for the task clustering; source and target remain distinguishable in the latent space, which the authors call the "A-Distance Paradox".
- At inference only the CNN, Transformer and task classifier are run; the discriminator and regressor are detached, which the authors say adds no latency or memory overhead.

## Key technical points (ZH)
- 结构：2D CNN 空间特征提取器、带前置类别 token 的时序 Transformer、任务分类器、位于梯度反转层之后的域判别器，以及物理信息回归器。
- 物理锚点：对去均值、子载波平均后的信号功率求归一化自相关函数；计算前通过对导频子载波相位做线性回归完成相位清洗。
- ACF 回归损失同时作用于源域与目标域数据；作者称这是应对未见环境中条件分布偏移的关键。
- 训练：500 个 epoch，Adam 加余弦退火；作者报告该区间内对抗训练稳定，域分类器准确率收敛到 50%。
- 仿真的“多径谐波反转”陷阱：在域 1 中深衰落削弱基频，使二次谐波占主导；作者设计它用来迷惑统计式域适应方法。
- 结果（仿真数据）：未见域 2 上 99.6%；同一设置下普通 DANN 为 36.1%；任务聚类轮廓系数为 0.867；潜在空间中源域与目标域仍可区分，作者称之为“A-距离悖论”。
- 推理时仅运行 CNN、Transformer 和任务分类器；判别器与回归器被分离，作者称不增加时延或内存开销。

## Why it matters / what's new (EN)
Within the sensing-csi bin, the paper is one more cross-environment HAR method; the distinguishing choice is to anchor the latent space on a signal-power autocorrelation prior instead of only scrubbing environment features. The reported numbers come from the authors' own simulator with three synthetic domains, so they do not show how the method behaves on measured commodity-NIC CSI; the paper itself lists extension to multi-target integrated sensing and communication as future work. One author is affiliated with Huawei Technologies.

## Why it matters / what's new (ZH)
在 sensing-csi 主题下，这是又一种跨环境 HAR 方法；其特点是用信号功率自相关先验锚定潜在空间，而不只是抹除环境特征。文中数字均来自作者自建仿真器的三个合成域，因此无法说明该方法在实测商用网卡 CSI 上的表现；论文自身把扩展到多目标通感一体环境列为未来工作。作者之一隶属华为技术有限公司。

## Images
![PI-DANN framework and feature disentanglement architecture | PI-DANN 框架与特征解耦结构](https://arxiv.org/html/2612.22668v1/pictures/Fig0_structure2.jpg)
![Predicted versus ground-truth ACF | 预测 ACF 与真值 ACF 对比](https://arxiv.org/html/2612.22668v1/pictures/acf_pidann.jpg)
