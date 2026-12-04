---
id: 2026-12-04_arxiv-entropy-bounded-secret-key-generation-live-5g-nr-stack-oai-guard-band-extraction
date_published: 2026-11-30
date_found: 2026-12-04
type: academic-paper
technology: cellular
title_en: "Entropy-Bounded Secret Key Generation in a Live 5G NR Stack: Guard-Band Extraction and an Emulated-Channel Operating Envelope"
title_zh: "实时 5G NR 协议栈中的熵受限密钥生成：保护带提取与仿真信道工作包络"
url: "https://arxiv.org/abs/2612.00344"
source_quality: full
topics: [physical-layer key generation, SRS, CSI-RS, min-entropy, privacy amplification, OpenAirInterface, channel emulator]
topic_primary: cellular-security
topics_secondary: [5g-nr]
novelty_score: 3
---

## Summary (EN)

The paper (Sachinkumar B. Mallikarjun and Hans D. Schotten; arXiv cs.CR, submitted 30 Nov 2026) examines physical-layer secret key generation (SKG) from 5G NR SRS and CSI-RS inside a running OpenAirInterface (OAI) gNB and UE. The authors' companion in-stack protocol (probe pairing by system frame number and slot, one schedule message and three RRC messages for reconciliation) shows that two nodes reach matching key hashes, but a hash match does not show that the inputs contained secret randomness. In five over-the-air sessions every session matched with zero residual disagreement, yet the two audited sessions with the lowest disagreement carried about 1 and 15 bits of min-entropy against reported keys of 1,908 and 1,866 bits; the quantiser emitted one 12-bit word on 99.7% of probes, so the length rule n - S_leaked - epsilon, which assumes independent uniform bits, reported a long key from about one bit.

The fix is a guard-band selection stage (keep only subbands far from the per-probe median, on every third probe; threshold 0.7 standard deviations) together with a key length set by a nearest-neighbour entropy estimate that both nodes compute on the same reconciled bits and public mask, so no further signalling is needed. On a near-line-of-sight laboratory link no over-the-air session yields a key (mean per-subband correlation is at most 0.23, up to 0.42 in individual subbands, after correcting two upstream OAI estimator defects). Through a Keysight F8820B hardware channel emulator, the stack keys on ten of ten CDL-C fading sessions and refuses every frozen-channel control. A campaign of 73 valid runs over 35 scenarios maps the operating envelope, and a one-parameter disagreement model reproduces the Doppler sweep and puts the limit near 9 Hz for the 4 ms SRS/CSI-RS offset. With one SKG context per UE at the gNB, two UEs key concurrently: all 42 keys of 21 two-UE runs match, with legitimate disagreement of at most 1.2%.

## Summary (ZH)

论文（Sachinkumar B. Mallikarjun、Hans D. Schotten；arXiv cs.CR，2026 年 11 月 30 日提交）研究在运行中的 OpenAirInterface（OAI）gNB 与 UE 内部，利用 5G NR 的 SRS 和 CSI-RS 进行物理层密钥生成（SKG）。作者此前的协议内（in-stack）方案通过系统帧号和时隙隐式配对探测，并用一条调度消息和三条 RRC 消息完成协商，两端能得到一致的密钥哈希；但哈希一致并不能说明输入中含有秘密随机性。在五次空口会话中，每次都以零残余不一致匹配，然而分差最低的两次会话仅含约 1 比特和 15 比特的最小熵，而上报的密钥却有 1,908 和 1,866 比特；量化器在 99.7% 的探测中输出同一个 12 比特字，因此假设比特独立均匀的长度规则 n - S_leaked - epsilon 从约一比特的熵中给出了很长的密钥。

解决办法是增加保护带选择阶段（每隔三个探测只保留远离每次探测中位数的子带，阈值 0.7 倍标准差），并由两端对同一批已协商比特和公开掩码各自计算最近邻熵估计，据此确定密钥长度，无需额外信令。在近视距的实验室链路上，空口会话均未产生密钥（修正 OAI 的两处上游估计缺陷后，各子带平均相关系数至多 0.23，个别子带可达 0.42）。通过 Keysight F8820B 硬件信道仿真仪，该协议栈在 10 次 CDL-C 衰落会话中全部成功生成密钥，并拒绝所有冻结信道的对照组。73 次有效运行、35 个场景的实验勾勒出工作包络，单参数不一致模型复现了多普勒扫描结果，并给出在 4 ms SRS/CSI-RS 偏移下的极限约为 9 Hz。gNB 为每个 UE 保存一个 SKG 上下文，两个 UE 可同时生成密钥：21 次双 UE 运行的全部 42 个密钥均匹配，合法端不一致率不超过 1.2%。

## Key technical points (EN)

- Testbed: OAI 5G NR on two USRP B210 radios in band n78 at 3.75 GHz, 40 MHz (106 RBs, 30 kHz SCS); one usable SRS every eight frames (probe rate 12.5 Hz); SRS and CSI-RS estimates 4 ms apart (measured on 99% of paired probes). A session accumulates 900 probes at 80 ms (72 s), discards the first 250, and quantises one bit per subband of 12 against the per-probe median, giving 7,800 positions.
- Disagreement model: after normalisation the paired observations are modelled as jointly Gaussian with correlation rho = rho_0 * J0^2(2 pi f_d delta); the offset alone sets a floor of about 2 f_d delta, i.e. 5.0% at 6.25 Hz and 8.3% at 10.4 Hz, which exceeds what a high-rate reconciler corrects. Keeping samples with |x| >= 0.7 on every third probe is predicted to keep 16.1% of positions (measured 16.5 to 17.4%) and, at rho = 0.93, to cut disagreement from 12.0% to 0.70%.
- Live guard-band sessions on CDL-C (300 ns rms delay spread, 0.5 m/s): about 1,300 to 1,400 kept bits per cycle, 8 of 13,387 kept bits disagreed before reconciliation (0.06%, against 4.9 to 9.7% for all bits), entropy estimates of 506 to 709 bits and keys of 80 to 288 bits at a 1.5% LDPC rate hint, rising to 297 to 377 bits at 0.5% (leakage 214 to 224 bits); roughly 1.1 to 5.2 bit/s at one key per 72 s cycle.
- Controls: with fading frozen at the emulator the nodes agree on essentially every kept bit but the estimate returns 0 to 12 bits and all six cycles were refused; a run later found to be frozen at a strongly frequency-selective snapshot (4.2 dB ripple) was also refused. Cross-correlation of captures shows two runs share part of their fading with earlier runs because the emulator replays a 1,468 s loop.
- Stated limits: the entropy-bounded length measures the randomness of a key, not secrecy from an eavesdropper whose channel is correlated with the legitimate one (not analysed); the entropy estimate is a model; the positive results come from an emulated channel, and the open step is an over-the-air placement with the frequency selectivity the emulator supplied.

## Key technical points (ZH)

- 测试床：两台 USRP B210 上运行 OAI 5G NR，n78 频段 3.75 GHz、40 MHz（106 个 RB、30 kHz 子载波间隔）；每八个帧有一次可用的 SRS（探测速率 12.5 Hz）；SRS 与 CSI-RS 估计相隔 4 ms（在 99% 的配对探测中实测）。一次会话累积 900 个探测、间隔 80 ms（72 秒），丢弃前 250 个，按每个探测的中位数把 12 个子带各量化一比特，共 7,800 个位置。
- 不一致模型：归一化后配对观测被建模为联合高斯，相关系数 rho = rho_0 * J0^2(2 pi f_d delta)；仅偏移就带来约 2 f_d delta 的下限，即 6.25 Hz 时 5.0%、10.4 Hz 时 8.3%，超出高码率协商器能纠正的范围。每三个探测保留 |x| >= 0.7 的样本，预测保留 16.1% 的位置（实测 16.5% 至 17.4%），在 rho = 0.93 时把不一致率由 12.0% 降到 0.70%。
- CDL-C（均方根时延扩展 300 ns、0.5 m/s）上的实时保护带会话：每周期约保留 1,300 至 1,400 比特，13,387 个保留比特中有 8 个在协商前不一致（0.06%，而全部比特为 4.9% 至 9.7%），熵估计 506 至 709 比特，在 1.5% LDPC 码率提示下密钥为 80 至 288 比特，降到 0.5% 后升至 297 至 377 比特（泄露 214 至 224 比特）；按每 72 秒周期一个密钥计，约 1.1 至 5.2 bit/s。
- 对照：仿真仪上衰落冻结时，两端对几乎所有保留比特一致，但估计只返回 0 至 12 比特，六个对照周期全部被拒绝；后来发现冻结在强频率选择性快照（4.2 dB 起伏）上的一次运行同样被拒绝。捕获数据的互相关表明有两次运行与先前运行共享部分衰落，原因是仿真仪重放 1,468 秒的循环。
- 论文自述的局限：熵受限长度衡量的是密钥的随机性，而不是对信道相关的窃听者的保密性（未分析）；熵估计是一个模型；正面结果来自仿真信道，尚待在具备仿真仪所提供的频率选择性的空口环境中验证。

## Why it matters / what's new (EN)

The paper points out that a hash match between two nodes in a physical-layer key-generation protocol does not demonstrate secrecy, and quantifies the gap inside a running cellular stack: the independent-bit length rule can report kilobit keys from about one bit of min-entropy, and no over-the-air session on a near-line-of-sight lab link yields a key under the entropy-bounded rule. The paper states that none of the related in-stack and offline SRS/CSI-RS key-generation works it cites report a key length bounded by the entropy of the quantised bits. The positive results rely on an emulated CDL-C channel, and the eavesdropper-correlation question is left open.

## Why it matters / what's new (ZH)

论文指出，物理层密钥生成协议中两端哈希一致并不能证明密钥保密，并在运行中的蜂窝协议栈内量化了这一差距：独立比特长度规则可从约一比特的最小熵报出千比特级密钥，而在熵受限规则下，近视距实验室链路上的空口会话均未产生密钥。论文称，其所引的协议栈内及离线 SRS/CSI-RS 密钥生成相关工作均未报告以量化比特熵为界的密钥长度。正面结果依赖仿真的 CDL-C 信道，窃听者信道相关性问题仍未解决。

## Images

None.
