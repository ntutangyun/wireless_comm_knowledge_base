---
id: 2026-12-22_arxiv-ma-cdb-multi-ap-cooperative-distance-bounding-cell-free-mimo
date_published: 2026-10-14
date_found: 2026-12-22
technology: cellular
type: academic-paper
title_en: "Multi-AP Cooperative Distance Bounding in Cell-Free Massive MIMO Networks"
title_zh: "无小区大规模 MIMO 网络中的多 AP 协作距离界定"
url: "https://arxiv.org/abs/2612.25185"
source_quality: full
topics: [cell-free massive MIMO, distance bounding, relay attack, ToA, CIR, AP selection, physical layer security, MaMIMOSA]
topic_primary: cellular-security
topics_secondary: [cellular-massive-mimo]
novelty_score: 3
cover: "https://arxiv.org/html/2612.25185v1/MA_CDB_figures/FeasibilityRegion.png"
cover_kind: figure
---

## Summary (EN)

The paper (Delamou, Chen, Amhoud, Gaillot, Simon and Chorti; ETIS/CY Cergy Paris University, Mohammed VI Polytechnic University, Univ. Lille/IEMN and Barkhausen Institut; arXiv v1 submitted 14 October 2026, categories cs.NI / cs.CR / cs.IT) introduces multi-AP cooperative distance bounding (MA-CDB). It targets relay attacks, where an adversary forwards protocol messages between a legitimate prover and a distant verifier so that the verifier believes the prover is nearby. In a cell-free massive MIMO (CFmMIMO) network, each access point (AP) derives a distance bound from a time-of-arrival (ToA) estimate taken from the channel impulse response (CIR) of its link to the user equipment (UE), and the network fuses the bounds into a cooperative feasibility region through a weighted score test. The authors state that existing distance-bounding protocols were designed for single-verifier architectures and that most DB work relies on dedicated UWB hardware or purely theoretical channel models.

The framework needs no AP or UE coordinates; it uses only the per-link CIR and SNR. Each AP's ToA is found with a leading-edge detector (first CIR sample above a fraction alpha = 0.3 of the peak). The ranging excess is modelled as exponentially distributed, with a rate parameter derived from the Cramer-Rao lower bound and calibrated with a factor kappa fitted to the measured data. Detection is a binary hypothesis test (legitimate UE vs. a relay attacker at offset delta) on the mean of SNR-normalised per-AP residuals. Three AP-selection strategies are compared: S1 top-K SNR, S2 SNR threshold, and S3 lambda-diversity.

The evaluation uses the MaMIMOSA sub-6 GHz measurement campaign on the University of Lille campus (5.93 GHz carrier, 80 MHz bandwidth, 818 active subcarriers). A 64-element transmit array placed at 36 sites emulates 36 virtual APs; the receiver cart (8 antennas) visits 33 positions (21 indoor, 12 outdoor), giving 1188 AP-UE links with SNR from -10.0 to +28.1 dB. The distance resolution is about 3.75 m. Attacker offsets of 1 to 4 times that resolution (3.75 to 15 m) are evaluated.

## Summary (ZH)

该论文（Delamou、Chen、Amhoud、Gaillot、Simon、Chorti；ETIS/CY Cergy Paris University、Mohammed VI Polytechnic University、Univ. Lille/IEMN、Barkhausen Institut；arXiv v1 提交于 2026 年 10 月 14 日，分类 cs.NI / cs.CR / cs.IT）提出多 AP 协作距离界定（MA-CDB）。其针对的是中继攻击：攻击者在合法证明方与远端验证方之间转发协议消息，使验证方误认为证明方就在附近。在无小区大规模 MIMO（CFmMIMO）网络中，每个接入点（AP）利用其到用户设备（UE）链路的信道冲激响应（CIR）得到到达时间（ToA）估计并据此给出距离界，网络再通过加权得分检验把这些界融合为协作可行区域。作者表示，现有距离界定协议是为单验证方架构设计的，且多数 DB 工作依赖专用 UWB 硬件或纯理论信道模型。

该框架不需要 AP 或 UE 的坐标，只使用每条链路的 CIR 和 SNR。每个 AP 的 ToA 由前沿检测器得到（CIR 中首个超过峰值幅度一定比例 alpha = 0.3 的采样）。测距超量被建模为指数分布，其速率参数由 Cramer-Rao 下界导出，并用由实测数据拟合的校准因子 kappa 修正。检测是一个二元假设检验（合法 UE 对比偏移量为 delta 的中继攻击者），统计量为按 SNR 归一化的各 AP 残差的均值。文中比较了三种 AP 选择策略：S1 取 SNR 最高的 K 个、S2 SNR 门限、S3 lambda 多样性。

评估使用 Lille 大学校园的 MaMIMOSA sub-6 GHz 测量数据（载频 5.93 GHz、带宽 80 MHz、818 个有效子载波）。一个 64 单元发射阵列依次置于 36 个站点以模拟 36 个虚拟 AP；接收小车（8 根天线）走访 33 个位置（21 个室内、12 个室外），共 1188 条 AP-UE 链路，SNR 范围为 -10.0 至 +28.1 dB。距离分辨率约 3.75 m，评估的攻击者偏移量为该分辨率的 1 至 4 倍（3.75 至 15 m）。

## Key technical points (EN)

- Setting: cell-free massive MIMO; the network acts as a distributed verifier of the UE's claimed location against relay attacks; no AP or UE coordinates are used.
- Per-AP bound: leading-edge CIR ToA estimator (alpha = 0.3), averaged over transmit antennas; coordinate-free "ranging excess proxy" defined relative to the per-AP median distance bound over all UE positions.
- Error model: exponential ranging excess, rate parameter from the CRLB (flat spectrum, bandwidth B) scaled by a calibration factor kappa = median(excess) / median(CRLB std) over valid links.
- Detection: hypothesis test on the mean of normalised per-AP residuals; under the idealised i.i.d. assumption the detection SNR grows linearly with the number of cooperating APs, but the authors note that heterogeneous SNR and low-quality links cause saturation and eventual degradation in practice.
- Fusion rule: mean fusion slightly outperforms median, which outperforms min-score (min-score is described as significantly worse and degrading as more APs are used).
- AP selection: top-K SNR (S1) performs better than SNR threshold (S2, thresholds of 10, 15 and 20 dB; 15 and 20 dB match S1 closely), and both outperform lambda-diversity (S3).
- Measurement setup: 5.93 GHz, 80 MHz, 818 subcarriers at 97.8 kHz spacing, 5 averaged OFDM symbol blocks, 36 virtual APs with 64 antennas, 33 receiver positions, 1188 links, distance resolution about 3.75 m; attacker offsets 1 to 4 times the resolution; AP subset sizes 1, 2, 4, 8, 16 and 36.
- Results: at the 3.75 m offset (one resolution cell) the attacker is virtually undetectable (probability of detection well below 0.5 for all subset sizes), which the authors attribute to the bandwidth-imposed resolution floor. Detection improves substantially at about 7.5 m and becomes strong at 11.25 m; the authors' summary is that offsets above 10 m are reliably detected with a low false-alarm rate, and detection is near-perfect at 15 m. At 15 m and a false-alarm probability of 0.05, all environments reach a detection probability of at least 0.9 with 16 or fewer APs, and the outdoor-only case reaches 0.98. Detection peaks near 8 cooperating APs and declines beyond that as low-SNR links are added.
- Stated future work: extension to mobility scenarios.

## Key technical points (ZH)

- 场景：无小区大规模 MIMO；网络作为分布式验证方，针对中继攻击核验 UE 声称的位置；不使用 AP 或 UE 坐标。
- 单 AP 距离界：前沿 CIR ToA 估计器（alpha = 0.3），对发射天线取平均；"无坐标测距超量代理"定义为相对于该 AP 对所有 UE 位置距离界的中位数。
- 误差模型：测距超量服从指数分布，速率参数由 CRLB（平坦谱、带宽 B）导出，并乘以校准因子 kappa = 超量中位数 / CRLB 标准差中位数（在有效链路上取中位数）。
- 检测：对按 SNR 归一化的各 AP 残差的均值做假设检验；在理想的独立同分布假设下，检测 SNR 随协作 AP 数线性增长，但作者指出实际中 SNR 不均匀且存在低质量链路，会导致饱和并最终退化。
- 融合规则：均值融合略优于中位数，中位数优于取最小值（文中称取最小值明显更差，且随 AP 增多进一步变差）。
- AP 选择：SNR 最高的前 K 个（S1）优于 SNR 门限（S2，门限 10、15、20 dB；15 与 20 dB 与 S1 接近），二者均优于 lambda 多样性（S3）。
- 测量设置：5.93 GHz、80 MHz、818 个子载波（间隔 97.8 kHz）、平均 5 个 OFDM 符号块、36 个虚拟 AP（各 64 天线）、33 个接收位置、1188 条链路，距离分辨率约 3.75 m；攻击者偏移为分辨率的 1 至 4 倍；AP 子集大小为 1、2、4、8、16、36。
- 结果：在 3.75 m 偏移（一个分辨率单元）处攻击者几乎无法检测（各子集大小下检测概率均远低于 0.5），作者将其归因于带宽决定的分辨率下限；约 7.5 m 时检测显著改善，11.25 m 时已较强；作者的总结是偏移超过 10 m 时可在低虚警率下可靠检测，15 m 时接近完美。在 15 m、虚警概率 0.05 时，所有环境用不超过 16 个 AP 即达到不低于 0.9 的检测概率，仅室外场景达到 0.98。检测性能在约 8 个协作 AP 处达到峰值，之后因加入低 SNR 链路而下降。
- 作者声明的后续工作：扩展到移动场景。

## Why it matters / what's new (EN)

The paper moves relay-attack location verification, which the authors say has mostly been studied with single verifiers, dedicated UWB hardware or theoretical channel models, onto a distributed multi-AP cell-free massive MIMO setting and tests it on real sub-6 GHz measurements with heterogeneous indoor and outdoor positions. The reported limits are as informative as the headline: with 80 MHz of bandwidth the resolution is about 3.75 m, an attacker displaced by one resolution cell is essentially undetected, and cooperative gains saturate at around 8 APs. The evaluation is on a channel-sounder dataset (36 virtual APs emulated by moving one transmit array), not a live network, and the submission date (14 October 2026) makes this a backfill of a paper that surfaced in the December 2026 arXiv announcements; no venue or peer-review status is stated on the arXiv page.

## Why it matters / what's new (ZH)

这篇论文把作者称此前多以单验证方、专用 UWB 硬件或理论信道模型研究的中继攻击位置验证，搬到分布式多 AP 的无小区大规模 MIMO 场景，并用包含室内外异构位置的真实 sub-6 GHz 测量数据检验。文中报告的局限与主要结果同样重要：80 MHz 带宽下分辨率约 3.75 m，偏移一个分辨率单元的攻击者基本无法被检出，协作增益在约 8 个 AP 处趋于饱和。评估基于信道探测数据集（用移动一个发射阵列的方式模拟 36 个虚拟 AP），而非现网；该论文提交日期为 2026 年 10 月 14 日，属于在 2026 年 12 月 arXiv 公告中才出现的回溯收录，arXiv 页面未标明发表会议/期刊或评审状态。

## Images

None.
