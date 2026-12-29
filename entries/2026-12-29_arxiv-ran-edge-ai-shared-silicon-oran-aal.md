---
id: 2026-12-29_arxiv-ran-edge-ai-shared-silicon-oran-aal
date_published: 2026-12-24
date_found: 2026-12-29
type: academic-paper
technology: cellular
title_en: "RAN/Edge-AI Shared Silicon: PHY Co-Design for the 6G O-RAN AAL"
title_zh: "RAN 与边缘 AI 共享芯片：面向 6G O-RAN AAL 的物理层协同设计"
url: "https://arxiv.org/abs/2612.41597"
source_quality: full
topics: [O-RAN, AAL, AI-RAN, dApp, RISC-V, OpenAirInterface, 6G]
topic_primary: open-ran
topics_secondary: [cellular-ai, mec]
novelty_score: 4
cover: "https://arxiv.org/html/2612.41597v1/fig_b01_architecture_handoff.png"
cover_kind: figure
---

## Summary (EN)
This paper, by authors from Tongji University, EURECOM, BUPT and China Mobile Research Institute, asks what an acceleration interface should tell the scheduler when a base-station receiver lends a processor core to an AI inference task. The authors separate three timing constraints: when an accelerator completes, when a resource becomes available again, and whether a decision is still valid. They combine measurements on five receiver partitions across three testbeds with processor simulations.

On a Xeon 6 system with vRAN Boost decoding offload at 100 MHz, the host spent a median 22.06 µs scaling and packing soft bits, almost as long as the 22.23 µs from submission to the last hardware completion. A RISC-V receiver on a SpacemiT K3 board sustained one verified output per slot in a paced 40 MHz replay at 14.86 W mean DC input: all 37,500 scheduled outputs met the deadline, although each payload's own latency included one additional slot. With external DRAM for the decoder, all 2,000 paced steps missed their deadlines.

In a separate 20 MHz shared replay under moderate load, checking input age before dispatch as well as at delivery spent 59.6% less time on inference than filtering at delivery alone, and delivered 12.0% fewer valid decisions. The authors propose four extensions to the O-RAN Acceleration Abstraction Layer (AAL): capability discovery, bounded admission, buffer ownership and decision freshness. O-RAN conformance remains untested.

## Summary (ZH)
本文作者来自同济大学、EURECOM、北京邮电大学和中国移动研究院，研究的问题是：当基站接收机把一个处理器核借给 AI 推理任务时，加速接口应向调度器提供什么信息。作者区分了三类时间约束：加速器何时完成、资源何时重新可用、决策是否仍然有效。研究结合了三个测试床上五种接收机划分方式的实测与处理器仿真。

在 100 MHz、用 vRAN Boost 做译码卸载的 Xeon 6 系统上，主机对软比特做缩放和打包的耗时中位数为 22.06 µs，几乎等于从提交到最后一个硬件完成的 22.23 µs。SpacemiT K3 开发板上的 RISC-V 接收机在按节拍回放的 40 MHz 实验中实现了每时隙输出一个经校验的结果，直流输入功率均值 14.86 W：全部 37,500 个排定输出都满足时限，但每个载荷自身的时延还要多算一个时隙。当译码器使用外部 DRAM 时，2,000 个节拍步全部超时。

在另一项 20 MHz 的共享回放实验中，中等负载下在下发前和交付时都检查输入时效，相比仅在交付时过滤，推理耗时少 59.6%，有效决策交付少 12.0%。作者提出对 O-RAN 加速抽象层（AAL）的四项扩展：能力发现、有界准入、缓冲区所有权和决策时效性。O-RAN 一致性尚未测试。

## Key technical points (EN)
- A decision counts only if it meets its deadline and the age of its input observation is within a time-to-live.
- Moving the FFT to hardware at 100 MHz cut p95 by about 115 µs and added about 8.3 W of package power; 3 of 720 requests still exceeded 500 µs.
- Under a 50 W host budget, 16 cells was the smallest tested GPU batch whose estimated power per cell fell below the measured single-board RISC-V figure.
- In 2,000 medium-load slots, a simulated consumer would have used 968 stale decisions under dynamic admission and none under the dual check.
- The K3 runtime relies on recent execution times plus a margin, so it offers no worst-case guarantee; concurrent writers are untested.

## Key technical points (ZH)
- 决策只有在满足截止时间、且其输入观测的"年龄"未超过生存期时才计为有效。
- 100 MHz 下把 FFT 移到硬件使 p95 降低约 115 µs、封装功耗增加约 8.3 W；720 个请求中仍有 3 个超过 500 µs。
- 在主机功耗预算 50 W 下，GPU 每小区估算功耗首次低于单板 RISC-V 实测值的最小测试批量为 16 个小区。
- 在 2,000 个中等负载时隙中，动态准入下模拟的使用方会用到 968 个过期决策，双重检查下为零。
- K3 运行时依赖近期执行时间加裕量，不提供最坏情况保证；并发写入未测试。

## Why it matters / what's new (EN)
The authors note that current O-RAN AAL profiles signal job completion rather than resource release, so a completion interrupt can arrive while the host is still assembling data. Their proposal adds memory locality, bounded core release, buffer sequence tags and observation age to what the interface exposes, as input to 6G AAL design.

## Why it matters / what's new (ZH)
作者指出，现有 O-RAN AAL 配置文件通知的是作业完成而非资源释放，因此完成中断到达时主机可能仍在组装数据。他们的建议是让接口暴露内存局部性、有界的核心释放、缓冲区序号标签和观测时效，供 6G AAL 设计参考。

## Images
![The five receiver partitions studied: hardware form factors and stage ownership | 研究的五种接收机划分：硬件形态与各处理阶段归属](https://arxiv.org/html/2612.41597v1/fig_b01_architecture_handoff.png)
