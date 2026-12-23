---
id: 2026-12-09_arxiv-fr3-10ghz-full-chain-testbed-phased-array-beam-steering-16qam-ofdm-evm
date_published: 2026-12-07
date_found: 2026-12-09
type: academic-paper
technology: cellular
title_en: "Phased Array Antenna enabled Beamsteering in Full-Chain FR3 Testbed"
title_zh: "全链路 FR3 测试平台中基于相控阵天线的波束赋形"
url: "https://arxiv.org/abs/2612.10792"
source_quality: full
topics: [FR3, upper mid-band, 6G testbed, phased array, microstrip patch, beam steering, OFDM, EVM, WRC-27]
topic_primary: 6g-vision
topics_secondary: [cellular-spectrum]
novelty_score: 3
cover: "https://arxiv.org/html/2612.10792v1/PhasedArrayAntennaFarbicated.png"
cover_kind: figure
---

## Summary (EN)

The paper (Pratik Vadher, Omer Faruk Yurtseven and Haris Gacanin; arXiv eess.SP, submitted 7 Dec 2026; partly funded under the German BMFTR 6GEM+ Transfer Hub and GEM-X projects) reports an operational 10 GHz transmitter-receiver link in the upper mid-band (FR3, 7-24 GHz). The link combines commercial off-the-shelf frequency conversion and beamforming hardware with an in-house designed and fabricated microstrip patch array on Rogers RO3003: a 1x4 transmit array fed by a four-channel phase-shifting beamformer (2.8 degree phase resolution) and single-patch receive antennas. The baseband is an embedded OFDM software-defined radio developed in-house at the Chair for Distributed Signal Processing, RWTH Aachen, with a 3.0 GHz intermediate frequency and 100 MHz nominal bandwidth, up-converted to 10 GHz with a 7.0 GHz local oscillator.

The OFDM waveform uses a 122.88 Msps sampling rate, a 1024-point FFT with 240 kHz subcarrier spacing, 832 active subcarriers of which 106 are pilots, and 16-QAM. In the over-the-air test the transmitter and two receivers are 3 m apart in an indoor lab, with the receivers at about 0 and 40 degrees, and the beam is steered live between them. The measured RMS EVM is 9.5% at receiver 1 and 10% at receiver 2, which the paper compares with a 12.5% 3GPP limit for 16-QAM.

For the array the paper gives a simulated realised gain of 11.98 dBi at broadside and 10.85 dBi for a progressive phase of plus or minus 120 degrees (beam at about 34 degrees), a scan loss of 1.16 dB. The abstract quotes 12.06 and 10.90 dBi for a steer of about 40 degrees, so the two numbers in the paper differ slightly. Measured adjacent-element coupling at 10 GHz is -15.0 to -16.7 dB, against -18 dB simulated, and the worst-element active reflection coefficient is -11.8 dB measured at zero progressive phase.

## Summary (ZH)

论文（Pratik Vadher、Omer Faruk Yurtseven 和 Haris Gacanin；arXiv eess.SP，2026 年 12 月 7 日提交；部分由德国 BMFTR 的 6GEM+ Transfer Hub 和 GEM-X 项目资助）报告了一条工作在上中频段（FR3，7-24 GHz）10 GHz 的收发链路。该链路将商用现成的变频与波束赋形硬件，与自行设计制造的 Rogers RO3003 微带贴片阵列结合：发射端为 1x4 阵列，由四通道移相波束赋形器（相位分辨率 2.8 度）馈电，接收端为单贴片天线。基带为亚琛工业大学分布式信号处理讲席组自行开发的嵌入式 OFDM 软件无线电，中频 3.0 GHz，标称带宽 100 MHz，经 7.0 GHz 本振上变频至 10 GHz。

OFDM 波形采用 122.88 Msps 采样率、1024 点 FFT、240 kHz 子载波间隔、832 个有效子载波（其中 106 个为导频）和 16-QAM。空口测试中，发射机与两个接收机在室内实验室中相距 3 m，接收机位于约 0 度和 40 度方向，波束在二者之间实时切换。实测均方根 EVM 在接收机 1 为 9.5%，接收机 2 为 10%，论文将其与 3GPP 对 16-QAM 的 12.5% 限值作比较。

阵列方面，论文给出的仿真实际增益在法线方向为 11.98 dBi，渐进相位 ±120 度（波束约 34 度）时为 10.85 dBi，扫描损耗 1.16 dB；摘要中引用的数值为 12.06 与 10.90 dBi（约 40 度指向），因此论文内两处数值略有不同。10 GHz 处实测相邻单元耦合为 -15.0 至 -16.7 dB，仿真为 -18 dB；渐进相位为零时最差单元的有源反射系数实测为 -11.8 dB。

## Key technical points (EN)

- Hardware chain: SDR at 3 GHz IF, mixer to 10 GHz, 4-channel beamformer (8-16 GHz, about 20 dB), 1x4 patch array with 15 mm element spacing; receive side has a 15 dB gain, 2.1 dB noise-figure LNA, a down-conversion mixer and the SDR.
- Receiver processing: time and frequency synchronisation, carrier frequency offset correction, pilot-aided channel estimation, frequency-domain equalisation and QAM demodulation; link quality is judged by EVM.
- Measured versus simulated: measured coupling is 1.3-2.9 dB stronger between adjacent elements and 8.5-15.8 dB stronger between further-apart elements than simulated; the measured worst-element active reflection stays below -10 dB only for progressive phases between about -134 and +135 degrees.
- Band flexibility: the authors state the converters and beamformer can be retuned to the 7.125-8.4 GHz and 14.8-15.35 GHz bands that are candidates for IMT identification at WRC-27.
- Stated limits: the paper defers the link-budget analysis (SNR, SINR) to the conference, and lists wider-bandwidth antennas and larger arrays with lower mutual coupling as future work. The array pattern results are simulated; the over-the-air result is one indoor setup at 3 m.

## Key technical points (ZH)

- 硬件链路：3 GHz 中频的软件无线电、上变频至 10 GHz 的混频器、4 通道波束赋形器（8-16 GHz，约 20 dB）、单元间距 15 mm 的 1x4 贴片阵列；接收侧为增益 15 dB、噪声系数 2.1 dB 的 LNA、下变频混频器和软件无线电。
- 接收机处理：时频同步、载波频偏校正、基于导频的信道估计、频域均衡和 QAM 解调；链路质量以 EVM 衡量。
- 实测与仿真对比：相邻单元的实测耦合比仿真强 1.3-2.9 dB，间隔较远单元强 8.5-15.8 dB；最差单元的实测有源反射仅在渐进相位约 -134 至 +135 度之间低于 -10 dB。
- 频段灵活性：作者称变频器和波束赋形器可重新调谐到 7.125-8.4 GHz 和 14.8-15.35 GHz 频段，它们是 WRC-27 上 IMT 标识的候选频段。
- 作者说明的限制：论文把链路预算分析（SNR、SINR）留到会议上给出，并将更宽带宽的天线和互耦更低的更大阵列列为后续工作。阵列方向图结果为仿真；空口结果来自 3 m 距离的单一室内设置。

## Why it matters / what's new (EN)

The authors say reported FR3 end-to-end hardware either relies on commercial antenna modules or is an isolated antenna design, and present a link where the antennas are designed and fabricated in-house and validated inside a working transmit/receive chain. The contribution is a testbed with measured EVM at two receivers rather than a new algorithm or a large-scale measurement; the main numbers (EVM of 9.5-10% at 3 m, indoor) come from a single lab setup.

## Why it matters / what's new (ZH)

作者表示，已报道的 FR3 端到端硬件要么依赖商用天线模块，要么只是孤立的天线设计，因此给出了一条天线自行设计制造、并在可工作的收发链路中得到验证的链路。该工作的贡献是一个在两个接收机上给出实测 EVM 的测试平台，而不是新算法或大规模测量；主要数据（3 m、室内、EVM 为 9.5-10%）来自单一实验室设置。

## Images

None.
