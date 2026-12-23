---
id: 2026-12-11_arxiv-ris-assisted-wireless-physical-neural-network-emulability-over-the-air-inference
date_published: 2026-12-09
date_found: 2026-12-11
technology: edge-ai
type: academic-paper
title_en: "On the Physical Emulability of RIS-Assisted Over-the-Air Neural Computation"
title_zh: "RIS 辅助空中神经计算的物理可仿真性"
url: "https://arxiv.org/abs/2612.15405"
source_quality: full
topics: [wireless-physical-neural-network, reconfigurable-intelligent-surface, analog-activation, emulation-fidelity, classification-reliability-bound]
topic_primary: over-the-air-computation
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2612.15405v1/system_model.png"
cover_kind: figure
---

## Summary (EN)

Mohamed Seif and Radwa Sultan study wireless physical neural networks (WPNNs), which use wireless propagation to carry out neural-network computations directly in the analog domain. Their letter looks at how channel programmability, emulation fidelity of a target network and inference reliability interact, for a reconfigurable-intelligent-surface (RIS)-assisted WPNN with an analog nonlinear activation. They formulate an input-aware emulation problem, characterise the limits imposed by a finite RIS size and phase-only control, give a necessary condition for full local controllability, derive an idealised scaling law between emulation distortion and physical programmability, and establish a classification-reliability bound that accounts for channel emulation error, receiver noise and analog-activation mismatch. The paper is marked as under submission for possible IEEE publication.

Link: a simulated MIMO channel, not an over-the-air measurement. The setup uses 32 transmit and 8 receive antennas, a Rician direct channel with a 3 dB Rician factor, MNIST images (784 inputs, split into 13 transmit blocks) and a Rapp-model analog activation, with a digital reference network trained with Adam as the target.

The numerical results show a transition between a noise-limited regime and an emulability-limited regime as transmit SNR grows, and the authors present physical programmability as what recovers digital inference performance.

## Summary (ZH)

Mohamed Seif 和 Radwa Sultan 研究无线物理神经网络（WPNN），即利用无线传播在模拟域直接完成神经网络计算。这篇快报针对带有模拟非线性激活的可重构智能表面（RIS）辅助 WPNN，考察信道可编程性、目标网络的仿真保真度与推理可靠性之间的相互作用。作者提出了输入感知的仿真问题，刻画了有限 RIS 尺寸和纯相位控制带来的限制，给出完全局部可控性的必要条件，推导了仿真失真与物理可编程性之间的理想化标度律，并建立了同时考虑信道仿真误差、接收机噪声和模拟激活失配的分类可靠性界。论文注明已投稿，拟在 IEEE 发表。

所经链路：仿真的 MIMO 信道，不是空口实测。设置为 32 根发射天线、8 根接收天线，直射信道为莱斯衰落（莱斯因子 3 dB），使用 MNIST 图像（784 维输入，分成 13 个发射块）和 Rapp 模型模拟激活，目标是用 Adam 训练的数字参考网络。

数值结果显示，随着发射 SNR 提高，系统从噪声受限区间过渡到仿真能力受限区间；作者认为恢复数字推理性能所依靠的是物理可编程性。

## Key technical points (EN)

- The computation happens in the channel itself: the transmitted signal, the RIS phase configuration and the receive-side analog activation together emulate the first layer of a digital network, followed by a fixed digital classification head.
- Phase-only RIS control and a finite number of elements limit which linear maps the channel can emulate; the paper gives a scaling law linking distortion to that programmability.
- The classification bound combines three error sources: channel emulation error, receiver noise and analog-activation mismatch.
- The work is analytical plus numerical on MNIST; no hardware or over-the-air experiment is reported.

## Key technical points (ZH)

- 计算发生在信道本身：发射信号、RIS 相位配置和接收端模拟激活共同仿真数字网络的第一层，之后接固定的数字分类头。
- 纯相位 RIS 控制和有限的单元数限制了信道能仿真的线性映射；论文给出了把失真与该可编程性联系起来的标度律。
- 分类界综合了三类误差来源：信道仿真误差、接收机噪声和模拟激活失配。
- 工作以解析加 MNIST 数值仿真为主，未报告硬件或空口实验。

## Why it matters / what's new (EN)

Here the propagation channel itself performs part of the computation (the paper describes this as integrating communication with inference). The contribution is a set of limits and a scaling law under idealised assumptions and a simulated channel, so it indicates what physical programmability must achieve rather than demonstrating a working radio-domain network.

## Why it matters / what's new (ZH)

此处由传播信道本身完成部分计算（论文称之为将通信与推理融合）。贡献是在理想化假设和仿真信道下得到的一组界限与标度律，指出物理可编程性需要达到什么水平，而不是演示了一个可工作的射频域网络。

## Images

None.
