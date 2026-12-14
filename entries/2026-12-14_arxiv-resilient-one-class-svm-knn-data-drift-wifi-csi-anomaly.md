---
id: 2026-12-14_arxiv-resilient-one-class-svm-knn-data-drift-wifi-csi-anomaly
date_published: 2026-12-10
date_found: 2026-12-14
technology: wifi
type: academic-paper
title_en: "Resilient One-Class SVM and kNN Under Data Drift"
title_zh: "数据漂移下具有鲁棒性的单类 SVM 与 kNN"
url: "https://arxiv.org/abs/2612.16847"
source_quality: full
topics: [WiFi-sensing, CSI, anomaly-detection, one-class-classification]
topic_primary: sensing-csi
topics_secondary: [security-privacy]
novelty_score: 2
---

## Summary (EN)
Roth and Sezgin (Ruhr University Bochum, eess.SP, submitted 10 Dec 2026) propose dynamically adaptive one-class SVM and kNN anomaly detectors that tolerate slow drift in the legitimate data and rely on few model assumptions. A "pointed" one-class SVM places the hyperplane from the centre of the previous measurements in the direction of the new measurement, with its exact position set by the distribution of previous measurements. A "spherical" one-class SVM computes a sphere around the previous measurements, with an autoregressive-filter variant that avoids using the full measurement set. One-class kNN variants score a new measurement from a function of its k smallest distances to the previous measurements.

The algorithms are evaluated on real-time Wi-Fi channel state information (CSI). Two TP-Link N750 routers running the Atheros CSI tool sit in an office room: one injects packets, the other measures the channel (three transmit by three receive antennas, 56 subcarriers in the 5 GHz band, 504 entries per measurement) and forwards it to a PC running Matlab. A reconfigurable intelligent surface injects controlled anomalies, comparable to those caused by human movement in a motion-tracking system; anomalies are present 7% of the time. Features are computed from 0.2 s windows (element-wise standard deviation or time-average of amplitude vectors, with or without normalisation) or from a single CSI amplitude vector; evaluation uses L = 200 feature vectors and an assumed maximum of A = 30 anomalies.

Reported findings: when the legitimate feature space is close to convex (for example averaged CSI amplitudes), the pointed and spherical one-class SVMs reach the highest F1-score and balanced accuracy; for non-convex features such as individual CSI amplitude vectors, one-class kNN is best. One-class kNN reaches relatively high balanced accuracy even from a single normalised CSI vector, which the authors say indicates potential when only one or a few measurements can be evaluated. The pointed one-class SVM and one-class kNN are the most resilient to imperfect parameter choices, although optimal parameters differ between convex and non-convex features.

## Summary (ZH)
Roth 与 Sezgin（波鸿鲁尔大学，eess.SP，2026 年 12 月 10 日提交）提出了可动态自适应的单类 SVM 与 kNN 异常检测方法，能够容忍合法数据的缓慢漂移，且仅依赖很少的模型假设。"指向式"单类 SVM 将超平面从已有测量的中心出发、朝新测量的方向放置，其具体位置由已有测量的分布决定；"球形"单类 SVM 在已有测量周围计算一个球面，并给出一种使用自回归滤波器、避免使用全部测量集的变体；单类 kNN 变体则依据新测量到已有测量的 k 个最小距离的某个函数来打分。

论文基于实时 Wi-Fi 信道状态信息（CSI）评估这些算法。办公室内两台运行 Atheros CSI tool 的 TP-Link N750 路由器：一台持续发包，另一台测量信道（3 发 3 收天线、5 GHz 频段 56 个子载波，每次测量 504 个元素）并转发给运行 Matlab 的 PC。一块可重构智能表面（RIS）注入受控异常，类似运动跟踪系统中人体移动造成的异常；异常占 7% 的时间。特征取自 0.2 s 窗口（幅度向量的逐元素标准差或时间平均，含或不含归一化）或单个 CSI 幅度向量；评估使用 L = 200 个特征向量，假设异常最多 A = 30 个。

论文报告：当合法特征空间接近凸（如平均后的 CSI 幅度）时，指向式与球形单类 SVM 的 F1 分数和平衡准确率最高；对于单个 CSI 幅度向量等非凸特征，单类 kNN 最优。单类 kNN 仅用单个归一化 CSI 向量也能获得较高的平衡准确率，作者认为这表明在只能评估一次或少量测量时具有潜力。指向式单类 SVM 与单类 kNN 对不理想的参数选择最具鲁棒性，但凸与非凸特征的最优参数并不相同。

## Key technical points (EN)
- Three families: pointed one-class SVM, spherical one-class SVM (including an autoregressive variant), one-class kNN.
- Reference data are recent measurements rather than an early training phase, so slow drift is absorbed; this requires excluding possible anomalies from the reference set.
- Testbed: two TP-Link N750 routers with the Atheros CSI tool, 3x3 antennas, 56 subcarriers at 5 GHz; RIS-generated anomalies (7% of the time).
- Six features: std/time-average of amplitude vectors (raw and normalised) over 0.2 s, and single amplitude vectors (raw and normalised).
- Results: SVM variants best on near-convex features; kNN best on non-convex single-vector features; paper also discusses runtime and storage requirements.

## Key technical points (ZH)
- 三类方法：指向式单类 SVM、球形单类 SVM（含自回归变体）、单类 kNN。
- 参考数据为近期测量而非早期训练阶段数据，因此可吸收缓慢漂移；这要求将可能的异常排除在参考集之外。
- 测试平台：两台装有 Atheros CSI tool 的 TP-Link N750 路由器，3x3 天线，5 GHz 56 个子载波；由 RIS 产生异常（占 7% 时间）。
- 六种特征：0.2 s 内幅度向量的标准差/时间平均（原始与归一化），以及单个幅度向量（原始与归一化）。
- 结果：近凸特征上 SVM 变体最佳；非凸的单向量特征上 kNN 最佳；论文还讨论了运行时间与存储需求。

## Why it matters / what's new (EN)
The paper is a signal-processing study of one-class classifiers in which Wi-Fi CSI serves as the measured data; it names motion detection, security and fault detection as application contexts but does not evaluate them. It sits next to the KB's CSI-sensing entries (for example 2026-11-27_arxiv-device-referred-channel-sounding-commodity-wifi-csi-body-worn) as a lightweight, real-time detector that works from as little as one CSI vector. The evidence is a single office-room testbed with synthetic RIS anomalies.

## Why it matters / what's new (ZH)
这是一篇以 Wi-Fi CSI 作为测量数据的单类分类器信号处理研究；论文列举了运动检测、安全和故障检测等应用场景，但未对其进行评估。它与知识库中的 CSI 感知条目（例如 2026-11-27_arxiv-device-referred-channel-sounding-commodity-wifi-csi-body-worn）相邻，提供了一种最少只需一个 CSI 向量即可工作的轻量实时检测器。证据来自单一办公室测试平台和人工 RIS 异常。

## Images

None.
