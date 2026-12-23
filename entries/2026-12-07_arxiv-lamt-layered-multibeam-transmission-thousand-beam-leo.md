---
id: 2026-12-07_arxiv-lamt-layered-multibeam-transmission-thousand-beam-leo
date_published: 2026-12-03
date_found: 2026-12-07
type: academic-paper
technology: satellite
title_en: "LaMT: Layered Multibeam Transmission for Thousand-Beam LEO Satellite Communications"
title_zh: "LaMT：面向千波束低轨卫星通信的分层多波束传输"
url: "https://arxiv.org/abs/2612.04805"
source_quality: full
topics: [LEO, multibeam, precoding, zero-forcing, DFT codebook, statistical CSI, Earth-fixed beams, onboard processing]
topic_primary: leo-constellations
topics_secondary: [ntn]
novelty_score: 3
cover: "https://arxiv.org/html/2612.04805v1/lamt_system_overview.png"
cover_kind: figure
---

## Summary (EN)

Yafei Wang, Wenjin Wang, Yiming Zhu (Southeast University and Purple Mountain Laboratories), Zhen Gao (Beijing Institute of Technology), Zhili Sun (University of Surrey), Xiaofan Xu (Shanghai Satellite Network Research Institute), Rui Ding (China Satellite Network Group), and Vu Nguyen Ha, Symeon Chatzinotas and Bjorn Ottersten (University of Luxembourg, SnT) address multiuser transmission for thousand-beam LEO (TBLEO) satellites. The satellite moves while its beams stay fixed on the Earth, so precoding must track the moving geometry and suppress interference, and doing this with full antenna-domain precoding is costly in onboard processing and in frequent weight updates.

LaMT factors the precoder into three layers: (L1) a fixed oversampled 2-D DFT codebook, (L2) sparse position-beam synthesis in which each Earth-fixed position is built from at most a small number of codebook beams (a kernel-weighted method with an exponential-of-semicircle window, compared with a projection-based alternative), and (L3) groupwise zero-forcing (gZF) or regularized ZF (gRZF), with protected users outside the group included. L2 and L3 run on different timescales, and between full L3 updates the weights are reused with a first-order response correction. The design uses statistical CSI only (user and beam directions, Rician fading).

## Summary (ZH)

东南大学与紫金山实验室的 Yafei Wang、Wenjin Wang、Yiming Zhu，北京理工大学的 Zhen Gao，萨里大学的 Zhili Sun，上海卫星网络研究院的 Xiaofan Xu，中国卫星网络集团的 Rui Ding，以及卢森堡大学 SnT 的 Vu Nguyen Ha、Symeon Chatzinotas 和 Bjorn Ottersten 研究千波束低轨（TBLEO）卫星的多用户传输。卫星在运动而波束固定在地面上，预编码必须跟踪不断变化的几何关系并抑制干扰；采用完整的天线域预编码，在星上处理和频繁更新权值方面代价很高。

LaMT 将预编码器分解为三层：（L1）固定的过采样二维 DFT 码本；（L2）稀疏位置-波束合成，每个地面固定位置由少量码本波束构成（采用基于 exponential-of-semicircle 窗的核加权方法，并与基于投影的方法比较）；（L3）分组迫零（gZF）或正则化迫零（gRZF），并把组外的受保护用户纳入考虑。L2 与 L3 运行在不同时间尺度上，两次完整 L3 更新之间复用权值并施加一阶响应修正。设计仅使用统计 CSI（用户与波束方向、莱斯衰落）。

## Key technical points (EN)

- **Theory:** Proposition 1 bounds the expected sum spectral-efficiency (SE) difference between designs, separating a spatial weight-energy effect from an SNR effect; Proposition 2 decomposes the loss from L3 weight reuse into a desired-signal part and an interference part.
- **Algorithms:** Algorithm 1 is the static design (grouping, position selection, sparse synthesis, groupwise precoding); Algorithm 2 is the dynamic design with L2 updated every Delta2 and L3 every Delta3 = m x Delta2.
- **Simulation setup:** 600 km circular equatorial orbit, 2 GHz carrier, 64 x 64 nadir-facing array at half-wavelength spacing, K = B = 1024 users and positions (minimum elevation 30 degrees), Rician factor 20 dB, 35 dBm total power per resource, 30 kHz noise bandwidth, 7 dB noise figure, 50 user layouts. Runtimes were measured in Python on a four-processor Xeon server with linear algebra limited to four threads.
- **Baselines:** antenna-domain ZF/RZF (AD-ZF/RZF), joint precoding over K user-centric DFT beams (BS-ZF/RZF) and groupwise BS-gZF/gRZF.
- **Headline numbers:** static LaMT-gZF reaches 92.6% of AD-ZF average sum SE with 2.84% of the per-symbol equivalent complex multiplications and 9.91% of the precoder design time. Dynamic LaMT-gZF (L2 tracking every 0.2 s, L3 recomputation every 0.8 s) reaches 92.0% of AD-ZF with 20 ms updates, using 0.253% of that baseline's cumulative update time and 0.023% of its cumulative equivalent complex multiplications for updates.
- **Reuse:** extending the L3 period from 0.8 s to 3.2 s lowers sum SE; correcting every 0.8 s recovers about 72% of that loss for 2.85% more cumulative update time than direct reuse. Recomputing L3 every 0.8 s adds 5.4% time-averaged sum SE over L2 tracking alone.
- **Synthesis comparison:** after 0.8 s of reuse the gap is 604 bit/s/Hz for projection-based and 52.7 bit/s/Hz for kernel-weighted synthesis, more than 95% of each caused by residual inter-user interference.
- **Hardware (qualitative, Section VI):** a shared 2-D IFFT, an optional RF implementation of L1 via a Butler-style feed network, and double-buffering so transmission continues during weight updates.
- **Evidence:** simulation only.

## Key technical points (ZH)

- **理论：** 命题 1 给出设计间期望和频谱效率（SE）差的界，把空间权值能量效应与信噪比效应分开；命题 2 将 L3 权值复用造成的损失分解为有用信号部分和干扰部分。
- **算法：** 算法 1 为静态设计（分组、位置选择、稀疏合成、分组预编码）；算法 2 为动态设计，L2 每 Delta2 更新、L3 每 Delta3 = m x Delta2 更新。
- **仿真设置：** 600 km 圆形赤道轨道，2 GHz 载频，64 x 64 星下点朝向阵列、半波长间距，K = B = 1024 个用户与位置（最低仰角 30 度），莱斯因子 20 dB，每资源总功率 35 dBm，噪声带宽 30 kHz，噪声系数 7 dB，50 种用户布局。运行时间以 Python 在四路 Xeon 服务器上测得，线性代数库限制为四线程。
- **基线：** 天线域 ZF/RZF（AD-ZF/RZF）、在 K 个以用户为中心的 DFT 波束上联合预编码（BS-ZF/RZF）以及分组 BS-gZF/gRZF。
- **主要数字：** 静态 LaMT-gZF 达到 AD-ZF 平均和频谱效率的 92.6%，每符号等效复数乘法仅为其 2.84%，预编码器设计时间为 9.91%。动态 LaMT-gZF（L2 每 0.2 s 跟踪、L3 每 0.8 s 重算）达到 20 ms 更新的 AD-ZF 的 92.0%，累计更新时间仅为该基线的 0.253%，更新所需的累计等效复数乘法为其 0.023%。
- **复用：** 将 L3 周期从 0.8 s 延长到 3.2 s 会降低和频谱效率；每 0.8 s 修正可挽回约 72% 的损失，累计更新时间比直接复用仅多 2.85%。每 0.8 s 重算 L3 相比只做 L2 跟踪使时间平均和频谱效率提高 5.4%。
- **合成方法比较：** 复用 0.8 s 后，基于投影的合成差距为 604 bit/s/Hz，核加权合成为 52.7 bit/s/Hz，两者均有超过 95% 来自残余用户间干扰。
- **硬件（定性，第六节）：** 共享二维 IFFT，可选用 Butler 式馈电网络在射频侧实现 L1，并采用双缓冲使权值更新期间传输不中断。
- **证据：** 仅为仿真。

## Why it matters / what's new (EN)

Earlier KB LEO beam entries cover beam hopping, beam pointing and handover; this one is about the onboard precoding cost of serving a thousand Earth-fixed beams at once. It splits the work into a fixed codebook layer, a position-synthesis layer and a groupwise precoding layer, and makes the sum-SE versus processing-cost trade explicit with stated percentages against antenna-domain ZF. The authors include affiliations at the China Satellite Network Group and the Shanghai Satellite Network Research Institute, but the paper does not tie the design to a named constellation. All numbers are from simulation with statistical CSI, and the hardware section is qualitative.

## Why it matters / what's new (ZH)

知识库中此前的低轨波束条目涉及波束跳变、波束指向和切换；本条关注同时服务一千个地面固定波束时的星上预编码代价。它把工作拆成固定码本层、位置合成层和分组预编码层，并以相对天线域 ZF 的百分比明确了和频谱效率与处理开销的取舍。作者中有中国卫星网络集团与上海卫星网络研究院的人员，但论文并未把设计与具体星座挂钩。所有数字来自基于统计 CSI 的仿真，硬件部分为定性描述。

## Images

None.
