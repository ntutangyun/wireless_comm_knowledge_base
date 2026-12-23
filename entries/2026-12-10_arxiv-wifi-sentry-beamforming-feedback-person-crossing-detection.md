---
id: 2026-12-10_arxiv-wifi-sentry-beamforming-feedback-person-crossing-detection
date_published: 2026-12-08
date_found: 2026-12-10
technology: wifi
type: academic-paper
title_en: "Wi-Fi Sentry: Detecting a Person Crossing a Wi-Fi Link from Beamforming Feedback"
title_zh: "Wi-Fi Sentry：基于波束成形反馈检测有人穿越 Wi-Fi 链路"
url: "https://arxiv.org/abs/2612.14048"
source_quality: full
topics: [802.11ax, Wi-Fi-sensing, beamforming-feedback, CSI]
topic_primary: sensing-csi
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.14048v1/trial-signals.png"
cover_kind: figure
---

## Summary (EN)
The paper (Ethan Anderson; arXiv 2612.14048, submitted 8 December 2026, 4 pages) asks how much of the explicit beamforming feedback a Wi-Fi client already reports needs to be read to detect that a person briefly crossed the link between a stationary access point and the client, without any dedicated CSI capture. The setup used an ASUS RT-AX2U access point and an Apple iPhone 17 Pro Max facing each other across a gap, with a laptop driving a sustained iperf3 download over Ethernet to the router so that 802.11ax single-user 4x2 beamforming-feedback reports (grouping Ng=4, 250 subcarrier groups) flowed over the wireless downlink; a separate MacBook Air captured those frames in monitor mode on channel 36 (80 MHz). Each three-second trial was labeled a "crossing" (one participant walking between the two devices) or "still." The method, Wi-Fi Sentry, tracks only the first quantized phase angle (phi11) reported per subcarrier group, computes the shortest angular change between consecutive reports, takes the median across groups per transition, and summarizes a trial with three statistics (median, 90th percentile, maximum) of those per-transition changes.

Across seven sessions (155 crossing and 155 still trials, 8,943 labeled reports), an L2-regularized logistic regression on the three statistics reached 100% accuracy on leave-one-session-out validation and on two held-out test sessions (one same-day, one four days later); a single fixed threshold on the 90th-percentile statistic alone matched that result, while a baseline using only the report count per trial scored 59 of 100. The smallest same-day crossing sat just 0.56 degrees above the simple threshold. Replaying full, continuous recordings (not just cued trial windows) produced exactly one alarm per crossing cue and four additional alarms in unlabeled intervals (in each of the two test recordings, one before the first cue and one between trials), which the author states cannot be scored as true or false without full movement annotation — so a continuous false-alarm rate for the method remains unmeasured. Subsampling the feedback stream to every second or third report left later-session trials still classifiable, but dropping to every fourth report made the extractor abstain on all of them because trials fell below its 10-report minimum.

## Summary (ZH)
本文（Ethan Anderson；arXiv 2612.14048，2026 年 12 月 8 日提交，共 4 页）研究的问题是：在不进行专门 CSI 采集的情况下，仅利用 Wi-Fi 客户端本就会上报的显式波束成形反馈，需要读取其中多少信息，才能检测到有人短暂穿越了静止接入点与客户端之间的链路。实验装置为一台 ASUS RT-AX2U 接入点与一台 Apple iPhone 17 Pro Max 相对放置，中间留有空隙；一台笔记本电脑通过以太网向路由器发起持续的 iperf3 下载，使 802.11ax 单用户 4×2 波束成形反馈报告（分组 Ng=4，250 个子载波组）经由无线下行链路传输；另一台 MacBook Air 在 36 信道（80 MHz）以监听模式捕获这些帧。每个三秒试次被标记为"穿越"（一名参与者在两设备间走动）或"静止"。该方法 Wi-Fi Sentry 仅跟踪每个子载波组上报的第一个量化相位角（phi11），计算相邻报告间的最短角度变化，再对各组取逐次变化的中位数，并用三个统计量（中位数、第 90 百分位数、最大值）概括一个试次。

在七场会话（155 个穿越试次与 155 个静止试次，共 8,943 条带标签报告）中，基于这三个统计量的 L2 正则化逻辑回归在留一会话交叉验证以及两个留出测试会话（一个为同日测试、一个为四天后测试）上均达到 100% 的准确率；仅使用第 90 百分位数统计量的单一固定阈值也取得相同结果，而只使用每试次报告数量的基线仅得 59/100。同日测试中最接近判决边界的一个穿越试次，仅比简单阈值高出 0.56 度。对完整连续录制（而非仅截取标注的试次窗口）进行回放时，每个穿越提示音恰好触发一次告警，但在提示音之间的未标注区间还额外触发了四次告警（两段测试录制中，每段各有一次出现在第一个提示音之前、一次出现在试次之间）；作者指出，由于缺少完整的运动标注，这些额外告警无法被判定为真或假，因此该方法的连续误报率仍未测得。将反馈流下采样为每隔一或两条报告仍可使后续会话的试次保持可分类，但降到每隔三条报告时，由于试次报告数低于提取器设定的 10 条下限，检测器对所有片段都不再输出判断。

## Key technical points (EN)
- Uses only the standard 802.11ax explicit beamforming-feedback report already exchanged during normal traffic (no dedicated CSI capture tool): it reads the beamforming feedback the client already returns in response to the AP's sounding, which requires sustained downlink traffic (in an earlier exploratory capture the usable feedback rate fell from 9.32 to 0.26 reports/s when traffic paused) — specifically the first quantized phase angle (phi11) per subcarrier group.
- Feature: shortest angular change between consecutive reports, median across 250 subcarrier groups per transition, summarized per 3-second trial by three statistics (median, 90th percentile, maximum).
- Logistic regression on the three statistics and a single 90th-percentile threshold both reach 100% accuracy on held-out sessions across two test dates; report-count alone (a weaker baseline) scores 59/100.
- Continuous replay of unlabeled recordings produced 4 alarms outside the cued crossing intervals across the two test recordings (in each recording, one before the first cue and one between trials), which the author cannot classify as false positives without full movement annotation, so the true continuous false-alarm rate is left unmeasured.
- Subsampling test: every 2nd-3rd report still works; every 4th report drops below a 10-report-per-trial minimum and the detector abstains entirely.

## Key technical points (ZH)
- 仅使用 802.11ax 常规流量中本就会交换的显式波束成形反馈报告（无需专门的 CSI 采集工具）：它读取客户端为响应接入点探测传输而本就会返回的波束成形反馈，这要求下行流量持续存在（在一次早期探索性捕获中，流量暂停时可用反馈速率从 9.32 条/秒降至 0.26 条/秒），具体为每个子载波组上报的第一个量化相位角（phi11）。
- 特征：相邻报告间的最短角度变化，按子载波组（250 组）取逐次变化的中位数，并用三个统计量（中位数、第 90 百分位数、最大值）概括每个 3 秒试次。
- 基于三统计量的逻辑回归与仅用第 90 百分位数的单一阈值，在两个测试日期的留出会话上均达到 100% 准确率；仅用报告数量的较弱基线仅得 59/100。
- 对未标注录制的连续回放中，两段测试录制在穿越提示音之外共额外触发 4 次告警（每段录制中，一次在第一个提示音之前、一次在试次之间），作者指出在缺少完整运动标注的情况下无法判定其真假，因此该方法真实的连续误报率尚未测得。
- 下采样测试：每 2–3 条报告取 1 条仍可工作；降到每 4 条取 1 条时，试次报告数低于设定的 10 条下限，检测器对所有片段都弃权不输出判断。

## Why it matters / what's new (EN)
Prior beamforming-feedback-based Wi-Fi sensing work cited by the paper (BFMSense, BFMScan) reconstructs displacement or angle-of-departure estimates from the feedback. This paper instead asks the narrower question of how little of that feedback a binary crossing/no-crossing detector actually needs, and finds that tracking changes in a single reported angle, summarized by simple order statistics, is sufficient on its small single-participant dataset. The author is explicit that the reported 100% accuracy figures come from cued, segmented trials and do not establish a real-world false-alarm rate, since four unexplained alarms appeared during continuous replay outside the labeled intervals.

## Why it matters / what's new (ZH)
论文引用的既有基于波束成形反馈的 Wi-Fi 感知工作（BFMSense、BFMScan）致力于从反馈中重建位移或到达角估计。本文提出的问题则更为聚焦：一个二分类的"是否穿越"检测器究竟需要多少反馈信息才够用，其结论是：仅跟踪单一上报角度的变化，并用简单的序统计量概括，在其小规模单参与者数据集上已经足够。作者明确指出，所报告的 100% 准确率来自经提示切分的试次，并不能确立真实环境下的误报率，因为连续回放时在标注区间之外出现了四次无法归因的额外告警。
