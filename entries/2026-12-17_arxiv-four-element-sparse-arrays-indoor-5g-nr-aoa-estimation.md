---
id: 2026-12-17_arxiv-four-element-sparse-arrays-indoor-5g-nr-aoa-estimation
date_published: 2026-12-15
date_found: 2026-12-17
technology: cellular
type: academic-paper
title_en: "Four-Element Sparse Arrays for Indoor 5G NR AoA Estimation"
title_zh: "面向室内 5G NR 到达角估计的四阵元稀疏阵列"
url: "https://arxiv.org/abs/2612.24547"
source_quality: full
topics: [5G NR, uplink AoA, SRS, sparse arrays, coprime array, minimum-redundancy array, indoor positioning, ray tracing, Sionna RT, private 5G]
topic_primary: 5g-nr
topics_secondary: [cellular-massive-mimo]
novelty_score: 3
---

## Summary (EN)

This paper (arXiv 2612.24547, submitted 15 Dec 2026; supported by Silicon Austria Labs' University SAL Labs initiative and COST Action CA22104) looks at uplink angle-of-arrival (AoA) estimation for 5G NR indoor positioning in private industrial networks. The authors note that AoA needs phase coherence only within one radio unit, whereas time-difference-of-arrival needs nanosecond synchronization between gNBs, but that typical indoor radio units have only four receive chains, which limits array aperture and angular resolution. Sparse arrays enlarge the aperture at the same hardware cost, though they are more sensitive to strong multipath.

They compare a four-antenna uniform linear array (ULA), a coprime array and a minimum-redundancy array (MRA) with a seven-antenna ULA of the same aperture as the MRA, using standard-compliant 5G NR sounding reference signal (SRS) channel estimates from three ray-traced indoor environments. Estimation uses Bartlett beamforming (BL) with and without first selecting the line-of-sight (LoS) bin in the time domain, which they call first-arrival-path Bartlett beamforming (FAPBL). The simulator is a 3GPP-compliant NR link-level simulator in MATLAB and Python coupled with the Sionna RT ray tracer, in band n78, with the SRS occupying 216 of the 217 resource blocks on every second subcarrier.

The authors report that with BL the MRA halves the median error of the four-antenna ULA and approaches the seven-antenna ULA, while neither sparse array significantly changes the share of errors above 15 degrees. FAPBL reduces those large errors for every layout when the strongest non-line-of-sight path can be separated in time from the LoS path; paths inside the LoS bin remain the main error source. In a two-site localization example, the four-antenna ULA with BL gives a median / 90th-percentile error of 1.36 m / 11.1 m, which falls to 0.65 m / 4.38 m with LoS-bin selection and to 0.36 m / 2.44 m with the MRA's larger aperture, without extra antenna elements or receive chains.

## Summary (ZH)

本文（arXiv 2612.24547，2026 年 12 月 15 日提交；由 Silicon Austria Labs 的 University SAL Labs 计划和 COST Action CA22104 资助）研究私有工业网络中用于 5G NR 室内定位的上行到达角（AoA）估计。作者指出，AoA 只需要单个射频单元内的相位相干，而到达时间差需要 gNB 之间纳秒级同步，但典型室内射频单元只有四条接收链，限制了阵列孔径和角度分辨率。稀疏阵列可在相同硬件成本下扩大孔径，但对强多径更敏感。

他们比较了四天线均匀线阵（ULA）、互质阵列和最小冗余阵列（MRA），并以一个与 MRA 孔径相同的七天线 ULA 作为对照，使用来自三个射线追踪室内环境、符合标准的 5G NR 探测参考信号（SRS）信道估计。估计采用 Bartlett 波束形成（BL），分为是否先在时域选取视距（LoS）区间两种，后者作者称为首达径 Bartlett 波束形成（FAPBL）。仿真器是 MATLAB 与 Python 中符合 3GPP 的 NR 链路级仿真器，与 Sionna RT 射线追踪器耦合，工作在 n78 频段，SRS 占用 217 个资源块中的 216 个、每隔一个子载波。

作者报告：使用 BL 时，MRA 将四天线 ULA 的中位误差减半并接近七天线 ULA，但两种稀疏阵列都没有显著改变超过 15 度的误差占比。当最强的非视距路径能在时间上与 LoS 路径分开时，FAPBL 对每种布局都减少了这类大误差；落在 LoS 区间内的路径仍是主要误差来源。在一个双站点定位示例中，四天线 ULA 加 BL 的中位 / 第 90 百分位误差为 1.36 m / 11.1 m，选取 LoS 区间后降至 0.65 m / 4.38 m，换用 MRA 的更大孔径后降至 0.36 m / 2.44 m，且无需增加天线阵元或接收链。

## Key technical points (EN)

- Layouts compared: four-antenna ULA, coprime array and MRA, against a seven-antenna ULA with the MRA's aperture.
- Method: Bartlett beamforming on SRS channel estimates, with and without first-arrival-path (LoS-bin) selection in the time domain.
- Simulation setup: MATLAB 5G Toolbox / Python link-level simulator plus Sionna RT 2.0.1, up to five interactions per path (specular reflections, refractions, at most one edge diffraction), patch-antenna gNB elements following 3GPP TR 38.901, band n78.
- Results (simulation): MRA halves the ULA's median AoA error with BL; large errors (above 15 degrees) are unchanged by sparse arrays; FAPBL cuts them when the strongest NLoS path is outside the LoS bin; two-site median / 90th-percentile position error 1.36 m / 11.1 m (ULA, BL), 0.65 m / 4.38 m (ULA, FAPBL), 0.36 m / 2.44 m (MRA).
- Stated limits: phase noise, mutual coupling and gain / phase mismatch between receive chains are not modeled; the authors plan measurements in the OIC LIT Factory.

## Key technical points (ZH)

- 比较的布局：四天线 ULA、互质阵列和 MRA，对照为与 MRA 孔径相同的七天线 ULA。
- 方法：对 SRS 信道估计做 Bartlett 波束形成，分为是否先在时域选取首达径（LoS 区间）两种。
- 仿真设置：MATLAB 5G Toolbox / Python 链路级仿真器加 Sionna RT 2.0.1，每条路径最多五次交互（镜面反射、折射，最多一次边缘绕射），gNB 阵元按 3GPP TR 38.901 建模为贴片天线，n78 频段。
- 结果（仿真）：使用 BL 时 MRA 将 ULA 的中位 AoA 误差减半；稀疏阵列不改变大于 15 度的大误差占比；当最强 NLoS 路径位于 LoS 区间之外时，FAPBL 可减少这些大误差；双站点中位 / 第 90 百分位定位误差：ULA+BL 为 1.36 m / 11.1 m，ULA+FAPBL 为 0.65 m / 4.38 m，MRA 为 0.36 m / 2.44 m。
- 声明的局限：未建模相位噪声、互耦以及各接收链之间的增益 / 相位失配；作者计划在 OIC LIT Factory 中进行实测。

## Why it matters / what's new (EN)

The KB has several 5G NR positioning entries (PRS-based sensing and ISAC, UL-TDoA with a ray-traced digital twin, NRPPa telemetry compression). This one concerns the uplink SRS and the antenna layout of a four-chain indoor radio unit: it quantifies, in simulation only, how much of a larger aperture a sparse array recovers and where time-domain LoS selection helps. The conclusions rest on three ray-traced environments without hardware impairments.

## Why it matters / what's new (ZH)

知识库已有若干 5G NR 定位条目（基于 PRS 的感知与 ISAC、结合射线追踪数字孪生的上行 TDoA、NRPPa 遥测压缩）。本文关注上行 SRS 以及四接收链室内射频单元的天线布局：仅通过仿真量化了稀疏阵列能恢复多少更大孔径带来的增益，以及时域 LoS 选取在哪些情形下有帮助。结论建立在三个未含硬件非理想性的射线追踪环境之上。

## Images

None.
