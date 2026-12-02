---
id: 2026-12-02_arxiv-uplink-srs-ambient-backscatter-4g-smartphone-zed-detection
date_published: 2026-11-29
date_found: 2026-12-02
type: academic-paper
technology: cellular
title_en: "Ambient Backscattering using Uplink Sounding Reference Signals of a Commercial 4G Smartphone"
title_zh: "利用商用 4G 智能手机上行探测参考信号的环境反向散射"
url: "https://arxiv.org/abs/2611.39644"
source_quality: full
topics: [LTE, SRS, ambient backscatter, zero-energy device, A-IoT, srsRAN]
topic_primary: 4g-lte
topics_secondary: [redcap-iot, 6g-vision]
novelty_score: 3
---

## Summary (EN)

ElSanhoury, Galal, AlKady, Abdeljalil, Phan-Huy and Hassan (Cairo University, Benha University and Orange Innovation) propose and experimentally validate an uplink-based cellular ambient backscatter system for battery-less IoT devices. Instead of backscattering downlink signals and relying on a nearby receiver, a zero-energy device (ZED) backscatters the uplink Sounding Reference Signals (SRS) of a nearby smartphone, so that the serving base station can detect the ZED without a dedicated reader. The paper states it is supported by the Hexa-X II project and that the manuscript is about to be submitted to a journal.

The system uses standard 4G signalling: the base station configures periodic SRS through RRC messages, the smartphone sends SRS (initially every 10 ms over 8.64 MHz at 782 MHz, FDD), and the ZED repeats a Gold-code identifier by switching its antenna between two states (on-off keying). The base station is a USRP B210 with a modified srsRAN eNodeB that extracts the SRS, averages its magnitude, filters it and correlates it with a set of 10 Gold codes using Pearson correlation. The authors measured that 94% of the SRS magnitude variation caused by the indoor channel lies at 0-5 Hz, overlapping the slow backscatter code; to separate the two they shorten the SRS period to 2 ms, shorten the Gold code from 63 to 31 bits, reduce repetition from 7 to 3, apply Manchester line coding and a 79-tap high-pass FIR filter (stopband 20 Hz, passband 30 Hz).

Reported results: indoor detection probability above 90% with zero false alarms and zero incorrect-ID detections at 0.5 m ZED-smartphone distance and 12 m from the base station, with 0.372 s detection latency (a 11.9x reduction from the 4.41 s baseline design); 82 of 100 pedestrian transit passes detected indoors; and 67.5% detection probability at 60 m from the base station outdoors.

## Summary (ZH)

ElSanhoury、Galal、AlKady、Abdeljalil、Phan-Huy 和 Hassan（开罗大学、本哈大学与 Orange Innovation）提出并通过实验验证了一种面向无电池物联网设备的基于上行的蜂窝环境反向散射系统。零能耗设备（ZED）不再反向散射下行信号并依赖附近的接收机，而是反向散射附近智能手机发送的上行探测参考信号（SRS），使服务基站无需专用读取器即可检测 ZED。论文称其受 Hexa-X II 项目资助，稿件即将投稿期刊。

系统使用标准 4G 信令：基站通过 RRC 消息配置周期性 SRS，智能手机发送 SRS（初始为每 10 ms 一次、带宽 8.64 MHz、载频 782 MHz、FDD），ZED 通过在两种天线状态间切换（开关键控）重复发送 Gold 码标识。基站为 USRP B210 加修改后的 srsRAN eNodeB，提取 SRS、对幅度求平均并滤波，再用 Pearson 相关与 10 个 Gold 码做相关。作者测得室内信道引起的 SRS 幅度变化中 94% 位于 0-5 Hz，与慢速反向散射码重叠；为区分二者，他们将 SRS 周期缩短到 2 ms，Gold 码由 63 位缩短到 31 位，重复次数由 7 降到 3，并采用曼彻斯特线路编码和 79 抽头高通 FIR 滤波器（阻带 20 Hz，通带 30 Hz）。

报告的结果：室内在 ZED 与手机相距 0.5 m、距基站 12 m 时检测概率超过 90%，无虚警且无错误 ID，检测时延 0.372 s（相对 4.41 s 的初始基线设计缩短 11.9 倍）；室内行人经过 100 次中检出 82 次；室外距基站 60 m 时检测概率为 67.5%。

## Key technical points (EN)

- Uplink variant of ZED detection: the base station looks for the ZED identifier in the SRS magnitude of a connected smartphone; steps 0 (SRS configuration via RRC) and 1 (SRS transmission) follow the 4G standard, while ZED switching (step 2) and base-station detection (steps 3-5) are additions.
- The paper states that the SRS has constant magnitude and constant power over its allocated subcarriers, giving a stable pilot like the downlink pilots used in the authors' earlier work.
- Modifications to the srsRAN eNodeB: SRS period reduction (via srs-ConfigIndex and srs-SubframeConfig; sampling rate 100 Hz to 500 Hz) and code parameter changes. Detection thresholds were chosen empirically above the ZED-off correlation maxima from separate calibration trials.
- Line-code comparison: Manchester coding with 3x repetition retains 1.6% of code energy below 20 Hz (0.99 Pearson correlation after the high-pass filter) versus 21.9% for the 7x configuration (0.83) and 19.0% for unipolar on-off keying at 2 ms (0.87); the paper notes the 7x configuration performs worse under mobility.
- Experiments: commercial 4G smartphone, prototype ZED, indoor stationary, indoor linear-motion and outdoor scenarios. The authors give an estimated ZED-induced SRS magnitude variation of about 20% under favourable alignment and describe it as an implementation-level lower bound.

## Key technical points (ZH)

- ZED 检测的上行变体：基站在已连接智能手机的 SRS 幅度中寻找 ZED 标识；步骤 0（经 RRC 配置 SRS）和步骤 1（发送 SRS）遵循 4G 标准，ZED 切换（步骤 2）和基站检测（步骤 3-5）为新增内容。
- 论文指出 SRS 在其分配的子载波上幅度恒定、功率恒定，因此像作者此前工作中使用的下行导频一样是稳定的导频。
- 对 srsRAN eNodeB 的修改：缩短 SRS 周期（通过 srs-ConfigIndex 与 srs-SubframeConfig，采样率由 100 Hz 提高到 500 Hz）以及调整编码参数。检测门限由独立标定试验得到的 ZED 关闭时相关值最大值之上经验选取。
- 线路码比较：重复 3 次的曼彻斯特编码在 20 Hz 以下保留 1.6% 的码能量（高通滤波后 Pearson 相关 0.99），而重复 7 次的配置为 21.9%（0.83），2 ms 单极性开关键控为 19.0%（0.87）；论文指出 7 次重复配置在移动场景下表现较差。
- 实验：商用 4G 智能手机、原型 ZED，覆盖室内静止、室内直线移动和室外场景。作者给出有利对准条件下 ZED 引起的 SRS 幅度变化约为 20%，并称其为实现层面的下限估计。

## Why it matters / what's new (EN)

The paper states that, to the authors' knowledge, only two other studies have addressed uplink ambient backscattering in mobile networks (a concurrent independent study and the authors' own companion work on room-level indoor localisation), and that this work adds the Manchester-coding and high-pass-filtering scheme and a characterisation across indoor stationary, indoor mobile and outdoor settings. It places the work against ambient IoT in upcoming 5G releases and zero-energy devices studied for 6G. The evaluation is a single-cell, single-ZED prototype with an SDR base station on an LTE FDD band, and the authors note that some filtering stages are needed only because of their SDR hardware.

## Why it matters / what's new (ZH)

论文称，据作者所知，仅有另外两项研究涉及移动网络中的上行环境反向散射（一项同期独立研究以及作者自己关于房间级室内定位的配套工作），本文新增了曼彻斯特编码加高通滤波方案，并在室内静止、室内移动和室外场景下进行了表征。论文将该工作置于后续 5G 版本中的环境物联网以及面向 6G 研究的零能耗设备的背景下。评估为单小区、单 ZED 的原型，基站为 LTE FDD 频段上的 SDR，作者还指出部分滤波环节仅因其 SDR 硬件而需要。

## Images

None.
