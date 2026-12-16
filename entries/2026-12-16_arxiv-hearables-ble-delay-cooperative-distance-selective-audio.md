---
id: 2026-12-16_arxiv-hearables-ble-delay-cooperative-distance-selective-audio
date_published: 2026-12-14
date_found: 2026-12-16
type: academic-paper
technology: edge-ai
title_en: "Distance-Selective Auditory Augmentation on Wireless Hearables"
title_zh: "无线耳戴设备上的距离选择性听觉增强"
url: "https://arxiv.org/abs/2612.22680"
source_quality: full
topics: [wireless hearables, Bluetooth LE, cooperative microphone array, delay-aware neural network, on-device inference, hearing aids]
topic_primary: on-device-inference
novelty_score: 4
---

## Summary (EN)

The paper (arXiv eess.AS, submitted 14 Dec 2026) turns a pair of hearing-aid-form-factor devices into one cooperative, deep-learning-based microphone array for real-time, distance-based auditory augmentation: speakers close to the wearer are kept and out-of-distance speakers are suppressed. The link carrying the computation is Bluetooth Low Energy (BLE) between the left and right devices, measured on custom hardware. The authors state that this wireless link introduces communication delays of up to 30 ms, far beyond the sub-10 ms processing windows real-time augmentation needs. Instead of removing the delay, they design the neural network on each device to extract spatial cues from the stale audio of the opposite ear.

Each device carries three microphones and one low-power AI accelerator (a GAP9 neural processor) paired with a dedicated BLE module. Raw microphone audio is streamed bidirectionally in 6 ms packets at 16 kHz over a persistent BLE connection; a receive-side jitter buffer fixes the peer-audio delay at 36 ms, and a synchronisation protocol keeps the local and remote streams aligned to within one sample at 16 kHz (62.5 microseconds). The model runs entirely on-device, processing each 6 ms chunk in 5.35 ms with a 10 ms algorithmic latency.

In real-world tests the models attenuate speakers outside 1.5 m by 22.02 dB on average. In speech-in-noise testing with 256 participants, including 42 with sensorineural hearing loss, the system lowered speech reception thresholds by 4-9 dB when target and interfering talkers shared the same direction, and listeners with hearing loss benefited as much as normal-hearing listeners. With their own prescribed amplification they preferred the processed audio on 79 of 88 trials.

## Summary (ZH)

论文（arXiv eess.AS，2026 年 12 月 14 日提交）把一对助听器外形的设备变成一个协同的、基于深度学习的麦克风阵列，实现实时的、按距离区分的听觉增强：保留靠近佩戴者的说话人，抑制距离之外的说话人。承载这一计算的链路是左右设备之间的低功耗蓝牙（BLE），在定制硬件上实测。作者指出，这条无线链路带来最高 30 ms 的通信时延，远超实时增强所需的 10 ms 以内处理窗口。作者没有试图消除这一时延，而是让每个设备上的神经网络从对侧耳朵“过时”的音频中提取空间线索。

每台设备带有三个麦克风和一个低功耗 AI 加速器（GAP9 神经处理器），并配有专用 BLE 模块。原始麦克风音频以 16 kHz、每包 6 ms 的方式在一条持续的 BLE 连接上双向传输；接收端抖动缓冲将对侧音频时延固定为 36 ms，同步协议使本地与远端音频流对齐到一个采样点（16 kHz 下为 62.5 微秒）以内。模型完全在设备端运行，每 6 ms 音频块的处理耗时 5.35 ms，算法时延为 10 ms。

在真实环境测试中，模型对 1.5 m 之外的说话人平均衰减 22.02 dB。在有 256 名受试者（其中 42 名为感音神经性听力损失者）参加的噪声下言语测试中，当目标说话人与干扰说话人方向相同时，该系统使言语接收阈降低 4-9 dB，听力损失者与正常听力者获益相当。在使用各自处方放大的条件下，听力损失受试者在 88 次试听中的 79 次更偏好处理后的音频。

## Key technical points (EN)

- Link: BLE between the two ear devices, measured on custom hardware (GAP9 neural processor plus a dedicated BLE module). The computation is on-device; the link carries raw microphone audio between ears.
- The paper reports BLE delays of up to 20-30 ms (CDF of packet delay across indoor and outdoor environments); the receive-side jitter buffer fixes the peer delay at 36 ms.
- Delay-cooperative network: the model takes the local channels plus peer microphone data delayed by 36 ms and is trained to use that stale audio rather than correct for it.
- Sharing study (simulated, six microphones across both devices): reducing the shared channels from three to one does not substantially degrade signal-level or perceptual metrics, which the authors read as a favourable bandwidth-performance trade-off.
- Latency sweep (real-world): distance perception degrades as inter-device latency grows, yet even at 48 ms the information sharing still gives additional SI-SDR improvement over local-only processing. For occluded speakers on the opposite side of the head, sharing gives a 5.44 dB SI-SDR improvement.
- Timing: 5.35 ms per 6 ms chunk on the on-device accelerator, 10 ms algorithmic latency; synchronisation within one sample at 16 kHz.
- Human study: 256 participants (214 normal-hearing online, 42 with documented bilateral sensorineural hearing loss in person); two models were evaluated, a tiny real-time model on the GAP9 and a larger model with roughly 7 times more parameters that exceeds the GAP9's hardware budget.

## Key technical points (ZH)

- 链路：两侧耳机设备之间的 BLE，在定制硬件（GAP9 神经处理器加专用 BLE 模块）上实测。计算在设备端完成；链路承载的是两耳之间的原始麦克风音频。
- 论文报告 BLE 时延最高为 20-30 ms（室内外多种环境下的包时延 CDF）；接收端抖动缓冲将对侧时延固定为 36 ms。
- 时延协同网络：模型输入为本地通道加上延迟 36 ms 的对侧麦克风数据，并被训练为利用这些“过时”的音频，而不是去校正时延。
- 共享通道研究（仿真，横跨两个设备共六个麦克风）：把共享通道数从三个减到一个，信号级和感知指标没有明显下降，作者据此认为带宽与性能之间的权衡较为有利。
- 时延扫描（真实环境）：设备间时延增大时距离感知会变差，但即使在 48 ms 时，信息共享仍比仅用本地信息带来额外的 SI-SDR 提升。对于位于头部另一侧、被遮挡的说话人，信息共享带来 5.44 dB 的 SI-SDR 提升。
- 时序：设备端加速器处理每 6 ms 音频块耗时 5.35 ms，算法时延 10 ms；同步精度为 16 kHz 下一个采样点以内。
- 人群研究：256 名受试者（214 名正常听力者在线测试，42 名有记录的双侧感音神经性听力损失者现场测试）；评估了两个模型，一个是运行在 GAP9 上的实时小模型，另一个是参数量约为前者 7 倍、超出 GAP9 硬件预算的大模型。

## Why it matters / what's new (EN)

This is a case where the wireless link shapes the neural network design itself: the BLE delay between ear devices is treated as a property of the input rather than an error to remove, and the evaluation sweeps that delay (36 ms in the prototype, tested up to 48 ms) and the number of channels shared over the link. The paper presents it as the first wireless hearable system able to separate speakers that share a direction but differ in distance (the authors' claim). The compute stays on each device, so the entry belongs to connected-device AI on short-range links rather than to offloading. Within this KB it is a Bluetooth LE measurement-grade example for the connected-device AI topic; it pairs a real BLE hardware prototype with a large listening study.

## Why it matters / what's new (ZH)

这是一个无线链路直接决定神经网络设计的例子：耳机设备之间的 BLE 时延被当作输入的固有属性，而不是需要消除的误差，评估中扫描了该时延（原型为 36 ms，最高测试到 48 ms）以及经链路共享的通道数。论文称这是首个能够区分同方向、不同距离说话人的无线耳戴系统（作者自述）。计算仍留在各设备端，因此本条目属于短距链路上的联网设备 AI，而不是卸载。在本知识库中，它是联网设备 AI 主题下一个带 BLE 实测的样例；它将真实的 BLE 硬件原型与大规模听测研究结合在一起。

## Images

![Prototype hearing aids and the cooperative left-right design | 原型助听器与左右耳协同设计](https://arxiv.org/html/2612.22680v1/fig1.png)
![Wireless platform: BLE packet delay, synchronisation offset and power | 无线平台：BLE 包时延、同步偏差与功耗](https://arxiv.org/html/2612.22680v1/fig3.png)
