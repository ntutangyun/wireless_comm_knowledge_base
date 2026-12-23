---
id: 2026-12-07_arxiv-28-ghz-real-time-mmwave-isac-testbed-rfsoc-4x2-sivers-jitter-sync-core
date_published: 2026-11-30
date_found: 2026-12-07
type: academic-paper
technology: cellular
title_en: "Prototype and Real-Time Over-The-Air Evaluation of Millimeter Wave Integrated Sensing and Communication Transceiver at Edge"
title_zh: "边缘毫米波通感一体收发机的原型与实时空口评估"
url: "https://arxiv.org/abs/2611.40974"
source_quality: full
topics: [ISAC, mmWave, 28 GHz, RFSoC 4x2, Sivers EVK02004, Golay sequences, real-time FPGA, range ambiguity, beam alignment, V2X]
topic_primary: 6g-vision
topics_secondary: [5g-nr]
novelty_score: 3
cover: "https://arxiv.org/html/2611.40974v1/BS_HSCD_New.png"
cover_kind: figure
---

## Summary (EN)

The paper (Jai Mangal, Antriksh Choudhary, Ahilan R, Sumit Darak and Utkarsh Tripathi, Indraprastha Institute of Information Technology Delhi, and Shobha Sundar Ram, University College London; arXiv, submitted 30 Nov 2026) presents an end-to-end millimeter-wave integrated sensing and communication (ISAC) testbed at 28 GHz for vehicular networks. A Xilinx RFSoC 4x2 is the digital frontend, and Sivers EVK02004 and EVK02001 evaluation kits are the analog frontends for the base station and mobile user. Radar and communication processing run in real time at the edge through hardware-software co-design with custom IP cores in the programmable logic, giving acceleration factors of 7.10 for radar and 52.10 for communication over the processing-system software baseline. The paper is marked as an expanded version of the authors' paper at the 2026 IEEE International MTT Symposia (IMS; Boston, 7 to 12 June 2026).

The waveform is IEEE 802.11ad-based: its preamble Golay complementary sequences are reused for radar processing, and the optional beam-training fields are omitted because beam alignment comes from sensing. The system works in two time-division stages: in Stage I the base-station radar detects and localises the mobile user in range and azimuth, and in Stage II that information drives beam-aligned directional communication. The authors report that the digital frontend has non-deterministic pipeline jitter that causes a 2.5 m range ambiguity, which they say is five times the range resolution, appears only in over-the-air operation, and cannot be removed by offline calibration; a custom synchronisation core in the programmable logic compensates it in real time so that range accuracy is bounded by the Fourier limit.

Over-the-air measurements give RMS errors of 0.11 m in range and 2.69 degrees in azimuth and resolve up to five targets in a real radio environment. Sensing-assisted communication reaches an EVM of -12 dB, a BER of 1e-5 and 0.20 Gbps with 16-QAM over 153.6 MHz bandwidth. The authors quantify how radar beam misalignment degrades EVM and BER at 5 m and 30 m separation (30.72 MHz bandwidth): at 30 m a 20 degree misalignment is enough to push the BER past the level they treat as link outage, and higher-order modulations are the most sensitive. A closed-loop demonstration with a user moving along a tangential trajectory shows communication degradation re-triggering Stage I to restore alignment; throughput drops to zero during Stage-I scans.

## Summary (ZH)

论文（Jai Mangal、Antriksh Choudhary、Ahilan R、Sumit Darak、Utkarsh Tripathi，来自德里英德拉普拉斯塔信息技术学院；Shobha Sundar Ram，来自伦敦大学学院；arXiv，2026 年 11 月 30 日提交）介绍一套面向车联网、工作在 28 GHz 的端到端毫米波通感一体化（ISAC）测试床。数字前端为 Xilinx RFSoC 4x2，基站和移动用户的模拟前端分别为 Sivers EVK02004 和 EVK02001 评估套件。雷达和通信处理通过软硬件协同设计、在可编程逻辑中使用定制 IP 核，在边缘实时运行，相对处理系统的软件基线，雷达和通信的加速比分别为 7.10 和 52.10。论文标注其为作者在 2026 年 IEEE 国际 MTT 研讨会（IMS，2026 年 6 月 7 日至 12 日，波士顿）论文的扩展版。

波形基于 IEEE 802.11ad：复用其前导码的 Golay 互补序列做雷达处理，并省略可选的波束训练字段，因为波束对准来自感知。系统分两个时分阶段工作：阶段 I 中基站雷达在距离-方位空间中检测并定位移动用户，阶段 II 利用该信息进行波束对准的定向通信。作者报告数字前端存在不确定的流水线抖动，造成 2.5 m 的距离模糊，他们称其为距离分辨率的五倍，仅在空口运行时出现，且无法通过离线校准消除；可编程逻辑中的定制同步核可实时补偿，使距离精度受傅里叶极限约束。

空口测量得到距离 RMS 误差 0.11 m、方位 2.69 度，并在真实无线环境中分辨至多 5 个目标。感知辅助的通信在 153.6 MHz 带宽、16-QAM 下达到 EVM -12 dB、BER 1e-5、吞吐量 0.20 Gbps。作者量化了雷达波束失配在 5 m 和 30 m 间距（带宽 30.72 MHz）下对 EVM 和 BER 的恶化：30 m 时 20 度失配即可使 BER 超过他们视为链路中断的水平，高阶调制最为敏感。用户沿切向轨迹移动的闭环演示表明，通信劣化会重新触发阶段 I 以恢复对准；阶段 I 扫描期间吞吐量降为零。

## Key technical points (EN)

- Architecture: the radar waveform uses complementary Golay sequences generated on the RFSoC; the system is described as a full-duplex ISAC platform in a TDM format, with radar and communication alternating in a two-stage protocol; custom receiver architectures (frequency-domain and time-domain variants, FFT and equaliser implementations) are compared in resource utilisation tables.
- Jitter finding: the 2.5 m ambiguity is attributed to non-deterministic jitter in the digital frontend pipeline that degrades coherence between the base-station transmitter and receiver; the authors stress it is invisible in simulation.
- Context stated in the paper: early ISAC prototypes at 28, 60 and 73 GHz processed signals offline on a PC, and a later work (Zhou, Zhang and Zeng, 2023) demonstrated real-time edge processing; the authors say commercial off-the-shelf ISAC hardware for radar-enhanced communication is not yet available, and that hardware-level synchronisation ambiguity and the effect of radar impairments on BER and EVM had not been characterised on existing platforms.
- Reported scope: indoor and corridor over-the-air measurements with a fixed base station, one mobile user, and up to five radar targets; the headline communication result (0.20 Gbps) is on a 153.6 MHz channel, while the misalignment study uses 30.72 MHz.
- Limits and next steps: a full azimuth scan takes about 0.58 s, which limits the trackable velocity to 0.86 m/s, so tracking was tested with a walking person; average throughput over the 20 s closed-loop run was 0.171 Gbps. Planned work is Doppler velocity estimation and an experimental study of the relation between the radar and communication channels.

## Key technical points (ZH)

- 架构：雷达波形使用在 RFSoC 上生成的互补 Golay 序列；系统被描述为 TDM 形式的全双工 ISAC 平台，雷达与通信在两阶段协议中交替；论文在资源占用表中比较了定制的接收机架构（频域和时域变体、FFT 与均衡器实现）。
- 抖动发现：2.5 m 的模糊归因于数字前端流水线中的不确定抖动，它降低了基站发射与接收之间的相干性；作者强调该问题在仿真中不可见。
- 论文给出的背景：早期 28、60 和 73 GHz 的 ISAC 原型在 PC 上离线处理信号，之后有一项工作（Zhou、Zhang 和 Zeng，2023）展示了实时边缘处理；作者称用于雷达增强通信的商用现成 ISAC 硬件尚不存在，且硬件级同步模糊以及雷达损伤对 BER 和 EVM 的影响此前未在现有平台上被刻画。
- 报告的范围：室内和走廊环境的空口测量，固定基站、一个移动用户、至多五个雷达目标；主要通信结果（0.20 Gbps）使用 153.6 MHz 信道，而波束失配研究使用 30.72 MHz。
- 限制与后续：一次完整方位扫描约需 0.58 s，可跟踪速度因此限于 0.86 m/s，跟踪实验以步行者为对象；20 s 闭环实验的平均吞吐量为 0.171 Gbps。后续计划为多普勒速度估计，以及对雷达信道与通信信道关系的实验研究。

## Why it matters / what's new (EN)

The paper's stated novelty is a qualitative and quantitative analysis of how hardware-limited radar metrics govern subsequent communication performance, together with a real-time closed loop in which sensing supplies the beam direction and communication degradation re-triggers sensing. Scope note: the testbed carries an IEEE 802.11ad-based waveform at 28 GHz, so it is a mmWave ISAC prototype aimed at vehicular networks rather than a 3GPP NR implementation; it is recorded here as a 6G-oriented ISAC hardware result, not as an NR feature. Results are measured on hardware in the authors' environments with a single mobile user, not field trials; the 0.20 Gbps throughput and -12 dB EVM correspond to 16-QAM over 153.6 MHz.

## Why it matters / what's new (ZH)

论文自述的新意是对硬件受限的雷达指标如何决定后续通信性能进行定性与定量分析，并给出实时闭环：感知提供波束方向，通信劣化再触发感知。范围说明：该测试床在 28 GHz 上承载基于 IEEE 802.11ad 的波形，因此是面向车联网的毫米波 ISAC 原型，而不是 3GPP NR 实现；这里将其记录为面向 6G 的 ISAC 硬件成果，而非 NR 特性。结果为作者所处环境中的硬件实测，仅有单个移动用户，并非外场试验；0.20 Gbps 吞吐量和 -12 dB EVM 对应 153.6 MHz 带宽上的 16-QAM。

## Images

None.
