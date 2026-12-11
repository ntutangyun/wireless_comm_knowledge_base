---
id: 2026-12-11_arxiv-beammamba-multiscale-state-space-wifi-bfi-activity-classification
date_published: 2026-12-09
date_found: 2026-12-11
technology: wifi
type: academic-paper
title_en: "BeamMamba: Multi-Scale State Space Modeling for Efficient Wi-Fi Beamforming Feedback Classification"
title_zh: "BeamMamba：面向高效 Wi-Fi 波束成形反馈分类的多尺度状态空间建模"
url: "https://arxiv.org/abs/2612.14895"
source_quality: full
topics: [Wi-Fi-sensing, beamforming-feedback, BFI, state-space-model]
topic_primary: sensing-csi
topics_secondary: [ai-for-wifi]
novelty_score: 3
---

## Summary (EN)
BeamMamba (arXiv 2612.14895, submitted 9 December 2026, Florida State University) is a compact classifier for Wi-Fi activity recognition from beamforming feedback information (BFI): the compressed channel reports that stations already send to the access point for explicit beamforming. The paper argues that convolutional BFI classifiers need large parameter budgets and process the signal at a single temporal resolution, and proposes a small multi-scale state space model instead.

The input is one station-to-AP link. Each feedback angle is encoded with sine and cosine (four angles become six channels), and a 4-second window at 20 Hz gives 80 time points by 234 ordered feedback subcarriers. A narrow two-layer convolutional front end encodes neighbouring time-subcarrier patterns, pools them into 8 ordered bands, and projects them to 16-dimensional tokens. Three independent selective state space (Mamba-style) branches then process 80, 40 and 20 temporal positions covering the same window; coarse representations are interpolated and merged into finer ones through learned gates, and adaptive temporal pooling feeds a linear classifier. The whole network has 10,319 parameters.

Evaluation uses Living-room and Kitchen BFI recordings described as BeamSense data / collected following the BeamSense approach (the paper's wording varies; 11 activity classes, 1,355 / 250 / 265 train / validation / test windows with chronological splits). Over three seeds BeamMamba reached 97.99% accuracy and 98.27% Macro-F1, versus 97.74% / 98.16% for a BeamSense-style CNN with 1,940,875 parameters (BeamMamba uses 0.53% of them) and an 85.39% parameter reduction against a CNN-BiLSTM baseline. A 300-tree random forest on temporal summary features already reaches 97.36% accuracy.

## Summary (ZH)
BeamMamba（arXiv 2612.14895，2026 年 12 月 9 日提交，佛罗里达州立大学）是一个基于波束成形反馈信息（BFI）的 Wi-Fi 活动识别紧凑分类器。BFI 即站点为显式波束成形已向接入点上报的压缩信道信息。论文指出，卷积式 BFI 分类器参数量大，且只在单一时间分辨率上处理信号，因此提出一种小型多尺度状态空间模型。

输入为单条站点到 AP 的链路。每个反馈角度用正弦和余弦编码（4 个角度变为 6 个通道），20 Hz 下 4 秒窗口对应 80 个时间点 × 234 个有序反馈子载波。一个窄的两层卷积前端先编码相邻的时间-子载波模式，并将其池化为 8 个有序子带、投影为 16 维 token。随后三条相互独立的选择性状态空间（Mamba 风格）分支分别处理覆盖同一窗口的 80、40、20 个时间位置；粗尺度表示经插值后通过可学习门控并入细尺度表示，再经自适应时间池化送入线性分类器。整个网络仅有 10,319 个参数。

评估使用客厅与厨房场景的 BFI 录音（论文对其表述不一，既称 BeamSense 数据，也称按 BeamSense 方式采集；11 个活动类别，按时间顺序划分为 1,355 / 250 / 265 个训练 / 验证 / 测试窗口）。三个随机种子下，BeamMamba 达到 97.99% 准确率和 98.27% Macro-F1；采用 BeamSense 式 CNN（1,940,875 个参数）为 97.74% / 98.16%，BeamMamba 仅用其 0.53% 的参数，相对 CNN-BiLSTM 基线参数减少 85.39%。仅用时间汇总特征的 300 棵树随机森林已达到 97.36% 准确率。

## Key technical points (EN)
- Input representation: sine/cosine-encoded feedback angles (six channels), 80 time points at 20 Hz over 4 seconds, 234 ordered feedback subcarriers from a single station-to-AP link.
- Front end: two small convolutions over time and ordered subcarriers, adaptive pooling into 8 bands, 16-dimensional tokens.
- Three selective state space branches (token dimension 16, state size 8) at 80 / 40 / 20 temporal positions, coarse-to-fine gated fusion, adaptive temporal pooling.
- Ablations (Macro-F1 drops): single scale -0.64 points, fixed gates at 0.5 -0.92, frequency-only front-end kernels -2.85.
- Subcarrier budget: 58 / 117 / 234 subcarriers give Macro-F1 98.85 / 98.59 / 98.27% with the same 10,319 parameters; 58 subcarriers cut input storage by 75.21%.
- Cost: weights about 40.31 KiB in FP32; median GPU inference latency about 3.05 ms for BeamMamba versus 0.889 ms (BeamSense-CNN) and 0.638 ms (CNN-BiLSTM); mean training time 55.9 s versus 368.3 s for the CNN.
- Evaluation is within-recording temporal splits where participants and rooms are shared across partitions; the authors list cross-domain adaptation and on-device optimisation as future work.

## Key technical points (ZH)
- 输入表示：正弦/余弦编码的反馈角度（6 个通道），20 Hz 下 4 秒共 80 个时间点，单条站点到 AP 链路的 234 个有序反馈子载波。
- 前端：在时间与有序子载波上做两层小卷积，自适应池化为 8 个子带，得到 16 维 token。
- 三条选择性状态空间分支（token 维度 16、状态维度 8），分别处理 80 / 40 / 20 个时间位置，由粗到细门控融合，再做自适应时间池化。
- 消融（Macro-F1 下降）：单尺度 -0.64 个百分点，固定门控 0.5 为 -0.92，仅频率方向卷积核的前端为 -2.85。
- 子载波预算：58 / 117 / 234 个子载波对应 Macro-F1 为 98.85 / 98.59 / 98.27%，参数量均为 10,319；保留 58 个子载波可使输入存储减少 75.21%。
- 开销：FP32 权重约 40.31 KiB；GPU 推理中位延迟约 3.05 ms，对比 BeamSense-CNN 的 0.889 ms 与 CNN-BiLSTM 的 0.638 ms；平均训练时间 55.9 秒，CNN 为 368.3 秒。
- 评估采用同一录音内的时间划分，参与者与房间在各划分间共享；作者将跨域适配和端侧优化列为后续工作。

## Why it matters / what's new (EN)
The work targets the model-size side of BFI-based Wi-Fi sensing: it keeps the accuracy of a convolutional baseline on this dataset while using roughly 0.5% of the parameters, and shows that subsampling the feedback subcarriers has little effect on accuracy. It sits next to the existing KB entry on person-crossing detection from beamforming feedback (2026-12-10_arxiv-wifi-sentry-beamforming-feedback-person-crossing-detection), which uses simple statistics rather than a learned model. The reported gains over the CNN are small (0.25 points accuracy) and come from a small, shared-environment test split, and inference is slower than the baselines on the authors' GPU.

## Why it matters / what's new (ZH)
这项工作针对基于 BFI 的 Wi-Fi 感知的模型体积问题：在该数据集上保持了卷积基线的准确率，而参数量约为其 0.5%，并表明对反馈子载波做下采样对准确率影响很小。它与知识库中基于波束成形反馈检测人员穿越的条目（2026-12-10_arxiv-wifi-sentry-beamforming-feedback-person-crossing-detection）相邻，后者使用简单统计量而非学习模型。相对 CNN 的提升很小（准确率 0.25 个百分点），且来自规模较小、环境共享的测试划分；在作者的 GPU 上推理也比基线更慢。

## Images
![BeamMamba architecture overview | BeamMamba 架构总览](https://arxiv.org/html/2612.14895v1/BeamMamba_main_Figure.png)
![Class-wise classification results | 各类别分类结果](https://arxiv.org/html/2612.14895v1/fig2_classification.png)
