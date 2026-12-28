---
id: 2026-12-28_arxiv-joint-pilot-data-compression-fronthaul-massive-mimo
date_published: 2026-12-19
date_found: 2026-12-28
type: academic-paper
technology: cellular
title_en: "Joint Pilot-and-Data Compression for Fronthaul-Efficient Multiuser Equalization in Massive MIMO-OFDM Systems"
title_zh: "面向省前传的大规模 MIMO-OFDM 多用户均衡：导频与数据联合压缩"
url: "https://arxiv.org/abs/2612.32224"
source_quality: full
topics: [massive-MIMO, fronthaul-compression, channel-estimation, uplink, OFDM]
topic_primary: cellular-massive-mimo
topics_secondary: [open-ran, 5g-nr]
novelty_score: 3
cover: "https://arxiv.org/html/2612.32224v1/20261129_Fig3_SER_Fronthaul_Compare_CDLB_Flex_rD.png"
cover_kind: figure
---

## Summary (EN)

Rui Shi, Yanqing Xu and Tsung-Hui Chang study uplink massive MIMO-OFDM in which a remote radio unit (RRU) forwards signals to a baseband unit (BBU) over a capacity-limited fronthaul. The authors note that existing linear compression schemes mainly compress data and assume channel state information is already available at the BBU, leaving the overhead of forwarding pilots unaddressed. They propose compressing both pilot and data observations at the RRU.

Their analysis shows that pilot compressors that differ across subcarrier clusters can enlarge the effective channel delay spread and impair cyclic-shift-based pilot separation, while frequency-dependent data compression has more room to follow frequency selectivity. The proposed scheme therefore uses one common pilot compressor and cluster-wise data compressors. Because the compressors must be deployed before the current pilots arrive, they are designed from reference signals received in earlier coherence slots, relying on temporal channel correlation. The design minimises a statistical surrogate of the equalization MSE, with an alternating Riemannian gradient descent algorithm (AO-RGD) and a lower-complexity two-stage PCA-based one (PCA-RGD).

The evaluation is by simulation with 128 base-station antennas, 32 single-antenna users, 128 subcarriers and QPSK, on a tapped-delay-line channel and on 3GPP 38.901 UMa NLOS channels generated with QuaDRiGa. At an SNR of −5 dB, with a 5 ms gap between reference and current slot and two data clusters, AO-RGD at a normalised fronthaul cost of 51% of the conventional full-dimensional receiver reaches a symbol error rate (SER) of 0.036 on UMa NLOS and 0.008 on the TDL channel, whereas data-only compression reaches the same SERs at 70%. Also at −5 dB, as the gap between reference and current slot grows from 2 to 8 ms, AO-RGD's SER rises from 4.8% to 12.5% on UMa NLOS and from 2.0% to 8.3% on TDL.

## Summary (ZH)

Rui Shi、Yanqing Xu 和 Tsung-Hui Chang 研究上行大规模 MIMO-OFDM：远端射频单元（RRU）经容量受限的前传把信号送往基带单元（BBU）。作者指出，现有线性压缩方案主要压缩数据，并假定 BBU 已有信道状态信息，导频转发的开销未被处理。他们提出在 RRU 同时压缩导频与数据观测。

分析表明，各子载波簇使用不同的导频压缩器会扩大等效信道时延扩展、损害基于循环移位的导频分离，而随频率变化的数据压缩则有更大空间适应频率选择性。因此方案采用一个公共导频压缩器加按簇的数据压缩器。由于压缩器必须在当前导频到达之前部署，它们依据此前相干时隙收到的参考信号设计，依赖信道的时间相关性。设计目标是最小化均衡 MSE 的统计代理量，给出交替黎曼梯度下降算法（AO-RGD）和复杂度较低的两阶段 PCA 算法（PCA-RGD）。

评估为仿真：128 根基站天线、32 个单天线用户、128 个子载波、QPSK，信道为抽头延迟线模型以及用 QuaDRiGa 生成的 3GPP 38.901 UMa NLOS 信道。在 SNR 为 −5 dB、参考时隙与当前时隙间隔 5 ms、2 个数据簇的条件下，归一化前传开销为传统全维接收机的 51% 时，AO-RGD 在 UMa NLOS 上的误符号率（SER）为 0.036、TDL 上为 0.008，而仅压缩数据的方案要到 70% 开销才达到同样的 SER。同样在 −5 dB 下，当参考时隙与当前时隙间隔从 2 ms 增至 8 ms 时，AO-RGD 的 SER 在 UMa NLOS 上从 4.8% 升至 12.5%，在 TDL 上从 2.0% 升至 8.3%。

## Key technical points (EN)

- Common pilot compressor plus cluster-wise data compressors.
- Compressors designed from earlier reference observations (for example SRS or DMRS).
- Two design algorithms on Grassmann manifolds: AO-RGD (joint) and PCA-RGD (two-stage).
- With the paper's example parameters (2 data clusters, pilot and data compression dimensions of 32), pilot-and-data compression costs 28.75% of the conventional fronthaul load against 57.50% for data-only compression; with full-dimensional reference pilots every 10 slots it becomes 32.75%.
- Simulation only; a preliminary version of parts of the work appeared at IEEE SAM 2026.

## Key technical points (ZH)

- 公共导频压缩器加按簇数据压缩器。
- 压缩器依据先前的参考观测（例如 SRS 或 DMRS）设计。
- Grassmann 流形上的两种设计算法：AO-RGD（联合）与 PCA-RGD（两阶段）。
- 按论文示例参数（2 个数据簇，导频与数据压缩维度均为 32），导频与数据联合压缩的前传开销为传统方式的 28.75%，仅压缩数据为 57.50%；若每 10 个时隙发送一次全维参考导频，则为 32.75%。
- 仅为仿真；部分内容的初步版本发表于 IEEE SAM 2026。

## Why it matters / what's new (EN)

The work brings pilot forwarding into the fronthaul compression budget and gives a structural reason, through delay spread, for keeping the pilot compressor common across the band. The results depend on the assumed temporal correlation between reference and current channels, and they come from simulation.

## Why it matters / what's new (ZH)

该工作把导频转发纳入前传压缩预算，并从时延扩展角度给出了导频压缩器应在全带宽上保持一致的结构性理由。结果依赖对参考信道与当前信道时间相关性的假设，且来自仿真。

## Images
![SER versus normalised fronthaul cost, 3GPP 38.901 UMa NLOS channel | 3GPP 38.901 UMa NLOS 信道下 SER 与归一化前传开销的关系](https://arxiv.org/html/2612.32224v1/20261129_Fig3_SER_Fronthaul_Compare_CDLB_Flex_rD.png)
