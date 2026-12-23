---
id: 2026-12-09_arxiv-consensus-secure-cooperative-positioning-uwb-sidelink-broadcast
date_published: 2026-12-06
date_found: 2026-12-09
type: academic-paper
technology: uwb
title_en: "CONSENSUS: Secure Cooperative Positioning for Autonomous Systems"
title_zh: "CONSENSUS：面向自主系统的安全协作定位"
url: "https://arxiv.org/abs/2612.09281"
source_quality: full
topics: [UWB, secure-ranging, secure-positioning, two-way-ranging, 802.15.4z, Qorvo-DWM3001CDK, sidelink, position-integrity]
topic_primary: uwb-security
topics_secondary: [uwb-ranging]
novelty_score: 3
cover: "https://arxiv.org/html/2612.09281v1/CON-main.png"
cover_kind: figure
---

## Summary (EN)

The paper (CISPA Helmholtz Center for Information Security; Arslan Mumtaz and Mridula Singh; arXiv comments: 20 pages) addresses secure positioning for large fleets of autonomous devices. Conventional secure positioning needs authenticated two-way ranging (TWR) between every device (UE) and several trusted infrastructure anchors, so the infrastructure's ranging load grows with the number of UEs and the update rate. CONSENSUS combines three measurement types: authenticated anchor-UE TWR, sidelink TWR between nearby UEs, and one-way anchor broadcasts. It checks the UE positions jointly with geometric constraints, and the paper asks how many anchor-UE TWRs these cheaper measurements can replace without losing position integrity.

The paper's analysis, proved geometrically with the main results machine-checked in Lean 4, finds that one shared sidelink can replace one anchor-UE TWR per UE in a two-UE configuration under suitable geometry, but that sidelink-only replacement fails for three UEs because the UEs can be manipulated jointly. Adding one-way broadcasts, combined with one anchor-UE TWR into a sum-of-distances constraint that an attacker cannot reduce, brings the requirement down to one anchor-UE TWR per UE. A third scheme, region containment, handles changing UE geometries.

The evaluation has two parts. A four-robot prototype uses Qorvo DWM3001CDK UWB radios with the secure ranging PHY of IEEE 802.15.4z; robots follow programmed paths, additional UWB nodes act as fixed anchors, and ground truth is from video. A 5G-LENA (ns-3, NR sidelink Mode 2) system-level simulation measures the network-scale cost. In the prototype, all four evaluated configurations reach a median position error of about 5 cm with the 90th percentile below 12 cm. In 5G-LENA at N=1000 UEs and a 5 m position-change budget, the supported UE speed is up to 2.9 m/s for the infrastructure-only baseline (Scheme A), 6.7 m/s for Scheme II and 8.4 m/s for Scheme III.

## Summary (ZH)

论文（CISPA Helmholtz 信息安全中心；Arslan Mumtaz、Mridula Singh；arXiv 备注：20 页）研究大规模自主设备群的安全定位。传统安全定位需要每个设备（UE）与多个可信基础设施锚点做认证双向测距（TWR），因此基础设施的测距负载随 UE 数量和更新率增长。CONSENSUS 结合三类测量：认证的锚点-UE TWR、邻近 UE 之间的侧链路 TWR，以及锚点的单向广播，并用几何约束联合校验各 UE 的位置；论文探讨这些成本更低的测量可以在不损失位置完整性的前提下替代多少锚点-UE TWR。

论文的分析以几何方式证明，主要结果在 Lean 4 中做了机器检查：两个 UE 时，在合适的几何布局下，一条共享侧链路可替代每个 UE 的一次锚点-UE TWR；但三个 UE 时仅用侧链路替代会失败，因为 UE 可被联合操纵。再加入单向广播，并与一次锚点-UE TWR 组合成攻击者无法缩小的距离和约束，即可把要求降到每个 UE 一次锚点-UE TWR。第三种方案"区域包含"用于应对变化的 UE 几何布局。

评估分两部分。四机器人原型使用 Qorvo DWM3001CDK UWB 无线电和 IEEE 802.15.4z 的安全测距物理层；机器人沿预设路径运动，另有 UWB 节点充当固定锚点，真值来自视频。5G-LENA（基于 ns-3、NR 侧链路 Mode 2）系统级仿真衡量网络规模的开销。原型中四种被评估配置的位置误差中位数约为 5 cm，90 分位低于 12 cm。在 5G-LENA 中，N=1000 个 UE、5 m 位置变化预算下，可支持的 UE 速度最高为：仅基础设施基线（方案 A）2.9 m/s，方案 II 为 6.7 m/s，方案 III 为 8.4 m/s。

## Key technical points (EN)

- Threat model: the adversary can intercept, suppress, replay, relay, inject and delay signals, with different delays per link and coordination across UEs, but cannot forge authenticated content or reduce a ranging distance. Distance reduction is assumed to be prevented by the underlying secure ranging (802.15.4z secure PHY in the prototype); ranging keys must stay inside tamper-resistant hardware, since a compromised ranging module breaks the proofs.
- Joint position manipulation: sidelink TWR alone does not constrain UEs against fixed infrastructure, so several UEs can be moved together while their mutual distances stay the same or grow. One-way broadcasts alone can be shortened or lengthened; combined with one TWR to another anchor they give a sum of distances that cannot shrink.
- Verification availability depends on geometry. In a Paris deployment built from OpenCellID base-station locations and OpenStreetMap roads, Scheme I and Scheme III go from 34.2% availability at N=1000 UEs to 81.3% at N=20000, against 94.8% for the infrastructure-only baseline; Scheme II reaches only 7.6% at N=20000. In 3D simulation, growing the cooperating group for Scheme III from two to eight UEs raises availability from about 71% to about 87-89% (Table I).
- Prototype detection: the benign feasible region has a diameter of about 50 cm; a 60 cm acceptance threshold gave no false rejections over 150 benign rounds. Under 36,000 simulated positive-delay attack trials built from measured residuals, the false-acceptance rate falls quickly with realized position error, and Schemes II and III track each other closely.
- Network cost in 5G-LENA at N=1000: the busiest anchor serves about 1000 TWR operations for Scheme A, 430 for Scheme II and 350 for Scheme III, giving verification times of 1746, 750 and 596 ms after HARQ retransmissions. In the prototype, antenna directionality sometimes blocked reception from all three anchors, which affects the schemes that need links to all three.
- Stated limits: the formal result assumes noiseless measurements, so the prototype uses a calibrated threshold instead; in the evaluated deployments sidelink capacity becomes the next scalability limit.

## Key technical points (ZH)

- 威胁模型：攻击者可截获、抑制、重放、中继、注入和延迟信号，各链路的延迟可不同并可跨 UE 协同，但不能伪造认证内容，也不能缩小测距距离。缩距攻击假定由底层安全测距阻止（原型使用 802.15.4z 安全物理层）；测距密钥须保存在防篡改硬件内，否则测距模块被攻破会使证明失效。
- 联合位置操纵：仅靠侧链路 TWR 无法把 UE 约束到固定基础设施上，因此多个 UE 可被一起移动而彼此距离保持不变或变大。单向广播单独使用时可被缩短或拉长；与到另一锚点的一次 TWR 组合后，得到不会变小的距离和。
- 校验可用性取决于几何布局。在由 OpenCellID 基站位置和 OpenStreetMap 道路构建的巴黎部署中，方案 I 与方案 III 的可用性从 N=1000 个 UE 时的 34.2% 提升到 N=20000 时的 81.3%，仅基础设施基线为 94.8%；方案 II 在 N=20000 时只有 7.6%。在 3D 仿真中，方案 III 的协作组从两个 UE 增加到八个 UE，可用性从约 71% 升至约 87%-89%（表 I）。
- 原型检测：良性可行区域直径约 50 cm；60 cm 的接受阈值在 150 轮良性测量中没有误拒。在由实测残差构造的 36,000 次正向延迟攻击仿真试验中，误接受率随实际位置误差迅速下降，方案 II 与方案 III 的曲线非常接近。
- 5G-LENA 中 N=1000 的网络开销：负载最重的锚点需处理的 TWR 次数，方案 A 约 1000 次，方案 II 约 430 次，方案 III 约 350 次；计入 HARQ 重传后，校验时间分别为 1746、750 和 596 ms。原型中，天线方向性有时导致无法接收全部三个锚点的信号，这会影响需要与三个锚点都建链的方案。
- 论文自述的局限：形式化结果假设测量无噪声，因此原型改用标定的阈值；在所评估的部署中侧链路容量成为下一个可扩展性限制。

## Why it matters / what's new (EN)

The paper's stated gap is that secure-positioning schemes rely on dedicated authenticated TWR between each UE and several trusted anchors, so the infrastructure load grows with the number of UEs and the update rate, while the cheaper sidelink and broadcast measurements are not secure on their own. CONSENSUS characterizes when they can be combined safely and where sidelink-only replacement is impossible. The UWB part is a small four-robot testbed with video ground truth; the network-scale numbers come from a 5G NR sidelink simulation rather than UWB hardware.

## Why it matters / what's new (ZH)

论文指出的空白是：安全定位方案依赖每个 UE 与多个可信锚点之间的专用认证 TWR，基础设施负载随 UE 数量和更新率增长，而成本更低的侧链路与广播测量单独使用时并不安全。CONSENSUS 刻画了二者何时可以安全组合，以及仅用侧链路替代在何处不可能。其 UWB 部分是带视频真值的小型四机器人测试平台；网络规模的数据来自 5G NR 侧链路仿真，而非 UWB 硬件。
