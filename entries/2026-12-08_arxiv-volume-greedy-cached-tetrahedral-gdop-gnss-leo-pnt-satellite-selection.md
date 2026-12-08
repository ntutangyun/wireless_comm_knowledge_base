---
id: 2026-12-08_arxiv-volume-greedy-cached-tetrahedral-gdop-gnss-leo-pnt-satellite-selection
date_published: 2026-12-03
date_found: 2026-12-08
type: academic-paper
technology: satellite
title_en: "Fast GDOP-Aware GNSS/LEO Measurement Selection via Cached Tetrahedral-Volume Geometry"
title_zh: "基于缓存四面体体积几何的快速 GDOP 感知 GNSS/LEO 测量选择"
url: "https://arxiv.org/abs/2612.06152"
source_quality: full
topics: [GNSS, LEO PNT, GDOP, satellite selection, tetrahedral volume, greedy selection, hypergraph, pseudorange]
topic_primary: leo-constellations
topics_secondary: [ntn]
novelty_score: 2
---

## Summary (EN)

Abdelgabar Ahmed, Nour Kouzayha and Tareq Y. Al-Naffouri (KAUST) and Tarig Ballal (KFUPM) study how a receiver should pick a small subset of satellites when many more range measurements are available than the four needed for a snapshot position-and-clock fix, as in multi-constellation GNSS plus emerging LEO positioning, navigation and timing (PNT) layers. The paper is the author-accepted manuscript for the 2026 IEEE Navigation Conference (NAVICON), Munich.

For the common-clock four-state pseudorange model, the authors show that the determinant term in the squared GDOP expression equals 36 times an accumulated sum of squared tetrahedron volumes formed by line-of-sight unit-vector endpoints (Binet-Cauchy decomposition). They use this as a matrix-inversion-free ranking score: a Volume-Greedy (VG) selector seeds with the largest-volume four-satellite set and adds the satellite with the largest marginal volume gain. A cached variant computes the four-satellite weight table once per refresh period and reuses it across navigation epochs while still updating the usable satellite pool and the selected subset every epoch.

## Summary (ZH)

KAUST 的 Abdelgabar Ahmed、Nour Kouzayha、Tareq Y. Al-Naffouri 与 KFUPM 的 Tarig Ballal 研究：当可用测距测量数远多于单次位置与钟差解算所需的四个时（如多星座 GNSS 加新兴的低轨定位、导航与授时（PNT）层），接收机应如何挑选一个较小的卫星子集。该文为作者接受稿，将在 2026 IEEE Navigation Conference（NAVICON，慕尼黑）上报告。

针对共钟差四状态伪距模型，作者证明平方 GDOP 表达式中的行列式项等于由视线单位向量端点构成的四面体体积平方之和的 36 倍（Binet-Cauchy 分解）。他们将其作为无需矩阵求逆的排序分数：体积贪心（VG）选择器先取体积最大的四颗卫星作为种子，再逐次加入边际体积增益最大的卫星。缓存版本在每个刷新周期内只计算一次四卫星权重表并跨导航历元复用，同时每个历元仍更新可用卫星池和所选子集。

## Key technical points (EN)

- **Formulation:** GDOP^2 = K(S)/D(S), where D(S) = det(H^T H) = 36 W(S) and W(S) is the sum of squared tetrahedral volumes over all four-satellite subsets of S; the authors treat W(S) as a weighted 4-uniform hypergraph score (a weighted densest-subhypergraph problem). The paper notes that volume maximisation is not generally a GDOP surrogate beyond the four-measurement case and uses D(S) as a proxy that, in their tests, closely tracks the exact GDOP references.
- **Cost model:** uncached per-epoch time is table setup plus greedy expansion; cached per-epoch cost amortises setup over f_e x T_refresh epochs (example in the paper: 10 Hz and 100 s give 10^3 epochs per cache period). The table scales with the binomial coefficient (N choose 4), so memory grows with candidate-pool size.
- **Experiment setup (simulation):** receiver at KAUST/Thuwal (22.31 N, 39.10 E), 15 degree elevation mask. GNSS case: GPS, Galileo and BeiDou from broadcast ephemerides, select n = 10 (mean 27.7 visible). LEO case: historical Starlink TLEs propagated with SGP4, every satellite above the mask treated as a hypothetical range-capable candidate, select n = 12 (mean 90.3 visible). The paper states the LEO cases are hypothetical geometry-layer tests and do not represent operational Starlink availability.
- **Baselines:** exhaustive/best-found GDOP reference, Sherman-Morrison GDOP greedy (SM-GDOP) and a power-series-expansion variant (SF-PSE), all sharing the same maximum-volume four-satellite seed; timing includes table construction for the shared initialisation.
- **Findings (qualitative, from Fig. 4 and text):** for GNSS the uncached selector closely tracks the optimal reference with runtime comparable to the baselines, and longer cache intervals bring negligible GDOP degradation. For dense LEO geometry the cache is more sensitive: the paper says a moderate refresh period is needed to avoid visible GDOP degradation because of faster geometric decorrelation. The paper gives no single headline speed-up number in the text; results are shown as a runtime-versus-GDOP frontier.
- **Scope limits:** common-clock pseudorange only; uncorrected opportunistic LEO signals with timing, ephemeris, beam-bias or frequency-drift uncertainty, and Doppler-based observables, are outside the model. Future work named: measurement-weighted selection and adaptive refresh policies.

## Key technical points (ZH)

- **公式化：** GDOP^2 = K(S)/D(S)，其中 D(S) = det(H^T H) = 36 W(S)，W(S) 为 S 中所有四卫星子集的四面体体积平方之和；作者将 W(S) 视为加权 4-均匀超图分数（加权最稠密子超图问题）。文中指出，在超出四个测量的情形下，体积最大化一般并非 GDOP 的代理，并以 D(S) 作为代理量，在其测试中它与精确 GDOP 参考结果非常接近。
- **成本模型：** 不缓存时每历元耗时为建表加贪心扩展；缓存时每历元成本把建表开销摊到 f_e x T_refresh 个历元上（文中示例：10 Hz 与 100 s 对应每个缓存周期 10^3 个历元）。权重表规模随二项式系数（N 选 4）增长，因此内存随候选池大小增长。
- **实验设置（仿真）：** 接收机位于 KAUST/Thuwal（北纬 22.31 度、东经 39.10 度），高度角截止 15 度。GNSS 场景：用广播星历得到的 GPS、Galileo 和 BeiDou，选 n = 10（平均可见 27.7 颗）。LEO 场景：用 SGP4 传播历史 Starlink TLE，把高于截止角的每颗卫星视为假设的可测距候选，选 n = 12（平均可见 90.3 颗）。论文声明 LEO 情形为假设的几何层测试，不代表 Starlink 的实际运营可用性。
- **基线：** 穷举/已知最佳的 GDOP 参考、Sherman-Morrison GDOP 贪心（SM-GDOP）和幂级数展开变体（SF-PSE），均使用同一个体积最大的四卫星种子；计时包含共同初始化所需的建表。
- **结论（定性，来自图 4 与正文）：** 对 GNSS，不缓存的选择器与最优参考非常接近，运行时间与基线相当，较长的缓存间隔带来的 GDOP 劣化可以忽略。对密集的 LEO 几何，缓存更敏感：文中称由于几何去相关更快，需要适中的刷新周期才能避免明显的 GDOP 劣化。正文没有给出单一的加速倍数，结果以运行时间对 GDOP 的前沿曲线给出。
- **适用范围：** 仅限共钟差伪距模型；存在定时、星历、波束偏差或频率漂移不确定性的非协作 LEO 信号以及基于多普勒的观测量不在模型内。文中提到的后续工作包括测量加权选择与自适应刷新策略。

## Why it matters / what's new (EN)

This extends the KB's satellite-positioning coverage (SSB-based LEO positioning, GNSS interference and integrity entries) with a receiver-side computation question: how to choose measurements cheaply when many satellites are visible. The GNSS-only and LEO-only cases are evaluated separately; a combined GNSS and LEO pool is not tested. The contribution is an algebraic identity plus a caching scheme, evaluated by simulation on geometry only; there are no signal-level measurements and no real range-capable LEO service. The paper's own conclusion is that cache refresh must be constellation-aware, with LEO needing shorter intervals than GNSS.

## Why it matters / what's new (ZH)

本条扩展了知识库中的卫星定位内容（基于 SSB 的低轨定位、GNSS 干扰与完好性条目），关注接收机侧的计算问题：在可见卫星很多时，如何以较低代价选择测量。仅 GNSS 与仅低轨两种情形分别评估，未测试 GNSS 与低轨的合并候选池。其贡献是一个代数恒等式加缓存方案，仅在几何层面做了仿真评估，没有信号级测量，也没有真实的可测距低轨服务。论文自己的结论是缓存刷新必须感知星座特性，低轨需要比 GNSS 更短的刷新间隔。

## Images

None.
