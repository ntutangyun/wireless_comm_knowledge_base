---
id: 2026-12-14_arxiv-zt-la-zero-trust-link-adaptation-adversarial-csi-wheatley-csi
date_published: 2026-12-10
date_found: 2026-12-14
technology: cellular
type: academic-paper
title_en: "Verifying Feedback Before Scheduling: Zero-Trust Link Adaptation under Adversarial CSI"
title_zh: "调度前先验证反馈：对抗性 CSI 下的零信任链路自适应"
url: "https://arxiv.org/abs/2612.17018"
source_quality: full
topics: [zero-trust, link-adaptation, CSI, HARQ, CQI, OLLA, SALAD, gNB, URLLC, Sionna, Wheatley-CSI]
topic_primary: cellular-security
topics_secondary: [5g-nr, cellular-ai]
novelty_score: 4
cover: "https://arxiv.org/html/2612.17018v1/fig_1.png"
cover_kind: figure
---

## Summary (EN)

Downlink link adaptation in a cellular base station is a feedback loop: the user equipment (UE) reports CSI (CQI, rank indicator, precoder matrix indicator) and HARQ outcomes, and the gNB uses them to pick the modulation and coding scheme (MCS), spatial rank, precoder and resources. The authors (Clemson University, Wentworth Institute of Technology, NVIDIA) point out that this loop generally treats a syntactically valid, authenticated report as trustworthy, so a falsified report can change scheduling without any change in the channel. They present Zero-Trust Link Adaptation (ZT-LA), a base-station-side wrapper that verifies the reported state against gNB-side evidence before it is allowed to influence scheduling, with no UE or transmit-chain changes.

ZT-LA separates detection from mitigation. A five-expert mixture-of-experts verifier (17 scalar inputs in five streams: channel-reference consistency, spatial plausibility, reported-state dynamics, HARQ/BLER/resource outcomes, controller state) emits a distrust score and no radio action. One preconfigured wrapper then limits report authority: either a thresholded hard guard (lowest schedulable MCS and a rank cap once distrust crosses a frozen threshold) or a distrust-scaled bounded residual policy trained with PPO. The authors also release Wheatley-CSI, a benchmark of 28,695 paired honest/attacked scenarios (5,739 configurations, five seeds each, 200 slots per scenario) built with Sionna PHY and Sionna ray tracing, covering eight scheduler-visible manipulation operators (CQI/SINR over- and under-reporting, oscillation, a periodic "targeted-tail" lie, rank inflation/deflation, PMI randomisation, HARQ ACK/NACK tampering), three host controllers (OLLA, SALAD, SALAD-with-CQI) and channels from AWGN to TDL/CDL and an urban canyon.

The attack results depend on which evidence a controller consumes. For OLLA, a 9 dB over-report gives BLER 0.150/0.159/0.156/0.186 on AWGN/TDL-C/TDL-D/CDL-A, and BLER saturates at 1.0 from about 20-21 dB of bias. SALAD-with-CQI cancels a constant bias on the evaluated traces but not alternating or event-concentrated lies, and CQI-agnostic SALAD is bit-identical to the null case under CSI-only attacks yet remains exposed through HARQ and rank/PMI. Under lockstep rank inflation, the throughput Jain index falls from 0.9993 to 0.8312 with proportional-fair allocation and from 0.9946 to 0.8474 with round robin.

On the defence side, the full-fusion verifier reaches median false-accept rate 0.000 for CQI bias, oscillation, targeted-tail and rank attacks, aggregate median false-reject rate 0.000 and no targeted-tail misses at median or worst, with slot-weighted held-out ROC-AUC 0.9987. The authors state that this is an upper bound: channel-reference and spatial evidence are exact current-slot oracles, and PMI and HARQ tails remain material (median false-accept 0.274 for PMI and 0.065 for HARQ, worst HARQ 0.857). Across 978 evaluable configurations, a post-hoc envelope over five learned candidates Pareto-dominates both unprotected link adaptation and the guard in 505 (52%); offline adjudication assigns the bounded residual in 273 cells and the guard in 705, and residual-dominant cells gain up to 0.209 in first-attempt-delivered radio-resource utilisation efficiency over the guard. Under frequency-selective fading the guard stays preferable, which the authors read as a wideband-action granularity limit motivating resource-block-level mitigation.

## Summary (ZH)

基站下行链路自适应是一个反馈闭环：UE 上报 CSI（CQI、RI、PMI）和 HARQ 结果，gNB 据此选择调制编码方案（MCS）、空间秩、预编码器和资源。作者（Clemson 大学、Wentworth 理工学院、NVIDIA）指出，这一闭环通常默认语法合法且已认证的上报是可信的，因此伪造的上报可以在信道不变的情况下改变调度结果。论文提出零信任链路自适应（ZT-LA）：一个部署在基站侧的封装层，在上报状态影响调度之前，先用 gNB 侧证据对其进行验证，无需修改 UE 或发射链路。

ZT-LA 将检测与缓解分开。由五个专家组成的混合专家（MoE）验证器（17 个标量输入，分为五类：信道参考一致性、空间合理性、上报状态动态、HARQ/BLER/资源结果、控制器状态）只输出不信任分数，不输出无线动作；随后由一个预先配置的封装层限制上报的权限：要么是带冻结阈值的硬保护（超阈值后取最低可调度 MCS 并限制秩），要么是随不信任度缩放的、用 PPO 训练的有界残差策略。作者同时发布 Wheatley-CSI 基准：28,695 个成对的正常/受攻击场景（5,739 个配置，每个 5 个种子，每场景 200 个时隙），基于 Sionna PHY 和 Sionna 射线追踪，涵盖八类调度器可见的篡改算子（CQI/SINR 高报与低报、振荡、周期性"定向尾部"谎报、秩膨胀/收缩、PMI 随机化、HARQ ACK/NACK 篡改）、三种宿主控制器（OLLA、SALAD、SALAD-with-CQI）以及从 AWGN 到 TDL/CDL 和城市峡谷的信道。

攻击效果取决于控制器消费哪类证据。对 OLLA，9 dB 高报使 AWGN/TDL-C/TDL-D/CDL-A 的 BLER 分别为 0.150/0.159/0.156/0.186，偏置约 20-21 dB 起 BLER 饱和于 1.0。SALAD-with-CQI 在所评估轨迹上可抵消恒定偏置，但无法应对交替或事件集中式谎报；与 CQI 无关的普通 SALAD 在仅 CSI 攻击下 MCS 轨迹与空白对照逐位相同，却仍通过 HARQ 和 RI/PMI 暴露。同步秩膨胀攻击下，比例公平调度的吞吐 Jain 指数由 0.9993 降至 0.8312，轮询调度由 0.9946 降至 0.8474。

防御方面，全融合验证器在 CQI 偏置、振荡、定向尾部和秩攻击上的中位误接受率为 0.000，综合中位误拒绝率为 0.000，定向尾部在中位和最差情形下均无漏检，留出集 ROC-AUC 为 0.9987。作者明确指出这是上界：信道参考与空间证据使用的是当前时隙的精确真值，PMI 和 HARQ 的尾部仍然显著（PMI 中位误接受率 0.274、HARQ 0.065，HARQ 最差 0.857）。在 978 个可评估配置中，五个学习型候选的事后包络在 505 个（52%）上同时优于无保护链路自适应和硬保护；离线裁决将有界残差分配给 273 个配置、硬保护分配给 705 个，残差占优的配置在首次传输成功的无线资源利用效率（RUE）上最多比硬保护高 0.209。在频率选择性衰落下硬保护仍更优，作者据此认为是宽带动作粒度的限制，需要资源块级的缓解手段。

## Key technical points (EN)

- Trust boundary: the UE report is treated as an authority-bearing scheduler input; the verifier compares it with gNB-side evidence and emits a distrust score only, while a separate wrapper (hard guard or PPO bounded residual) limits what the report may change.
- Threat model: eight effect-level operators with gray-box UE-side access injected at the scheduler-visible report fields (CQI/SINR bias 0-30 dB, oscillation 0-12 dB, RI offset 0-3, PMI randomisation, HARQ flips); no waveform or uplink-control attack is realised.
- Wheatley-CSI: 28,695 scenarios (28,380 attacked, 315 matched nulls), about 9.88 million per-slot per-UE records, 1.94 million held out; 95% percentile-bootstrap intervals over five seeds. Code and dataset are linked from the paper (GitHub, Kaggle).
- Simulation uses table-based BLER, scalar grants, 30 kHz spacing and a virtual 273-PRB 100 MHz reference carrier; it excludes coded FEC, HARQ-process timing, fronthaul and RF execution.
- Reported results are oracle-mediated upper bounds; replacing the oracle SINR/rank evidence with delayed, noisy SRS/DMRS-derived estimates is listed as the next experiment.

## Key technical points (ZH)

- 信任边界：UE 上报被视为具有调度权限的输入；验证器将其与 gNB 侧证据对比，只输出不信任分数，另由独立封装层（硬保护或 PPO 有界残差）限制上报可改变的范围。
- 威胁模型：八类效果级算子，攻击者具备灰盒 UE 侧权限，在调度器可见的上报字段注入（CQI/SINR 偏置 0-30 dB、振荡 0-12 dB、RI 偏移 0-3、PMI 随机化、HARQ 翻转）；论文并未实现波形级或上行控制信道攻击。
- Wheatley-CSI：28,695 个场景（28,380 个受攻击、315 个匹配空白对照），约 988 万条逐时隙逐 UE 记录，其中 194 万条留出；基于五个种子的 95% 百分位自助法置信区间。论文给出代码与数据集链接（GitHub、Kaggle）。
- 仿真采用基于查表的 BLER、标量授权、30 kHz 子载波间隔和虚拟 273 PRB、100 MHz 参考载波；不包含编码 FEC、HARQ 进程时序、前传和射频执行。
- 所有结果为"预言机介导"的上界；将精确的 SINR/秩证据替换为带时延和噪声的 SRS/DMRS 估计被列为下一步实验。

## Why it matters / what's new (EN)

Existing cellular-security entries in this KB mostly address control-plane and core-network attacks or RAN-side intrusion detection; this paper is about the scheduling loop inside the gNB and asks whether an authenticated UE report should keep scheduling authority. The paper frames the exposure as controller-dependent (follows consumed evidence, not average channel quality) and shows that avoiding one feedback field (CQI) displaces rather than removes the attack surface. Its open benchmark and code make the question reproducible. Practical caveats are the authors' own: oracle evidence, single-seed training per learned policy, a scalar-action simulator, and a guard that remains preferable under frequency-selective fading.

## Why it matters / what's new (ZH)

本知识库中已有的蜂窝安全条目多关注控制面、核心网攻击或 RAN 侧入侵检测；本文关注的是 gNB 内部的调度闭环，并提出"经过认证的 UE 上报是否应当保留调度权限"这一问题。论文将风险刻画为取决于控制器（随所消费的证据而非平均信道质量变化），并表明回避单个反馈字段（CQI）只是转移而非消除攻击面。其开放基准与代码使该问题可复现。实际应用中的限制由作者自己指出：使用预言机证据、每个学习策略仅单种子训练、标量动作的仿真器，以及在频率选择性衰落下保护策略仍更优。

## Images

None.
