---
id: 2026-12-04_arxiv-movable-antenna-fdd-pmi-codebook-type-ii-extension-3gpp
date_published: 2026-11-30
date_found: 2026-12-04
type: academic-paper
technology: cellular
title_en: "Movable Antennas in FDD MIMO Systems: PMI Codebook Design Toward 3GPP Standardization"
title_zh: "FDD MIMO 系统中的可移动天线：面向 3GPP 标准化的 PMI 码本设计"
url: "https://arxiv.org/abs/2612.00428"
source_quality: full
topics: [movable antenna, PMI, Type II codebook, FDD, limited feedback, DP-QPMA, simultaneous orthogonal matching pursuit]
topic_primary: cellular-massive-mimo
topics_secondary: [5g-nr, 6g-vision]
novelty_score: 3
cover: "https://arxiv.org/html/2612.00428v2/FPAbeam.png"
cover_kind: figure
---

## Summary (EN)

The paper (Boyu Ning, Changhao Liu, Zheng Lin, Weidong Mei and Emil Bjornson; arXiv cs.IT, submitted 30 Nov 2026) addresses downlink beamforming with movable antennas (MAs) in FDD systems, where the user equipment feeds back a precoding matrix indicator (PMI) selected from a codebook known to both sides. The standardized 5G NR Type II codebooks are tailored to fixed-position antenna (FPA) arrays and cannot be reused directly when antennas move, because the codebook also has to indicate the antenna positions. The authors extend the legacy Type II codebook into a design that, in their words, may be integrated into future versions of the 3GPP standard.

The design starts from a dual-polarized planar quad-position MA (DP-QPMA) architecture in which each dual-polarized antenna pair can occupy one of four positions separated by half a wavelength along each Cartesian axis, enabling low-overhead position indication. The authors show that the legacy codebook's beam bases and angle sampling are no longer valid for MA arrays and propose a correction, then give three standard-compliant position indication schemes (bitmap, Cartesian and partial-selection indicators), each trading positioning flexibility against feedback overhead. For the UE-side computation of the PMI parameters they replace high-complexity joint optimisation with three stages: dual-polarization simultaneous orthogonal matching pursuit (DP-SOMP) for beam support, coordinate-ascent optimisation of antenna positions under an equal-power objective simplification, and combination-coefficient computation using an equivalent-channel reformulation.

In simulations with a 128-antenna DP-QPMA base station (N1 = N2 = 8), four fixed UE receive antennas, L = 6 channel paths, 4096 candidate beams (oversampling 4 x 4), four selected beams and 8-PSK coefficient quantisation, averaged over 1000 channel realisations, the MA codebook achieves a higher rate than the FPA-oriented legacy codebook, with the gain growing with SNR (evaluated from -20 to 20 dB); one coordinate-ascent iteration already gives a substantial improvement and about five iterations saturate it. A gap to the codebook-unconstrained upper bound remains because of the restricted beam basis and coefficient quantisation.

## Summary (ZH)

论文（Boyu Ning、Changhao Liu、Zheng Lin、Weidong Mei、Emil Bjornson；arXiv cs.IT，2026 年 11 月 30 日提交）研究 FDD 系统中可移动天线（MA）的下行波束赋形：用户设备从收发双方已知的码本中选择预编码矩阵指示（PMI）并反馈。5G NR 标准化的 Type II 码本是为固定位置天线（FPA）阵列设计的，天线可移动时无法直接复用，因为码本还需要指示天线位置。作者把现有 Type II 码本扩展为一种按其说法可集成到未来 3GPP 标准版本中的设计。

该设计从双极化平面四位置可移动天线（DP-QPMA）架构出发：每个双极化天线对可在沿笛卡尔各轴相隔半个波长的四个位置之一，从而实现低开销的位置指示。作者表明，原码本的波束基和角度采样对 MA 阵列不再有效并提出修正，随后给出三种符合标准的位置指示方案（位图、笛卡尔和部分选择指示），分别在定位灵活性与反馈开销之间折中。对于 UE 侧 PMI 参数的计算，用三个阶段取代高复杂度的联合优化：用双极化同时正交匹配追踪（DP-SOMP）确定波束支撑集，在等功率目标简化下用坐标上升法优化天线位置，再通过等效信道重构计算组合系数。

仿真采用 128 天线的 DP-QPMA 基站（N1 = N2 = 8）、4 个固定的 UE 接收天线、L = 6 条信道路径、4096 个候选波束（过采样 4 x 4）、选取 4 个波束、系数 8-PSK 量化，对 1000 次信道实现取平均：MA 码本的速率高于面向 FPA 的原码本，且增益随信噪比（评估范围 -20 至 20 dB）增大；一次坐标上升迭代即带来明显提升，约五次迭代后饱和。由于码本限制了波束基且系数需量化，与不受码本约束的上界之间仍有差距。

## Key technical points (EN)

- Problem setting: element-wise quantisation of the precoding matrix is impractical in FDD, so the NR Type II framework reports a limited set of parameters (beam indices, amplitude and phase coefficients). For MAs the report must also convey positions, hence a codebook that jointly encodes precoding and positioning while staying compatible with the legacy Type II structure.
- The paper notes that an FPA array with half-wavelength spacing filling the whole aperture attains the performance upper bound; MAs are motivated by the case where filling the aperture with elements is unaffordable, so a limited number of elements move within a designated region.
- Three position indicators: bitmap, Cartesian and partial-selection, each with a different trade-off between positioning flexibility and feedback overhead.
- UE computation: DP-SOMP for beam support, coordinate ascent for positions (objective under equal power allocation; the paper reports the gap between equal-power and water-filling objectives is small, and smaller than for FPA), then combination coefficients.
- Evaluation is simulation-only: 3GPP-style PMI feedback structure with a field-response channel model; the paper states a performance gap to the codebook-unconstrained upper bound remains, and that the gain over FPA increases with the number of transmit antennas (32 to 288 antennas evaluated at 10 dB SNR) while the gain per added antenna diminishes.

## Key technical points (ZH)

- 问题设定：FDD 下对预编码矩阵逐元素量化不现实，因此 NR 的 Type II 框架只上报有限的一组参数（波束索引、幅度和相位系数）。对于 MA，上报还必须携带位置信息，因此需要一种既联合编码预编码与定位、又与原 Type II 结构兼容的码本。
- 论文指出，半波长间距且铺满整个孔径的 FPA 阵列可达到性能上界；MA 的动机在于铺满孔径的天线单元成本过高，于是在指定区域内移动有限数量的单元。
- 三种位置指示方式：位图、笛卡尔和部分选择，各自在定位灵活性与反馈开销之间取不同折中。
- UE 侧计算：用 DP-SOMP 确定波束支撑集，用坐标上升法优化位置（目标函数基于等功率分配；论文报告等功率与注水目标之间的差距很小，且小于 FPA 情形），随后计算组合系数。
- 评估仅为仿真：采用 3GPP 风格的 PMI 反馈结构和场响应信道模型；论文称与不受码本约束的上界之间仍有差距，且相对 FPA 的增益随发射天线数增加而增大（在 10 dB 信噪比下评估 32 至 288 根天线），但每增加一根天线的收益递减。

## Why it matters / what's new (EN)

According to the paper, most movable-antenna studies assume the transmitter has instantaneous or statistical CSI and jointly optimise positions and precoding without the limited-feedback constraint of 3GPP protocols, and the few that relax this mostly consider TDD, whereas a large share of practical cellular spectrum is FDD. This work contributes a Type II-compatible PMI codebook for MA arrays with explicit position indication and a lower-complexity UE-side procedure. The results are simulation-based and the proposal has not been submitted to or adopted by 3GPP as far as the paper states.

## Why it matters / what's new (ZH)

按论文所述，大多数可移动天线研究假定发射端拥有瞬时或统计信道状态信息，并在不考虑 3GPP 协议有限反馈约束的情况下联合优化位置与预编码，少数放宽该假设的工作也主要针对 TDD，而实际蜂窝频谱中有相当大部分是 FDD。本文贡献了面向 MA 阵列、兼容 Type II 且带显式位置指示的 PMI 码本，以及复杂度更低的 UE 侧计算流程。结果基于仿真，论文并未表明该方案已提交 3GPP 或被其采纳。

## Images

None.
