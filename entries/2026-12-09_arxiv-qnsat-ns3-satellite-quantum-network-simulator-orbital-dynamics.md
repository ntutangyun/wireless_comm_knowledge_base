---
id: 2026-12-09_arxiv-qnsat-ns3-satellite-quantum-network-simulator-orbital-dynamics
date_published: 2026-12-06
date_found: 2026-12-09
type: academic-paper
technology: satellite
title_en: "QNSat: A Discrete-Event Simulator for Satellite Quantum Networks with Orbital Dynamics and a Full Classical Network Stack"
title_zh: "QNSat：含轨道动力学与完整经典网络协议栈的卫星量子网络离散事件仿真器"
url: "https://arxiv.org/abs/2612.09938"
source_quality: full
topics: [satellite quantum network, entanglement distribution, entanglement swapping, ns-3, DSS-SIM, discrete-event simulation, LEO]
topic_primary: leo-constellations
topics_secondary: []
novelty_score: 3
---

## Summary (EN)

Joan A. Ruiz-de-Azua and colleagues (Universitat Politècnica de Catalunya-BarcelonaTech) present QNSat, a discrete-event simulator for satellite quantum networks built as an extension of DSS-SIM on ns-3. It runs three coupled aspects in one engine: Kepler-propagated orbital dynamics that decide when links exist and how range-dependent channel transmissivity varies; a quantum stack that represents entangled pairs as Werner states, applies loss-driven per-attempt success from the link budget, per-half depolarising or dephasing memory decay and entanglement swapping; and the unmodified ns-3 classical protocol stack, over which heralding messages travel as ordinary IP packets so that serialization, queueing and propagation delays emerge from the simulated network instead of an assumed delay.

The paper compares itself with other simulators only on verifiable feature differences: general-purpose quantum-network simulators use static terrestrial topologies, and the satellite-oriented tools it cites abstract the classical network to fixed delays. It does not compare performance against them.

The reference scenario is one LEO satellite swapping entanglement between two ground stations 300 km apart. Validation is against closed-form predictions: per-attempt success and channel loss against the link budget; fidelity bookkeeping against the decay and swap rules (residuals at rounding level); and the entanglement rate of the two-link swapping chain against a memory-inclusive bound derived from Little's law, which extends a published satellite-link model to failure by timeout. With light-time heralding, one pass heralds 3,328,706 pairs on link 1 and 3,328,303 on link 2, which is 0.872 and 0.909 of the integrated per-link bound; the chain with both links in view reaches 0.992 of its bound. When heralds are carried over a simulated 1 Gbit/s radio link, the pass yields 177 more heralded pairs than with light-time heralding and the two modes are equivalent; at lower rates (1 Mbit/s and 9.6 kbit/s) the radio link changes the outcome; at 1 Mbit/s each link heralds 12.9 times fewer pairs than with light-time heralding, because swap heralds queue at the satellite and occupy ground memory slots.

## Summary (ZH)

巴塞罗那加泰罗尼亚理工大学（UPC）的 Joan A. Ruiz-de-Azua 等人提出 QNSat，一个在 ns-3 上基于 DSS-SIM 扩展的卫星量子网络离散事件仿真器。它在同一引擎中耦合三个方面：开普勒传播的轨道动力学，决定链路何时存在及随距离变化的信道透射率；量子协议栈，以 Werner 态表示纠缠对，按链路预算的损耗驱动每次尝试的成功率，应用逐半对的退极化或退相位存储器衰减以及纠缠交换；以及未修改的 ns-3 经典协议栈，预告（heralding）消息作为普通 IP 包传输，其序列化、排队和传播时延由仿真网络产生，而非假设值。

论文仅就可验证的功能差异与其他仿真器比较：通用量子网络仿真器采用静态地面拓扑，所引卫星类工具将经典网络抽象为固定时延；文中不与它们比较性能。

参考场景为一颗低轨卫星在相距 300 km 的两个地面站之间做纠缠交换。验证对象是闭式预测：每次尝试成功率与信道损耗对照链路预算；保真度记账对照衰减与交换规则（残差在舍入误差量级）；两链路交换链的纠缠速率对照由 Little 定律导出的含存储器上界，该上界把已发表的卫星链路模型扩展到超时失败。采用光传播时延预告时，一次过境在链路 1 和链路 2 上分别预告 3,328,706 和 3,328,303 个纠缠对，占各链路积分上界的 0.872 和 0.909；两链路同时可见时交换链达到其上界的 0.992。预告经 1 Gbit/s 仿真无线链路传输时，一次过境比光时延预告多预告 177 对，两种模式等效；速率较低时（1 Mbit/s 和 9.6 kbit/s）无线链路会改变结果；在 1 Mbit/s 下，每条链路预告的纠缠对数降至光时延预告的约 1/12.9，因为交换预告在卫星处排队并占用地面存储槽。

## Key technical points (EN)

- **Base:** DSS-SIM on ns-3 with eight added quantum-stack layers (qubit/state, entanglement source and transducer, multi-slot memory, and others).
- **Validation:** closed-form checks on loss, fidelity bookkeeping and chain rate; code, run configurations and analysis scripts are stated to be public.
- **Stated limitations:** single LEO satellite and no constellation swapping chain; one random seed per validation run; ideal retrieval and Bell-state measurement; radio link without bit errors or interference; no mixed-state representation beyond per-half Werner decay.

## Key technical points (ZH)

- **基础：** 在 ns-3 上基于 DSS-SIM，新增八个量子协议栈层（量子比特/状态、纠缠源与转换器、多槽存储器等）。
- **验证：** 对损耗、保真度记账和交换链速率做闭式核对；文中称代码、运行配置和分析脚本公开。
- **所述局限：** 仅单颗低轨卫星，未仿真星座交换链；每次验证仅一个随机种子；理想读取和 Bell 态测量；无线链路不含误码和干扰；除逐半 Werner 衰减外不表示混合态。

## Why it matters / what's new (EN)

QNSat's stated difference from other tools is that the classical heralding network is part of the model, so its effect can be measured by switching heralding modes while holding the physics fixed. It is a simulator paper, with validation against analytical bounds rather than field data.

## Why it matters / what's new (ZH)

QNSat 自述的区别在于经典预告网络是模型的一部分，因此可以在保持物理不变的情况下切换预告模式来度量其影响。这是一篇仿真器论文，验证对象是解析上界而非外场数据。
