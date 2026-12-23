---
id: 2026-12-04_arxiv-voice-call-capacity-leo-nr-ntn-rohc-sps
date_published: 2026-11-30
date_found: 2026-12-04
type: academic-paper
technology: satellite
title_en: "Voice Call Capacity of LEO NR-NTN: Impact of Robust Header Compression and Semi-Persistent Scheduling"
title_zh: "低轨 NR-NTN 的语音通话容量：鲁棒头压缩与半持续调度的影响"
url: "https://arxiv.org/abs/2612.00312"
source_quality: full
topics: [NR-NTN, voice, RoHC, SPS, semi-persistent scheduling, PDCCH, ns-3, 5QI 1, direct-to-cell]
topic_primary: sat-direct-device
topics_secondary: [leo-constellations]
novelty_score: 3
cover: "https://arxiv.org/html/2612.00312v1/fig_scenario.png"
cover_kind: figure
---

## Summary (EN)

Ashkan Moharrami and Halim Yanikomeroglu (Carleton University; acknowledgment lists funding from Qualcomm) estimate how many simultaneous direct-to-cell voice calls one LEO NR-NTN beam can carry within the 5QI 1 bounds (100 ms packet delay budget, 10^-2 packet error rate), and whether Robust Header Compression (RoHC) and Semi-Persistent Scheduling (SPS) help. They extend ns-3-NTN v1.1.0 (ns-3.48) with DCI-level PDCCH modelling and PUSCH repetition and compare two RoHC schemes and one SPS scheme for two codecs: AMR-NB (4.75 kb/s, 20 ms frames) and ULBC (1.4 kb/s, 80 ms frames).

The scenario is a transparent LEO satellite at 600 km serving handheld UEs in one beam (TR 38.821 scenario 9), with the gNB at a gateway within 100 km of the first UE and a fixed 20 ms gNB-UPF delay. Each UE runs a call over a 57-second pass from 70 degrees to zenith and back, on a 5 MHz NR cell (25 RBs, 15 kHz SCS) in band n256, with UE antenna gain of -5.5 dBi. A direction passes if at most 2% of packets exceed 100 ms and at most 1% are lost or discarded; capacity is the number of calls at which 95% of calls are satisfied.

## Summary (ZH)

Carleton 大学的 Ashkan Moharrami 与 Halim Yanikomeroglu（致谢注明由 Qualcomm 资助）估算在 5QI 1 的约束（100 ms 包时延预算、10^-2 丢包率）下，一个低轨 NR-NTN 波束可同时承载多少路直连手机语音通话，以及鲁棒头压缩（RoHC）和半持续调度（SPS）是否有帮助。作者在 ns-3-NTN v1.1.0（ns-3.48）上扩展了 DCI 级 PDCCH 建模和 PUSCH 重复，并针对 AMR-NB（4.75 kb/s、20 ms 帧）与 ULBC（1.4 kb/s、80 ms 帧）两种编码器比较了两种 RoHC 方案和一种 SPS 方案。

场景为 600 km 高度的透明转发低轨卫星在单个波束内服务手持终端（TR 38.821 场景 9），gNB 位于距首个 UE 100 km 以内的关口站，gNB 到 UPF 的时延固定为 20 ms。每个 UE 在 57 秒的过境中通话（从 70 度到天顶再返回），小区为 band n256 的 5 MHz NR 小区（25 个 RB、15 kHz 子载波间隔），UE 天线增益 -5.5 dBi。若某方向不超过 2% 的包时延大于 100 ms 且不超过 1% 的包丢失或被丢弃，则该方向通过；容量定义为 95% 通话得到满足时的通话数。

## Key technical points (EN)

- **Traffic and headers:** packet size is payload plus 40 B IP/UDP/RTP and 5 B L2 headers; without RoHC, downlink voice/SID packets are 59/52 B and uplink adds a 2 B BSR (61/54 B). Traffic follows the NGMN VoIP model. Constant RoHC compresses every header to 3 B, even at initialization; variable RoHC follows RFC 3095 profile 1 in O-mode with 39 B IR, 13 B UOR-2-EXT-3, 5 B UOR-2 and 3 B UO-0 headers. RoHC-off cases were skipped because, per the paper, without RoHC the system barely has any voice capacity: even with a single call a large share of uplink packets would exceed the 100 ms budget.
- **Scheduling:** dynamic scheduling uses one DCI per packet per direction; SPS uses downlink SPS and uplink Type 2 configured grants, with a talk configuration (20 or 80 ms period) and a silence configuration (160 ms), each talk/silence switch costing two DCIs. Four scenarios: A (dynamic, constant RoHC), B (dynamic, variable), C (SPS, constant), D (SPS, variable).
- **Capacity (calls per beam, AMR-NB / ULBC):** A 75.6 / 213.1; B 70.6 / 175.7; C 185.4 / 601.4; D 164.9 / 409.6.
- **Reported gains:** SPS raises capacity 2.3-2.8x; constant RoHC beats variable RoHC by up to 12.4% (AMR-NB) and 46.8% (ULBC), and lowers 98th-percentile uplink delay by 5-10 ms at low load.
- **Analysis:** at scenario A's capacity PDCCH utilisation is 77.0% against 37.8% for PUSCH and 17.2% for PDSCH, so grants rather than data channels are the bottleneck; the uplink fails first because a packet arriving at an empty buffer needs a scheduling request and a grant. Under SPS PUSCH becomes the limit (97.4% for AMR-NB scenario C). Constant RoHC fits most packets into the 22-byte configured block, while variable RoHC's larger context-update packets trigger extra grants.
- **Simulator additions:** CORESET of 24 RBs with 4/8/12 CCEs and aggregation levels 1-8 with SINR-based selection and random DCI misses; header-size-level RoHC with recovery rules; Rel-17 Type A PUSCH repetition factors.
- **Stated simplifications:** ideal PUCCH, perfect SINR knowledge at the gNB, and deferred rather than dropped repetitions, shared by all scenarios. Future work listed: multi-beam, multi-satellite, handover and admission control.

## Key technical points (ZH)

- **业务与包头：** 包长为负载加 40 B 的 IP/UDP/RTP 头和 5 B 的 L2 头；不使用 RoHC 时，下行语音/SID 包为 59/52 B，上行再加 2 B BSR（61/54 B）。业务遵循 NGMN VoIP 模型。恒定 RoHC 将所有包头（包括初始化阶段）压缩为 3 B；可变 RoHC 遵循 RFC 3095 profile 1 的 O 模式，包头分别为 39 B IR、13 B UOR-2-EXT-3、5 B UOR-2 和 3 B UO-0。未启用 RoHC 的情形被略去，因为论文指出此时系统几乎没有语音容量：即使只有一路通话，也会有很大比例的上行包超出 100 ms 预算。
- **调度：** 动态调度每个方向每个包使用一个 DCI；SPS 使用下行 SPS 和上行 Type 2 配置授权，包含通话配置（20 或 80 ms 周期）与静默配置（160 ms），每次通话/静默切换消耗两个 DCI。四种场景：A（动态、恒定 RoHC）、B（动态、可变）、C（SPS、恒定）、D（SPS、可变）。
- **容量（每波束通话数，AMR-NB / ULBC）：** A 为 75.6 / 213.1；B 为 70.6 / 175.7；C 为 185.4 / 601.4；D 为 164.9 / 409.6。
- **报告的增益：** SPS 使容量提升 2.3-2.8 倍；恒定 RoHC 相比可变 RoHC 最多提高 12.4%（AMR-NB）和 46.8%（ULBC），并在低负载下将第 98 百分位上行时延降低 5-10 ms。
- **分析：** 在场景 A 的容量点，PDCCH 利用率为 77.0%，PUSCH 为 37.8%，PDSCH 为 17.2%，因此瓶颈在授权而非数据信道；上行先失败，因为到达空缓冲区的包需要调度请求和授权。采用 SPS 后 PUSCH 成为限制（AMR-NB 场景 C 为 97.4%）。恒定 RoHC 使大多数包落入 22 字节的配置块，而可变 RoHC 较大的上下文更新包会触发额外授权。
- **仿真器新增：** 24 个 RB 的 CORESET，4/8/12 个 CCE，聚合等级 1-8，按 SINR 选择并有随机 DCI 漏检；包头大小级别的 RoHC 及其恢复规则；Rel-17 Type A PUSCH 重复因子。
- **文中声明的简化：** 理想 PUCCH、gNB 掌握完美 SINR、重复被推迟而非丢弃，所有场景共用。列出的后续工作：多波束、多卫星、切换与接入控制。

## Why it matters / what's new (EN)

The KB's sat-direct-device bin holds D2C handover, Doppler, random-access and spectrum entries, but no capacity study for voice. This paper gives a scheduling-level answer for one beam, with the PDCCH versus data-channel split spelled out. It sits next to 2026-11-23_arxiv-open-source-oran-5g-ntn-stacks-arm-satellite-payload-benchmark and 2026-11-11 DtC residual-Doppler/handover work as part of the NR-NTN L2 picture. The paper's own caveats apply: ideal PUCCH and perfect SINR knowledge at the gNB mean the absolute capacities may be optimistic, and the comparison is single-beam.

## Why it matters / what's new (ZH)

知识库的 sat-direct-device 分类已有直连手机的切换、多普勒、随机接入与频谱条目，但还没有语音容量研究。本文给出了单波束的调度级答案，并明确区分了 PDCCH 与数据信道的瓶颈。它与 2026-11-23_arxiv-open-source-oran-5g-ntn-stacks-arm-satellite-payload-benchmark 及 11 月 11 日的 DtC 残余多普勒/切换条目共同构成 NR-NTN 二层图景的一部分。论文自身的局限同样适用：理想 PUCCH 和 gNB 完美 SINR 意味着绝对容量可能偏乐观，且比较仅限于单波束。

## Images

None.
