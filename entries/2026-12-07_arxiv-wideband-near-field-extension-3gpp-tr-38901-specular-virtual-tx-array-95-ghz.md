---
id: 2026-12-07_arxiv-wideband-near-field-extension-3gpp-tr-38901-specular-virtual-tx-array-95-ghz
date_published: 2026-12-03
date_found: 2026-12-07
type: academic-paper
technology: cellular
title_en: "Propagation-Mechanism-Dependent Wideband Near-Field Extension of the 3GPP Geometry-Based Stochastic Channel Model"
title_zh: "按传播机制区分的 3GPP 几何随机信道模型宽带近场扩展"
url: "https://arxiv.org/abs/2612.05750"
source_quality: full
topics: [TR 38.901, near-field, spherical wave, wavefront curvature, specular reflection, virtual array, sub-THz, XL-MIMO, channel model, Release 19]
topic_primary: 6g-vision
topics_secondary: [cellular-massive-mimo]
novelty_score: 3
cover: "https://arxiv.org/html/2612.05750v1/ETSI_TAP/Fig01_ImagePrinciple.png"
cover_kind: figure
---

## Summary (EN)

The paper (Shrayan Das and Pekka Kyösti, Centre for Wireless Communications, University of Oulu, Kyösti also with Keysight Technologies Finland; Tommaso Zugno and Mate Boban, Huawei Heisenberg Research Center, Munich; arXiv eess.SP, submitted 3 Dec 2026) revisits how the 3GPP geometry-based stochastic channel model, TR 38.901 Release 19, handles near-field propagation over wide bands. Clause 7.6.13 corrects wavefront curvature at the carrier frequency, separately for the transmit and receive arrays, so the antenna-pair delay is the sum of a Tx-only and an Rx-only term. The paper argues this is exact only for some propagation mechanisms: for scattering at a fixed point the two length changes do add, but in specular reflection from an extended surface the reflection point moves with either element, so the path length depends jointly on both element positions, a joint term separate terminal corrections cannot reproduce.

The proposed extension assigns each ray an antenna-pair delay by mechanism: exact element-pair distances for line-of-sight rays, the Release 19 effective curvature radii for scattered rays, and a virtual transmit array for specular rays, built from the Release 19 delay and the departure and arrival directions alone. The paper shows that this virtual array reproduces the delay, both directions and the curvature at each terminal exactly for any number of reflections, with only the joint transmit-receive term depending on the image orientation (roll and handedness), which the far-field parameters do not fix and which the construction sets by a fixed half-turn convention. A single antenna-pair delay sets both the carrier phase and its variation across the band, which links the plane-wave wideband procedure of Clause 7.6.2.1 to the spherical-wave geometry of Clause 7.6.13. The paper also derives a bound that holds for every image orientation and gives a sufficient condition for a phase tolerance over the band.

Results are analytical plus simulation. For one reflection between parallel 128-element half-wavelength arrays at 90 GHz, the best additive-delay model leaves an RMS delay error of 1.049 ps, falling to near zero for orthogonal array axes. In a 95 GHz urban-microcell non-line-of-sight uplink with eight users, 4096 base-station elements and 112 elements per user, a combiner designed from the Release 19 corrections loses on average 2.414 bit/s/Hz of sum spectral efficiency over 2 GHz at a common 10 dB SNR and 5.064 bit/s/Hz under an aperture-scaled SNR, relative to the matched combiner (2.321 bit/s/Hz with a uniformly random image roll under the aperture-scaled setting). Both combiners are evaluated on the proposed channel, so the paper stresses that the figure is a receiver-model mismatch loss, not a capacity gain.

## Summary (ZH)

论文（Shrayan Das 和 Pekka Kyösti，奥卢大学无线通信中心，Kyösti 同时任职于 Keysight Technologies Finland；Tommaso Zugno 和 Mate Boban，华为慕尼黑 Heisenberg 研究中心；arXiv eess.SP，2026 年 12 月 3 日提交）重新审视 3GPP 几何随机信道模型 TR 38.901 Release 19 如何处理宽带近场传播。第 7.6.13 条在载频上对发射阵列和接收阵列分别修正波前曲率，因此天线对时延等于仅与发射端相关的项加仅与接收端相关的项。论文认为这仅对部分传播机制成立：对固定点散射，两段长度变化确实可相加；但对来自扩展表面的镜面反射，反射点会随任一阵元移动，路径长度同时依赖两个阵元的位置，这一联合项无法由分别的终端修正复现。

所提扩展按机制给每条射线分配天线对时延：视距射线用精确的阵元对距离，散射射线沿用 Release 19 的有效曲率半径，镜面射线用仅由 Release 19 时延及出发/到达方向构造的虚拟发射阵列。论文证明，对任意反射次数，该虚拟阵列都能精确复现时延、两端方向以及各终端处的曲率，只有发射-接收联合项依赖镜像的取向（滚转角与手性），而远场参数并不确定该取向，构造中以固定的半圈旋转约定设定。单一的天线对时延同时决定载波相位及其在带内的变化，从而把第 7.6.2.1 条的平面波宽带流程与第 7.6.13 条的球面波几何衔接起来。论文还推导了对所有镜像取向都成立的界，并给出带内相位容差的充分条件。

结果为解析加仿真。对 90 GHz 下两个平行的 128 阵元半波长间距阵列之间的一次反射，最佳加性时延模型残留 1.049 ps 的 RMS 时延误差，阵列轴正交时降至接近零。在 95 GHz、8 用户、基站 4096 阵元、每用户 112 阵元的城市微小区非视距上行中，基于 Release 19 修正设计的合并器相对匹配合并器，在 2 GHz 带宽上的平均和频谱效率损失为：公共 10 dB 信噪比下 2.414 bit/s/Hz，孔径缩放信噪比下 5.064 bit/s/Hz（孔径缩放设置下镜像滚转角均匀随机时为 2.321 bit/s/Hz）。两种合并器均在所提信道上评估，因此论文强调该数字是接收机模型失配损失，而非容量增益。

## Key technical points (EN)

- Ray classification: the strongest NLoS clusters (one representative ray per cluster, count taken from Table 7.6-13-1 of TR 38.901) are treated as specular, and the remaining rays as scattered. The paper notes this assignment by power is a modelling assumption, since Release 19 does not label rays by propagation mechanism.
- Separability result: the additive Tx-plus-Rx form is exact for fixed-point scattering, but generally not for specular paths between extended arrays, even when both curvature radii equal the full path length. The joint term is proportional to the inner product of the transverse Tx and Rx displacements, grows with both apertures, shrinks with path length, and for uniform linear arrays scales with the cosine of the angle between the array axes.
- Bound: the additive approximation is accurate when the product of the two half-apertures divided by the path length is small compared with the wavelength at the upper band edge. In the 95 GHz example, a mismatch loss above 0.1 bit/s/Hz appeared once this bound approached half a wavelength.
- Release 19 reading: the paper evaluates two implementations of the standard's combination of Clauses 7.6.2.1 and 7.6.13, a delay reference and a carrier-fixed variant; with one UE element the carrier-fixed variant loses 1.221 and 0.543 bit/s/Hz over 2 GHz at the two SNR settings, while with 112 UE elements the two differ by under 0.02 bit/s/Hz over 2 GHz.
- Orientation caveat: the half-turn orientation is exact for a right-angle corner; in other examined arrangements its RMS value was reproduced to within 1.2%, but its sign and pattern are not in general. The paper reports the multiuser results as insensitive to the sign. A specular ray costs about as much to compute as a LoS ray.

## Key technical points (ZH)

- 射线分类：最强的若干 NLoS 簇（每簇一条代表射线，数量取自 TR 38.901 表 7.6-13-1）按镜面射线处理，其余按散射射线处理。论文指出这种按功率划分是建模假设，因为 Release 19 并未按传播机制给射线贴标签。
- 可分离性结论：发射项加接收项的加性形式对固定点散射是精确的，但对扩展阵列之间的镜面路径一般不成立，即使两个曲率半径都取全路径长度。联合项正比于横向发射位移与接收位移的内积，随两个孔径增大而增大，随路径长度增加而减小，对均匀线阵则与两阵列轴夹角的余弦成比例。
- 界：当两个半孔径之积除以路径长度远小于上边带频率处的波长时，加性近似是准确的。在 95 GHz 示例中，当该界接近半个波长时，失配损失超过 0.1 bit/s/Hz。
- 对 Release 19 的解读：论文评估了标准中第 7.6.2.1 条与第 7.6.13 条组合方式的两种实现，即时延参考和仅载波修正的变体；单个 UE 阵元时，仅载波修正变体在 2 GHz 上于两种信噪比设置下分别损失 1.221 和 0.543 bit/s/Hz，而 112 个 UE 阵元时两者在 2 GHz 上相差不足 0.02 bit/s/Hz。
- 取向的限定：半圈取向对直角拐角是精确的；在其他检视的布置中其 RMS 值复现到 1.2% 以内，但其符号和图样一般无法复现。论文称多用户结果对符号不敏感。一条镜面射线的计算量与一条 LoS 射线相当。

## Why it matters / what's new (EN)

The paper's contribution is a mechanism-aware way to combine the existing Release 19 wideband and near-field clauses without needing reflector geometry or sampled curvature radii for specular rays, plus a quantification of when the standard's separate terminal corrections fall short for electrically large arrays at sub-THz frequencies. It names related work that uses a virtual Tx array with the same fixed half-turn orientation and states that its validity for higher-order reflections had not been established; the paper establishes the exactness of delay, directions and curvature for any order and confines the unresolved freedom to the joint term. All results are model-based: ray parameters and gains come from the 3GPP model, the field responses are fixed isotropic scalars with full aperture visibility, the SNR settings are described as controlled normalisations rather than link budgets, and the 10 GHz-band results are extrapolations. There is no measurement validation in the reported results.

## Why it matters / what's new (ZH)

论文的贡献是提供一种感知传播机制的方式，把 Release 19 现有的宽带条款与近场条款结合起来，无需反射体几何或为镜面射线采样曲率半径，并量化了在亚太赫兹频段、电大尺寸阵列下标准的分终端修正何时会失效。论文指出已有工作使用了带有相同固定半圈取向的虚拟发射阵列，且其对高阶反射的有效性此前尚未确立；本文证明了任意阶数下时延、方向和曲率的精确性，并把尚未确定的自由度限定在联合项上。所有结果均基于模型：射线参数和增益来自 3GPP 模型，场响应为固定的各向同性标量且孔径完全可见，信噪比设置被描述为受控归一化而非链路预算，10 GHz 带宽的结果为外推。所报告的结果中没有实测验证。

## Images

None.
