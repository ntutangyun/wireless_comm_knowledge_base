---
id: 2026-12-11_nearlink-sle-backlog-aware-edf-scheduling-qba-edf-iot-journal
date_published: 2026-10-02
date_found: 2026-12-11
type: academic-paper
technology: nearlink
title_en: "IEEE IoT Journal: QBA-EDF, a lightweight backlog-aware scheduler for multi-connection SparkLink Low Energy networks, P99 latency down 57.4% on a real SLE platform"
title_zh: "IEEE IoT Journal：QBA-EDF——面向多连接星闪 SLE 网络的轻量级队列积压感知调度，真实 SLE 平台上 P99 时延降低 57.4%"
url: "https://doi.org/10.1109/JIOT.2026.3739779"
source_quality: "abstract_only (IEEE Xplore full text gated; abstract and venue/date metadata read via the OpenAlex record)"
topics: [NearLink, SparkLink, SLE, scheduling, EDF, tail-latency, Q-learning]
topic_primary: nearlink-sle
topics_secondary: []
novelty_score: 4
---

## Summary (EN)

"A Lightweight Backlog-Aware Scheduling for Tail-Latency Optimization in SparkLink Networks" (Yapeng Ruan, Weiqiang Xu) appears in IEEE Internet of Things Journal, vol. 13, no. 23, pp. 60435-60449 (first published 2026-10-02 per OpenAlex; DOI 10.1109/JIOT.2026.3739779). The paper addresses SparkLink Low Energy (SLE), which uses ultra-short frames and centralized scheduling for low-latency multi-device communication. The authors argue that concurrent, bursty packet arrivals cause rapidly varying terminal-side backlogs, and that conventional Earliest Deadline First (EDF) scheduling ranks packets mainly by predefined service deadlines, so it cannot separate backlog pressure inside one service class. They propose QBA-EDF, which converts normalized terminal-side queue depth into a bounded advancement of the packet deadline while keeping EDF's interpretable ordering. Class-dependent compression bounds preserve service differentiation, and a tabular Q-learning controller adapts only one scalar backlog-sensitivity coefficient (lambda) rather than choosing per-packet actions. Implemented on a real SLE platform with one central node and four terminals, QBA-EDF is reported to cut average round-trip time, P95, P99 and maximum latency by 9.9%, 23.9%, 57.4% and 50.4% against conventional EDF.

## Summary (ZH)

《A Lightweight Backlog-Aware Scheduling for Tail-Latency Optimization in SparkLink Networks》（Yapeng Ruan、Weiqiang Xu）发表于 IEEE Internet of Things Journal 第13卷第23期，第60435-60449页（OpenAlex 记录的首次发表日期为 2026-10-02；DOI 10.1109/JIOT.2026.3739779）。论文针对星闪低功耗接入（SLE）：SLE 采用超短帧和集中式调度支持低时延多设备通信。作者指出，并发突发的数据包到达会使终端侧队列积压快速变化，而传统最早截止期优先（EDF）调度主要依据预设业务截止期给包排序，无法区分同一业务类别内的积压压力。为此提出 QBA-EDF：把归一化的终端队列深度转换为有界的包截止期提前量，同时保留 EDF 可解释的排序结构；按业务类别设定的压缩上限保持业务区分度；表格式 Q-learning 控制器只自适应调整一个标量积压敏感系数（lambda），而不是逐包选择传输动作。在由一个中心节点和四个终端组成的真实 SLE 平台上实现后，论文报告相对传统 EDF，平均往返时延、P95、P99 和最大时延分别降低 9.9%、23.9%、57.4% 和 50.4%。

## Key technical points (EN)

- **Setting**: multi-connection SLE network with a centralized scheduler; soft real-time traffic in several service classes.
- **Problem**: plain EDF treats packets of the same class alike even when terminal queues differ widely in depth.
- **Mechanism**: normalized queue depth maps to a bounded deadline advancement; per-class bounds keep the service hierarchy intact.
- **Learning part**: tabular Q-learning tunes a single scalar (lambda) only, which the authors position as suitable for embedded access devices with limited online compute.
- **Testbed**: one central node plus four terminals on a real SLE platform.
- **Reported results** (authors' own, versus EDF): average RTT -9.9%, P95 -23.9%, P99 -57.4%, maximum -50.4%.
- **Limits of this record**: abstract only; traffic mix, absolute latency values and the Q-learning state design are not covered.

## Key technical points (ZH)

- **场景**：采用集中式调度器的多连接 SLE 网络，多个业务类别的软实时流量。
- **问题**：传统 EDF 对同一类别的包一视同仁，即使各终端队列深度差异很大。
- **机制**：归一化队列深度映射为有界的截止期提前量；各类别的上限保持业务层级不被破坏。
- **学习部分**：表格式 Q-learning 仅调节一个标量（lambda），作者将其定位为适合在线算力有限的嵌入式接入设备。
- **测试平台**：真实 SLE 平台，一个中心节点加四个终端。
- **报告结果**（作者自述，相对 EDF）：平均往返时延 -9.9%，P95 -23.9%，P99 -57.4%，最大时延 -50.4%。
- **本记录局限**：仅有摘要；业务组成、绝对时延数值和 Q-learning 状态设计未涵盖。

## Why it matters / what's new (EN)

Most NearLink performance material in the KB comes from the alliance or vendors, and scheduling is mostly described as a protocol property. This is a peer-reviewed implementation study of the scheduling policy running on SLE hardware, aimed at tail latency rather than averages. The gains are the authors' measurements on a small five-node setup and have not been independently reproduced.

## Why it matters / what's new (ZH)

知识库中的星闪性能资料多来自联盟或厂商，且调度通常被描述为协议自身属性。本文是一项经同行评审的、在 SLE 硬件上运行调度策略的实现研究，关注尾部时延而非平均值。所列收益为作者在五节点小规模平台上的测量结果，尚无独立复现。

## Images

_No images._
