---
id: 2026-12-21_arxiv-timing-aware-cooperative-transmission-leo-direct-to-handset
date_published: 2026-12-17
date_found: 2026-12-21
type: academic-paper
technology: satellite
title_en: "Tractable Analysis of Timing-Aware Cooperative Transmission in LEO Direct-to-Handset Systems"
title_zh: "LEO 直连手机系统中时序感知协作传输的可解析分析"
url: "https://arxiv.org/abs/2612.28345"
source_quality: full
topics: [LEO, direct-to-handset, cooperative transmission, OFDM cyclic prefix, stochastic geometry, Lambert W]
topic_primary: sat-direct-device
topics_secondary: [leo-constellations]
novelty_score: 3
---

## Summary (EN)

Hyunwoo Lee and Jinkyo Jeong (submitted to IEEE Transactions on Wireless Communications; 13 pages, 7 figures, 5 tables) study multi-satellite cooperative downlink for broadband direct-to-handset (D2H) service over LEO. The problem they address is that differences in propagation delay between cooperating satellites can push a cooperative signal beyond the OFDM cyclic prefix (CP), which turns it into asynchronous interference.

The system model places satellites as a homogeneous spherical Poisson process at 600 km altitude with a 10 degree minimum elevation; the nearest visible satellite is the timing anchor. The proposed timing-aware, user-centric K-nearest scheme serves the user with the anchor plus up to K-1 nearest "helper" satellites whose residual delay (after whole-symbol shifts) falls inside the CP; all other visible satellites are interferers. The authors derive exact SINR coverage and ergodic-rate expressions (Gil-Pelaez inversion of a joint Laplace transform), then a tractable version based on a duty-cycle approximation that replaces the CP-compatibility indicator by its average, yielding a thinned Poisson helper process.

From the tractable form they obtain a closed-form rule for the CP-to-symbol-duration ratio using the Lambert W function. In simulation (2 GHz carrier, 30 MHz bandwidth, 15 kHz subcarrier spacing, 10^5 Monte Carlo realizations per point by default; 3×10^5 for the cooperation-gain comparison at λ|A| = 30), CP-agnostic cooperation over the K nearest satellites gives rates 29-65% below single-satellite transmission, while CP-compatible cooperation gives a 20-31% gain with the normal CP (saturating beyond K = 4). With the designed CP the reported gain (at the SINR-averaged rate, which upper-bounds achievable rate) is 34% at K = 4 and 43% at K = 12; for the waveform-level achievable rate the gains are 21% and 27% (12-27% overall). The rule loses at most about 0.11% for the baseline link budget (Table IV) and stays below 1% across the varied link budgets of Table V, which is the abstract's "at most 1%".

## Summary (ZH)

Hyunwoo Lee 与 Jinkyo Jeong（已投稿 IEEE Transactions on Wireless Communications；13 页、7 幅图、5 张表）研究 LEO 宽带直连手机（D2H）业务中的多星协作下行。其针对的问题是：协作卫星之间的传播时延差可能使协作信号超出 OFDM 循环前缀（CP），从而变为异步干扰。

系统模型将卫星建模为 600 km 高度的均匀球面泊松过程，最低仰角 10 度，最近的可见卫星作为定时锚点。所提出的时序感知、以用户为中心的 K 近邻方案，让锚点卫星加上至多 K-1 颗残余时延（经整符号移位后）落入 CP 内的最近“辅助”卫星为用户服务，其余可见卫星视为干扰。作者推导了 SINR 覆盖率和遍历速率的精确表达式（对联合拉普拉斯变换做 Gil-Pelaez 反演），再基于占空比近似（以平均值代替 CP 兼容指示函数，得到稀疏化的泊松辅助星过程）给出可解析版本。

由可解析形式得到用 Lambert W 函数表示的 CP 与符号时长之比的闭式设计规则。仿真（2 GHz 载频、30 MHz 带宽、15 kHz 子载波间隔、每点默认 10^5 次蒙特卡洛，协作增益对比（λ|A| = 30）使用 3×10^5 次）中，不考虑 CP 的 K 近邻协作比单星传输速率低 29-65%；满足 CP 兼容的协作在常规 CP 下增益 20-31%（K 超过 4 后饱和）；采用设计的 CP 时，按 SINR 平均速率（为可达速率上界）计，K = 4 增益 34%，K = 12 增益 43%；按波形级可达速率计，增益为 21% 和 27%（整体 12-27%）。该规则在基准链路预算下损失至多约 0.11%（表 IV），在表 V 的各种链路预算下均低于 1%（即摘要所称“至多 1%”）。

## Key technical points (EN)

- **CP-compatibility rule:** a satellite is a helper only if its residual offset after integer-symbol dispatch satisfies mod(t - r, D) <= C, with D = c*T_sym and C = c*T_CP.
- **Reference numbers:** T_sym = 71.4 us (D about 21.4 km); normal CP ratio 0.066 (NR), with 0.07 and 0.20 used in sweeps; the scheme targets constellations where a user sees 20+ satellites (about 1000 total); advance data buffering of about 4.4 ms is needed at the farthest satellite.
- **Model validation:** exact model matches Monte Carlo; tractable model deviates by less than 0.004 (lambda|A| = 30, beta = 0.1). An OFDM-level check shows the model's rate exceeds achievable rate by about 7-10%.
- **Design rule:** closed form via Lambert W, evaluated at the median anchor distance; tracks the Monte Carlo optimum within 0.02 in CP ratio. At lambda|A| = 10 it gives CP ratios from 0.08 (K = 2) to 0.13 (K = 12). The normal CP loses 0.1% to 13.5% as K grows; the extended CP (0.20) loses 8.3% at K = 2 and 1.1% at K = 12.
- **Stated limitations:** residual ICI (about 6%) and scheduling loss excluded; non-coherent joint transmission and idealized path-loss/gain; anchor fixed to nearest satellite (joint anchor/helper selection left to future work); the duty-cycle approximation degrades when only a few CP periods fit in the distance range.

## Key technical points (ZH)

- **CP 兼容规则：**整符号发送后，残余偏移满足 mod(t - r, D) <= C 的卫星才作为辅助星，其中 D = c*T_sym，C = c*T_CP。
- **参考数值：**T_sym = 71.4 us（D 约 21.4 km）；常规 CP 比为 0.066（NR），扫描中使用 0.07 和 0.20；方案面向用户可见 20 颗以上卫星（总数约 1000）的星座；最远卫星需约 4.4 ms 的提前数据缓存。
- **模型验证：**精确模型与蒙特卡洛吻合；可解析模型偏差小于 0.004（lambda|A| = 30，beta = 0.1）。OFDM 级校验显示模型速率比可达速率高约 7-10%。
- **设计规则：**基于 Lambert W 的闭式，取中位锚点距离计算；与蒙特卡洛最优 CP 比的差距在 0.02 以内。lambda|A| = 10 时给出的 CP 比为 0.08（K = 2）至 0.13（K = 12）。常规 CP 随 K 增大损失 0.1% 至 13.5%；扩展 CP（0.20）在 K = 2 损失 8.3%，K = 12 损失 1.1%。
- **论文自述局限：**未计入残余 ICI（约 6%）和调度损失；假设非相干联合传输及理想化的路损/增益；锚点固定为最近卫星（锚点与辅助星联合选择留待未来）；当距离范围内只能容纳少数 CP 周期时，占空比近似精度下降。

## Why it matters / what's new (EN)

This paper addresses a physical-layer question for cooperative D2H downlinks: when cooperating satellites are at different ranges, the OFDM cyclic prefix decides whether extra satellites help or hurt. The reported contrast (CP-agnostic cooperation 29-65% below single-satellite transmission, versus gains once only CP-compatible satellites are admitted) is the paper's central result and is simulation-based under idealized assumptions.

## Why it matters / what's new (ZH)

本文研究协作 D2H 下行中的一个物理层问题：当协作卫星距离不同，OFDM 循环前缀决定了增加卫星是有益还是有害。论文的核心结果是对比：不考虑 CP 的协作比单星传输低 29-65%，而仅纳入 CP 兼容卫星后才产生增益；该结果基于理想化假设下的仿真。

## Images

None.
