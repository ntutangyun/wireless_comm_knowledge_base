---
id: 2026-12-25_arxiv-qef-bench-vran-energy-cpu-gpu-substrate
date_published: 2026-12-23
date_found: 2026-12-25
type: academic-paper
technology: cellular
title_en: "Orchestration Is Not Enough: Rethinking Energy-Efficient Compute for RAN"
title_zh: "仅靠编排并不够：重新思考面向 RAN 的高能效计算底座（QEF-Bench 基准实测）"
url: "https://arxiv.org/abs/2612.38697"
source_quality: full
topics: [vRAN, O-RAN, AI-RAN, O-DU, LDPC, energy-efficiency]
topic_primary: open-ran
topics_secondary: [5g-nr]
novelty_score: 3
cover: "https://arxiv.org/html/2612.38697v1/introduction.png"
cover_kind: figure
---

## Summary (EN)
Shen, Chen, Cao, Jiang and Zhou (Shanghai University and Tsinghua University, arXiv 23 Dec 2026; to appear at ACM HotMobile 2027) ask whether orchestration alone is enough to make RAN compute energy-efficient on commodity CPUs and GPUs. They introduce QEF-Bench, an open-source benchmark for 5G NR O-RAN Distributed Unit workloads, with a QoS–Energy Feasibility metric that combines deadline coverage and active energy per bit. It runs OCUDU on x86 and Arm CPUs and NVIDIA Aerial cuPHY on GPUs, and covers the uplink upper PHY under the 7.2x split.

Without multi-cell pooling, the CPU covers 46.0% of the workload suite within deadline and the GPU 65.5%. LDPC decoding dominates latency. Pooling transport blocks on an RTX 4090 lowers the energy requirement of the feasible workloads in the bit-processing sub-pipeline but reduces coverage of the eMBB-like set, from 100% at one or two blocks to 83%, 50%, 17% and zero at 4, 8, 16 and 32.

An idealized assignment that picks the best measured CPU or GPU configuration per workload restores full deadline coverage, but substantial active-energy costs remain. The authors call for programmable RAN substrates with elastic execution granularity, communication-oriented instructions and fine-grained power proportionality.

## Summary (ZH)
Shen、Chen、Cao、Jiang 与 Zhou（上海大学与清华大学，arXiv 2026 年 12 月 23 日；将发表于 ACM HotMobile 2027）探讨仅靠编排能否让通用 CPU/GPU 上的 RAN 计算达到高能效。他们提出开源基准 QEF-Bench，面向 5G NR 的 O-RAN 分布单元负载，并用“QoS–能量可行性”指标同时衡量时限覆盖率与每比特有功能耗。基准在 x86 与 Arm CPU 上运行 OCUDU，在 GPU 上运行 NVIDIA Aerial cuPHY，范围是 7.2x 切分下的上行高层物理层。

不做多小区汇聚时，CPU 在时限内覆盖负载集的 46.0%，GPU 为 65.5%。时延以 LDPC 译码为主。在 RTX 4090 上汇聚传输块可降低比特处理子流水线中可行负载的能耗要求，但 eMBB 类负载集的覆盖率下降：1 或 2 个传输块时为 100%，4、8、16、32 个时分别为 83%、50%、17% 和零。

按每个负载选取实测最优 CPU 或 GPU 配置的理想化分配可恢复全部时限覆盖，但有功能耗仍然可观。作者呼吁发展可编程 RAN 计算底座，具备弹性执行粒度、面向通信的指令和细粒度功耗正比性。

## Key technical points (EN)
- LDPC decoding takes 71–90% of O-DU Low latency in representative SISO cases and more than 72% in high-load eMBB configurations with 4x4 MIMO and two layers.
- AVX-512 versus NEON rate de-matching efficiency differs by 3.37x at modulation order 6; zero-forcing is 2.44–2.97x more energy-efficient than MMSE for 2x2 equalization (the authors note the two are not interchangeable).
- Idle power versus added workload power: RTX 4090 38.27 W and 1.43 W; Xeon 6434 68.67 W and 12.39 W (one active core).
- ASIC and ACC100 decoder energy figures from the literature are much lower, but the authors say differing workloads and accounting preclude a matched comparison.

## Key technical points (ZH)
- 在代表性 SISO 配置中，LDPC 译码占 O-DU Low 时延的 71–90%；在 4x4 MIMO 双流的高负载 eMBB 配置中超过 72%。
- 调制阶数为 6 时，解速率匹配在 AVX-512 与 NEON 上的能效相差 3.37 倍；2x2 均衡中迫零的能效是 MMSE 的 2.44–2.97 倍（作者指出两者不可互换）。
- 空闲功耗与负载增量功耗：RTX 4090 为 38.27 W 与 1.43 W；Xeon 6434 为 68.67 W 与 12.39 W（仅一个核心工作）。
- 文献中的 ASIC 与 ACC100 译码能耗低得多，但作者指出负载与计量口径不同，无法做对等比较。

## Why it matters / what's new (EN)
The paper supplies measurements for the question of which hardware should run virtualized and AI-RAN baseband, and argues that pooling and placement work only within the efficiency limits set by the substrate.

## Why it matters / what's new (ZH)
论文为“虚拟化 RAN 与 AI-RAN 基带应跑在何种硬件上”提供了实测数据，并认为汇聚与放置只能在计算底座决定的能效边界内发挥作用。

## Images
![Operator energy costs and device thermal design power | 运营商能耗开销与各器件热设计功耗](https://arxiv.org/html/2612.38697v1/introduction.png)
![CPU and GPU latency and energy surfaces for 5G NR LDPC decoding | 5G NR LDPC 译码的 CPU/GPU 时延与能耗曲面](https://arxiv.org/html/2612.38697v1/surface1_cropped.png)
