---
id: 2026-12-31_arxiv-cmash-wideband-jammer-nulling
date_published: 2026-12-29
date_found: 2026-12-31
type: academic-paper
technology: cellular
title_en: "Dual-Purpose Pilots for Blind Space-Time Nulling of Wideband Jammers in MIMO-OFDM"
title_zh: "兼具双重用途的导频：MIMO-OFDM 中宽带干扰机的盲空时置零"
url: "https://arxiv.org/abs/2612.46124"
source_quality: full
topics: [anti-jamming, MIMO-OFDM, uplink, pilot-design, receiver]
topic_primary: cellular-security
topics_secondary: [cellular-massive-mimo]
novelty_score: 3
cover: "assets/2026-12-31_arxiv-cmash-wideband-jammer-nulling/cover.png"
cover_kind: screenshot
---

## Summary (EN)
M. A. Teeti, an independent researcher in China, addresses jamming of a multi-antenna base station's OFDM uplink. An earlier scheme, mitigation via subspace hiding (MASH), hides user signals in a secret temporal subspace but was designed for flat fading; applied per subcarrier, it is vulnerable to a wideband jammer that ignores OFDM timing and the cyclic prefix and can use up the receiver's spatial dimensions.

The proposed C-MASH keeps the secret embedding and removes the jammer before cyclic-prefix removal with a short space-time filter. A few pilot dimensions shared by all users both reveal the jammer and give the user channel estimates, so no empty training dimensions are needed. The paper proves that one overhead symbol per jammer antenna is necessary and sufficient when the jammer is active at only one sample position per symbol.

In simulation with 16 base-station antennas, four users and a two-antenna jammer, C-MASH stays within 2 dB of the jammer-free SINR at every jammer-to-signal ratio tested, and exceeds per-subcarrier detection given perfect channel knowledge by 10 dB at a 40 dB ratio. The simulation uses 20 MHz OFDM with 64 subcarriers, following IEEE 802.11a numerology. The paper has been submitted to an IEEE journal for possible publication.

## Summary (ZH)
中国独立研究者 M. A. Teeti 研究多天线基站 OFDM 上行受干扰的问题。此前的子空间隐藏抑制方案（MASH）把用户信号嵌入秘密时间子空间，但针对平坦衰落设计；逐子载波应用时，不遵守 OFDM 定时与循环前缀的宽带干扰机可耗尽接收机的空间自由度。

所提 C-MASH 保留秘密嵌入，在去除循环前缀之前用短空时滤波器消除干扰。所有用户共享的少量导频维度既暴露干扰机，又给出用户信道估计，因此不需要空白训练维度。论文证明：当干扰机每个符号只在一个采样位置发射时，每根干扰天线一个开销符号是充分必要的。

在基站 16 天线、4 用户、2 天线干扰机的仿真中，C-MASH 在所测各干扰信号比下与无干扰 SINR 相差不超过 2 dB，干扰信号比 40 dB 时比已知完美信道的逐子载波检测高 10 dB。仿真采用 64 子载波的 20 MHz OFDM，参数沿用 IEEE 802.11a。论文已投稿 IEEE 期刊。

## Key technical points (EN)
- Minimum filter order given as ⌈N_J(L_J − 1)/(B − N_J)⌉ for generic channels (N_J jammer antennas, L_J jammer channel taps, B base-station antennas).
- The cyclic prefix needs to cover the user channels and the filter, not the jammer channel.
- Spectral efficiency peaks at 8.2 bit/s/Hz with three to four pilot dimensions, 47% above the best baseline's peak (space-time equaliser).
- Six of the ten jammer waveforms tested, barrage to coloured noise, give the same 7.2 bit/s/Hz; the paper puts C-MASH at 84% of the jammer-free value for this antenna ratio.
- Reaches with 16 antennas a spectral efficiency that the genie per-subcarrier detector needs about 24 for.

## Key technical points (ZH)
- 一般信道下最小滤波器阶数为 ⌈N_J(L_J − 1)/(B − N_J)⌉（N_J 为干扰天线数，L_J 为干扰信道抽头数，B 为基站天线数）。
- 循环前缀只需覆盖用户信道与滤波器，无需覆盖干扰信道。
- 频谱效率在 3 至 4 个导频维度时达到峰值 8.2 bit/s/Hz，比最好基线（空时均衡器）的峰值高 47%。
- 所测十种干扰波形中，从阻塞式到有色噪声的六种均为 7.2 bit/s/Hz；论文称该天线比下 C-MASH 达到无干扰值的 84%。
- 用 16 根天线达到的频谱效率，理想逐子载波检测器约需 24 根。

## Why it matters / what's new (EN)
According to the paper, extending MASH to frequency-selective channels had been left to future work. The results are analysis and simulation; tracking of time-varying jammer channels is listed by the author as future work.

## Why it matters / what's new (ZH)
论文指出，将 MASH 扩展到频率选择性信道此前被留作后续工作。现有结果为理论分析与仿真；时变干扰信道的跟踪被作者列为后续工作。

## Images
None.
