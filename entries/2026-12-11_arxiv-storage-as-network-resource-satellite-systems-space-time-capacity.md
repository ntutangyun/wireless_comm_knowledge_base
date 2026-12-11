---
id: 2026-12-11_arxiv-storage-as-network-resource-satellite-systems-space-time-capacity
date_published: 2026-12-09
date_found: 2026-12-11
type: academic-paper
technology: satellite
title_en: "Keep, Transform or Cut Off: Storage as a Network Resource in Satellite Systems"
title_zh: "保留、转换还是丢弃：把存储视为卫星系统中的网络资源"
url: "https://arxiv.org/abs/2612.14772"
source_quality: full
topics: [satellite storage, space-time capacity, delay-tolerant networking, inter-satellite links, onboard processing, value decay, orbital edge computing]
topic_primary: leo-constellations
topics_secondary: [sat-ai]
novelty_score: 3
---

## Summary (EN)

A single-author paper (Beatriz Soret, cs.NI, arXiv 9 December 2026) argues that onboard storage in satellite networks should be treated as a network resource alongside links, computing and energy, for data both in transit and at rest. Satellite links are intermittent, so information often waits for a contact, a processor or sunlight; the paper notes that routing tends to simplify it, delay-tolerant networking handles storage node by node, and mission design sizes memory mainly by capacity. It expects the issue to grow as satellites become orbital edge computers and data centres, where transit data, stored archives and AI models compete for the same memory, processing and battery, and where much data loses value with age.

The paper defines a "space-time capacity": the largest value per unit time a network can deliver by moving information across space (links) and time (storage), subject to storage, link, computing and energy limits; with no value decay and free operations it reduces to the classical maximum flow. For each stored item the choices are to wait, transform (for example compress it or replace it with an inference result or semantic representation), move it to another node, or cut it off (delete it), and no single choice is best for every item. The paper is mainly a position article, supported by model-based illustrations (a Sentinel-2-like Earth-observation replay, a toy time-expanded graph, a two-satellite closed form validated by a linear program, a four-satellite ring) rather than a hardware or measurement study. In the Earth-observation example (about 1.2 TB per day, a 560 Mbit/s downlink, a 3 h value-decay time), a Svalbard-only first-in-first-out policy delivers 2% of the value versus 48% for last-in-first-out; in the four-satellite ring with a downlink of one tenth of the generated data, combining all four actions delivers 54% of the value versus 28% for wait-and-transform and 10% for wait-and-move. The author also argues that sufficiently fast inter-satellite links let several satellites' memories act as one shared memory, reducing the storage needed per satellite.

## Summary (ZH)

单作者论文（Beatriz Soret，cs.NI，2026 年 12 月 9 日发布于 arXiv）主张，卫星网络的星上存储应与链路、计算和能量并列，被视为一种网络资源，既包括传输中的数据，也包括静态保存的数据。卫星链路是间歇性的，信息常需等待接触窗口、处理器或日照；论文指出，路由往往将其简化处理，容迟网络（DTN）逐节点处理存储，任务设计则主要按容量确定存储大小。作者预计，随着卫星成为轨道边缘计算机和数据中心，这一问题将更突出：传输数据、存档数据和 AI 模型会争用同一份内存、算力和电池，而且许多数据会随时间贬值。

论文定义了"时空容量"：在存储、链路、计算和能量约束下，网络通过在空间（链路）和时间（存储）上搬运信息，每单位时间所能交付的最大价值；在无价值衰减且操作无代价时，它退化为经典最大流。对每个被存储的条目，可选择等待、转换（例如压缩，或替换为推理结果或语义表示）、转移到其他节点，或丢弃，且没有哪种选择对所有条目都最优。论文主要是立场性文章，辅以基于模型的示例（类 Sentinel-2 对地观测回放、玩具时间扩展图、经线性规划验证的双星闭式解、四星环形网络），而非硬件或实测研究。在对地观测示例中（约 1.2 TB/天、560 Mbit/s 下行、3 小时价值衰减时间），仅经 Svalbard 下传时先进先出策略交付 2% 的价值，后进先出为 48%；在下行容量为产生数据量十分之一的四星环形网络中，四种动作组合交付 54% 的价值，而"等待+转换"为 28%、"等待+转移"为 10%。作者还指出，足够快的星间链路可让多颗卫星的存储器作为一个共享存储器，从而降低每颗卫星所需的存储量。

## Key technical points (EN)

- **Definition:** space-time capacity = supremum over policies of the long-run value delivered per unit time, under storage, link, computing and energy constraints; reduces to max-flow when value does not decay and operations are free.
- **Per-item actions:** wait, transform, move, cut off (for data at rest: keep, produce smaller or updated versions, remove, replicate or migrate).
- **Illustrations (model-based):** Sentinel-2-like replay (FIFO 2% vs LIFO 48% of value, Svalbard-only); toy graph (transform plus move keeps 71% of value versus 63% for max flow); four-satellite ring (all four actions 54% vs 28% and 10% for two-action subsets).
- **Sizing rule:** storage should follow how quickly information loses value, not only data volume; storage for data at rest competes with storage for data in transit.
- **Future work named:** multi-memory satellite models, value-at-rest allocation, distributed policies, fault-tolerant storage.

## Key technical points (ZH)

- **定义：** 时空容量 = 在存储、链路、计算和能量约束下，对所有策略取上确界的长期单位时间交付价值；当价值不衰减且操作无代价时退化为最大流。
- **每条数据的动作：** 等待、转换、转移、丢弃（对静态数据：保留、生成更小或更新的版本、删除、复制或迁移）。
- **示例（基于模型）：** 类 Sentinel-2 回放（仅 Svalbard 下传时 FIFO 为 2%、LIFO 为 48% 的价值）；玩具图（转换加转移保留 71% 的价值，最大流为 63%）；四星环（四种动作 54%，两动作子集分别为 28% 与 10%）。
- **容量规划原则：** 存储应依据信息贬值速度而不仅是数据量确定；静态数据的存储与传输中数据的存储相互竞争。
- **提出的后续工作：** 多存储器卫星模型、静态数据价值分配、分布式策略、容错存储。

## Why it matters / what's new (EN)

The paper's stated point is a framing: treating memory as something a network schedules, with transform-before-send as a first-class option, which links onboard inference and compression to routing and storage sizing. Its numbers come from the author's illustrative models, not from a deployed system.

## Why it matters / what's new (ZH)

论文的核心是一种框架性主张：把存储器视为网络可调度的资源，并把"先转换再发送"作为一等选项，从而把星上推理和压缩与路由及存储规模联系起来。其数字来自作者的示意性模型，而非实际部署系统。
