---
id: 2026-12-11_arxiv-qf-lmmv2x-quantized-feature-large-multimodal-model-v2x-rsu-feedback-overhead
date_published: 2026-08-03
date_found: 2026-12-11
technology: edge-ai
type: academic-paper
title_en: "Large Multimodal Model-based V2X Communication with Quantized Feature Enhancement"
title_zh: "基于大型多模态模型、带量化特征增强的 V2X 通信"
url: "https://arxiv.org/abs/2612.13712"
source_quality: full
topics: [vehicle-to-everything, task-oriented-feature-transmission, large-multimodal-model, roadside-unit-inference, foreground-background-separation, feedback-overhead]
topic_primary: task-oriented-communication
topics_secondary: [compute-offloading]
novelty_score: 3
cover: "https://arxiv.org/html/2612.13712v1/fig/QF_V2XLMM_acrh.png"
cover_kind: figure
---

## Summary (EN)

Hyunsoo Kim, Seokhyun Jeong, Byungju Lee and Byonghyo Shim propose QF-LMMV2X, a framework in which vehicles do not send raw sensing data to a roadside unit (RSU) but extract task-relevant features, quantise them and transmit a compact representation; a large multimodal model (LMM) at the RSU interprets the features and generates control commands for vehicular tasks. Their foreground-background separation (FBS) technique sends decision-relevant foreground objects more often than background information. The paper motivates the design with raw sensor rates of 100 to 700 Mbps per camera and 10 to 100 Mbps per LiDAR, which it argues would far exceed the 5G NR peak rate if 50 vehicles sent them to one RSU.

Link: a simulated vehicle-to-RSU uplink with channel coding, modulation and received-SNR as parameters, not an over-the-air measurement. The scene is a 100 m x 100 m intersection with 80 to 200 vehicles generated in the CARLA simulator, and the LMM is TinyLLaVA-3.1B fine-tuned on 50,000 driver-view video samples. The arXiv record is dated 3 August 2026 and names no venue; the paper notes that part of the work was presented at IEEE ICC Workshops 2025 (Montreal).

The authors report that FBS cuts feedback overhead by more than 60% (the abstract's figure), that car-accident prediction precision improves by more than 25% against a conventional collision-avoidance baseline, and that average vehicle speed under traffic-signal control rises by up to 54% against conventional control.

## Summary (ZH)

Hyunsoo Kim、Seokhyun Jeong、Byungju Lee 和 Byonghyo Shim 提出 QF-LMMV2X：车辆不把原始感知数据发给路侧单元（RSU），而是提取与任务相关的特征、量化后发送紧凑表示；RSU 上的大型多模态模型（LMM）解读这些特征并为车辆任务生成控制指令。其前景-背景分离（FBS）技术把与决策相关的前景目标发送得比背景信息更频繁。论文以每个摄像头 100 至 700 Mbps、每个激光雷达 10 至 100 Mbps 的原始传感器速率作为动机，认为若 50 辆车把这些数据发给一个 RSU，将远超 5G NR 的峰值速率。

所经链路：仿真的车到 RSU 上行链路，以信道编码、调制和接收 SNR 为参数，不是空口实测。场景为 100 m x 100 m 的路口，由 CARLA 仿真器生成 80 至 200 辆车，LMM 为在 50,000 个驾驶视角视频样本上微调的 TinyLLaVA-3.1B。该 arXiv 记录标注日期为 2026 年 8 月 3 日，未标明发表场所；论文注明部分工作曾在 IEEE ICC Workshops 2025（蒙特利尔）上报告。

作者报告：FBS 使反馈开销降低 60% 以上（摘要给出的数字）；事故预测精度相对传统防碰撞基线提高 25% 以上；交通信号控制下平均车速相对传统控制最高提升 54%。

## Key technical points (EN)

- Features are extracted at the vehicle, quantised, channel-coded and modulated for transmission; the LMM runs only at the RSU.
- FBS sets different update intervals for foreground and background features (the foreground-to-background interval ratio is 3 in the simulation).
- The simulation uses 512-dimensional features split into 128 subvectors with 8-bit quantisation.
- The paper includes a sweep of traffic-signal-control performance against received SNR on the vehicle-to-RSU link.

## Key technical points (ZH)

- 特征在车辆端提取、量化，并经信道编码和调制后发送；LMM 只在 RSU 上运行。
- FBS 为前景和背景特征设置不同的更新间隔（仿真中前景与背景的间隔比为 3）。
- 仿真使用 512 维特征，分成 128 个子向量，采用 8 比特量化。
- 论文包含交通信号控制性能随车到 RSU 链路接收 SNR 变化的扫描。

## Why it matters / what's new (EN)

The inference is split between vehicle and RSU along a feature cut, and what the link can carry decides how often each kind of feature is sent, so the communication budget shapes the computation. All results come from a simulated link in a traffic simulator with an LMM, so the gains in accident prediction and vehicle speed are simulation outcomes and say nothing yet about a deployed V2X radio.

## Why it matters / what's new (ZH)

推理沿特征切分点在车辆与 RSU 之间划分，链路能承载多少决定了每类特征的发送频率，通信预算因此塑造计算。所有结果都来自交通仿真器中的仿真链路和 LMM，事故预测和车速方面的提升是仿真结果，尚不能说明实际部署的 V2X 无线电的表现。

## Images

None.
