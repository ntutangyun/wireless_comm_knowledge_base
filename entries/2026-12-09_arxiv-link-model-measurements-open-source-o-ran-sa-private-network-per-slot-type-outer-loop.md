---
id: 2026-12-09_arxiv-link-model-measurements-open-source-o-ran-sa-private-network-per-slot-type-outer-loop
date_published: 2026-12-05
date_found: 2026-12-09
type: academic-paper
technology: cellular
title_en: "Link Modeling and Measurements for Open-Source O-RAN Standalone Private Networks"
title_zh: "开源 O-RAN 独立组网专网的链路建模与实测"
url: "https://arxiv.org/abs/2612.09094"
source_quality: full
topics: [O-RAN, OpenAirInterface, private network, 5G SA, TDD, link adaptation, BLER, goodput model, near-RT RIC, commercial UE]
topic_primary: 5g-nr
topics_secondary: [open-ran]
novelty_score: 4
cover: "https://arxiv.org/html/2612.09094v1/fig_bench_photo.png"
cover_kind: figure
---

## Summary (EN)

The paper (Tri Nhu Do, Yosefine Triwidyastuti, Hamidreza Saberkari, Gunes Karabulut Kurt and Jean-Francois Frigon, Polytechnique Montreal; arXiv eess.SP, submitted 5 Dec 2026) builds an open-source O-RAN standalone private network on a single node, called PGTN. One PC runs the core network, the split OpenAirInterface gNB (CU and DU) with a USRP B200 as radio unit, and the near-real-time RIC; a second USRP acts as a receive-only spectrum monitor or as a software UE. A commercial off-the-shelf modem is served over the air, and per-slot error counters were added to the DU. The cell is band n78, TDD with a DDDSU pattern (2.5 ms), 20 MHz (51 PRBs at 30 kHz).

On top of this the authors propose a chain of models from the transmitted waveform to goodput: a closed-form goodput for TDD slots of unequal size (retransmissions can only fit in full downlink slots), a slot-accounting result for the error floor of the initial BLER, the operating point and dwell of a single-target outer loop, and a break-even condition between fixed modulation and coding schemes. They validate it against eight measurement campaigns (610 cases, 780 loads of 30 or 60 s) with measured inputs and, as stated, no fitted parameter. The goodput model is reported to be 1-2% high on average and at most 4.3% off across transmit gains, bandwidth parts and TDD patterns; error-floor levels follow the corollary within 1% in one case and about 5% in another.

The central finding is that one impaired slot, D0 (the first downlink slot after the uplink slot), puts a floor under the initial BLER, and the stock single-target outer loop settles at that slot's limit. At the reference gain the stock loop delivers 58% of the best measured fixed-MCS rate and 45% of the rate of the authors' per-slot-type outer loop. Raw samples from the monitor radio show D0 arriving several dB below the other slots with power and carrier frequency drifting inside the slot, which the authors read as a transient of the radio unit; the same slot fails at both the commercial UE and the software UE.

## Summary (ZH)

论文（Tri Nhu Do、Yosefine Triwidyastuti、Hamidreza Saberkari、Gunes Karabulut Kurt 和 Jean-Francois Frigon，蒙特利尔理工学院；arXiv eess.SP，2026 年 12 月 5 日提交）在单个节点上搭建了名为 PGTN 的开源 O-RAN 独立组网专网：一台 PC 运行核心网、拆分的 OpenAirInterface gNB（CU 与 DU，射频单元为 USRP B200）和近实时 RIC；第二台 USRP 用作仅接收的频谱监测器或软件 UE。网络通过空口服务一台商用现成调制解调器，并在 DU 中加入了逐时隙错误计数器。小区工作在 n78 频段，TDD 帧为 DDDSU（2.5 ms），20 MHz（30 kHz 子载波间隔下 51 个 PRB）。

作者在此基础上提出从发射波形到吞吐（goodput）的模型链：针对不等长 TDD 时隙的闭式 goodput（重传只能放在完整下行时隙中）、初始 BLER 误差下限的时隙计数结论、单目标外环的工作点与驻留、以及固定调制编码方案之间的盈亏平衡条件。他们用八组测量活动（610 个用例，780 次负载，每次 30 或 60 秒）进行验证，输入均为实测值，据称没有拟合参数。报告称，在不同发射增益、带宽部分和 TDD 模式下，goodput 模型平均偏高 1-2%，最大偏差 4.3%；误差下限水平在一种情形下与推论相差 1% 以内，另一种情形约 5%。

核心发现是：一个受损时隙 D0（上行时隙之后的第一个下行时隙）为初始 BLER 设下了下限，原有单目标外环正好稳定在该时隙的极限处。在参考增益下，原有外环的 goodput 为最佳实测固定 MCS 速率的 58%，为作者提出的逐时隙类型外环速率的 45%。监测无线电的原始采样显示，D0 的接收功率比其他时隙低数 dB，且时隙内功率和载波频率发生漂移，作者据此认为这是射频单元的瞬态；商用 UE 和软件 UE 在同一时隙都会失败。

## Key technical points (EN)

- Link adaptation per slot type: with the saturated UDP downlink to the commercial UE, the per-slot-type loop delivers 2.0 to 2.4 times the stock loop's goodput at every one of six gains, at a comparable initial BLER and similar round-trip time under light load. Simply raising both BLER targets (to 0.38 and 0.48) recovers 1.4 to 2.1 times, at three to eight times the retransmissions per new block.
- Two-UE case: with the software UE also loaded, the per-slot-type loop more than doubles the commercial UE's goodput while the software UE keeps about nine tenths of its rate.
- Stock loop behaviour: with the stock loop the commercial UE's goodput changes by less than one third over a 15 dB range of gains; the loop operates around MCS 10, and the drop of about one fifth from MCS 10 to 11 is explained by the model.
- Slot dependence: at the reference gain D0 fails above MCS 10, the special slot from MCS 13, and D1 and D2 decode over the whole MCS table. On a 5 ms pattern with seven downlink slots D0 fails at the same MCS, but the scheduler leaves the first slots largely unused, the initial BLER stays more than an order of magnitude lower, and the goodput does not drop at the threshold.
- Transmitter-linearity test: the authors adapt a power CCDF test to the live TDD cell; in the experiments reducing the backoff by 12 dB at the same RF power cut the tail to about one third of the reference and lowered the modem's rate.
- Stated limits: the theory describes a saturated cell below the decoding cliff; the cell is single-antenna, indoor and at one geometry. The configurations, patches, counters and scripts are to be released as open source.

## Key technical points (ZH)

- 逐时隙类型的链路自适应：在面向商用 UE 的饱和 UDP 下行下，逐时隙类型外环在六个增益下均达到原有外环 goodput 的 2.0 至 2.4 倍，初始 BLER 相当，轻载往返时延相近。仅把两个 BLER 目标提高（到 0.38 和 0.48）可恢复 1.4 至 2.1 倍，但每个新块的重传次数是 3 至 8 倍。
- 双 UE 情形：软件 UE 同时加载时，逐时隙类型外环使商用 UE 的 goodput 增至两倍以上，而软件 UE 保持约九成速率。
- 原有外环行为：使用原有外环时，商用 UE 的 goodput 在 15 dB 增益范围内的变化不足三分之一；外环工作在 MCS 10 附近，从 MCS 10 到 11 约五分之一的下降可由模型解释。
- 时隙相关性：在参考增益下，D0 在 MCS 10 以上失败，特殊时隙从 MCS 13 起失败，D1 和 D2 在整个 MCS 表上都能解码。在含七个下行时隙的 5 ms 模式下，D0 在同一 MCS 失败，但调度器基本不使用该周期的前几个时隙，初始 BLER 低一个数量级以上，goodput 在门限处不下降。
- 发射机线性度测试：作者把功率 CCDF 测试用于在线 TDD 小区；实验中在射频功率不变的情况下将回退降低 12 dB，尾部降至参考的约三分之一，调制解调器速率下降。
- 作者说明的限制：理论描述的是低于解码悬崖的饱和小区；小区为单天线、室内、单一几何位置。配置、补丁、计数器和脚本将以开源方式发布。

## Why it matters / what's new (EN)

The authors argue that earlier single-node standalone testbeds report what a deployment achieves but not why, and that none of them combines a commercial UE, a software UE, a near-RT RIC, a view of the live radio signal and per-slot error counts on one node. Their result is that a common BLER target across slot types limits TDD downlink rate in this setup, because one impaired slot sets the floor. The finding comes from a single USRP B200-based indoor cell with one commercial modem, so the size of the gain should not be read as general for carrier-grade radio units.

## Why it matters / what's new (ZH)

作者指出，此前的单节点独立组网测试平台只报告部署能达到什么，而不解释原因，且没有任何一个在单一节点上同时具备商用 UE、软件 UE、近实时 RIC、在线无线信号视图和逐时隙错误计数。其结论是：在该设置下，跨时隙类型使用统一 BLER 目标会限制 TDD 下行速率，因为一个受损时隙决定了误差下限。该结果来自基于 USRP B200 的单一室内小区和一款商用调制解调器，因此增益大小不应被视为适用于运营商级射频单元。

## Images

None.
