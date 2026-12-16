---
id: 2026-12-16_arxiv-spl-secure-passive-localization-uwb-dwm3000
date_published: 2026-12-13
date_found: 2026-12-16
type: academic-paper
technology: uwb
title_en: "SPL: Secure Passive Localization from Timed Ranging Exchanges"
title_zh: "SPL：基于定时测距交换的安全被动定位"
url: "https://arxiv.org/abs/2612.20823"
source_quality: full
topics: [UWB, secure-ranging, distance-bounding, TDoA, passive-localization, Qorvo-DWM3000, position-integrity]
topic_primary: uwb-security
topics_secondary: [uwb-ranging]
novelty_score: 3
---

## Summary (EN)
Broadcast positioning such as GNSS lets any number of receivers localize passively but is unauthenticated and easy to spoof, while secure two-way ranging restores integrity but forces every user to transmit. The authors (Veara, Motallebighomi, Ranganathan; cs.CR) present SPL (Secure Passive Localization), in which a small set of authenticated active anchors run a Mutual Multi-Party Group Distance Bounding (MMP-GDB) exchange and an unbounded number of receive-only observers recover their own position by time difference of arrival (TDoA) on the overheard messages, with no system-wide time synchronization.

In the paper's protocol, three anchors run one MMP-GDB round; each observer timestamps six messages, verifies them, derives inter-anchor distances and pseudo-ranges (its clock offset cancels), builds a relative frame and solves for its position. It then compares its own distance estimates against the distance bounds that the anchors sign and reveal, so that attacker-induced delays show up as residuals. The authors analyze spoofing, replay, relay and compromised-anchor adversaries and state two limits: a relay that delays all messages equally passes the check, and a uniform delay by a compromised anchor enlarges distances without detection.

For the evaluation the authors simulate detection and implement SPL on Qorvo DWM3000 UWB modules. In simulation (1.2 ns timing noise), a 10 ns delay on a single message is detected with probability 0.99 at a false-alarm rate below 1%. On hardware in benign line-of-sight operation, observers self-localize to a mean error of 0.070-0.826 m within the anchor formation.

## Summary (ZH)
GNSS 等广播式定位允许任意数量的接收机被动定位，但信号未经认证、易被欺骗；安全双向测距能恢复完整性，却要求每个用户都发射信号。作者（Veara、Motallebighomi、Ranganathan；cs.CR）提出 SPL（Secure Passive Localization）：少量经认证的主动锚点运行互惠多方群组距离界定（MMP-GDB）交换，数量不限的只收不发观察者通过对所听到消息的到达时间差（TDoA）求解自身位置，且无需全系统时间同步。

按论文的协议，三个锚点运行一轮 MMP-GDB；每个观察者对六条消息打时间戳并验证，推出锚点间距离和伪距（其时钟偏移相互抵消），建立相对坐标系并求解位置；随后把自己的距离估计与锚点签名并揭示的距离界限比较，使攻击者引入的延迟表现为残差。作者分析了欺骗、重放、中继和锚点被攻破等对手，并明确两点局限：对所有消息等量延迟的中继能通过检查；被攻破锚点的统一延迟会在不被发现的情况下放大距离。

评估部分，作者通过仿真评估检测能力，并在 Qorvo DWM3000 UWB 模块上实现 SPL。仿真中（1.2 ns 时间噪声），单条消息上 10 ns 的延迟以 0.99 的概率被检测，虚警率低于 1%。硬件上，在良性视距条件下，观察者在锚点编队内自定位的平均误差为 0.070-0.826 m。

## Key technical points (EN)
- **Roles:** active anchors A1-A3 know fixed processing delays and run MMP-GDB (commitment, rapid-bit exchange in a bidirectional ring, verification with signed distance broadcasts); observers listen only, know the anchors' public keys and have free-running clocks.
- **Why a bidirectional ring:** the authors state it gives rank 6 against 7 unknowns, with the remaining term a common start-time shift that does not affect distances or pseudo-ranges; a forward-only repeated ring has rank 4 and fails.
- **Localization:** the anchor triangle fixes a relative frame; two hyperbolas intersect at the observer, with up to two closed-form candidates; temporal tracking or Kalman filtering can resolve the ambiguity.
- **Consistency check:** residuals compare observer-derived distances with anchor-signed bounds; thresholds are kappa times sigma, with kappa = 3 in the simulation (false alarm 0.8%). In the simulation (equilateral 10 m triangle, observer at the centroid, 10^5 trials) a 10 ns delay is detected with probability 0.99, a 5 ns delay with 0.36, and 2 ns is "near undetectable".
- **Hardware:** DWM3000 with nRF52840-DK, Zephyr RTOS, Raspberry Pi 5 control, UWB channel 9, 64 MHz PRF, 128-symbol preamble, 6.8 Mbps, no 802.15.4z scrambled timestamp sequence; anchor response delay 8 ms pre-configured (actual delay shorter by 3.9 ns on average because of the DW3000 time grid).
- **Results (10 runs per configuration, line of sight, indoor track and field facility):** passive position error 0.102 m (5 m sides, centroid), 0.826 m (5 m, midpoint of A1A2), 0.272 m (10 m, centroid), 0.070 m (10 m, midpoint); outside the anchor hull the error was 11.465 m (5 m) and 5.443 m (10 m), which the authors attribute to geometry. The mean of the maximum benign residual stayed at 0.594-0.636 m across all placements. Passive inter-anchor error was 0.561-0.668 m mean versus 0.247-0.256 m for active ranging.
- **Stated limitations:** hardware evaluation covers benign operation only (attack detection was simulated); per-frame logging lengthens the challenge-response interval (a 128-round run takes about 14 s); fixed anchor roles; single line-of-sight venue; 2D only.

## Key technical points (ZH)
- **角色：** 主动锚点 A1-A3 已知固定处理时延，运行 MMP-GDB（承诺、双向环上的快速比特交换、带签名距离广播的验证）；观察者只收不发，已知锚点公钥，时钟自由运行。
- **为何用双向环：** 作者称其对 7 个未知量给出秩 6，剩余一项为公共起始时间偏移，不影响距离和伪距；仅正向重复环的秩为 4，无法求解。
- **定位：** 锚点三角形确定相对坐标系；两条双曲线交于观察者位置，闭式解最多有两个候选；可用时间跟踪或卡尔曼滤波消除歧义。
- **一致性检验：** 残差为观察者推得距离与锚点签名界限之差；阈值为 kappa 乘以 sigma，仿真中 kappa = 3（虚警率 0.8%）。仿真（边长 10 m 的等边三角形、观察者位于中心、10^5 次试验）中，10 ns 延迟的检测概率为 0.99，5 ns 为 0.36，2 ns 为“几乎无法检测”。
- **硬件：** DWM3000 搭配 nRF52840-DK、Zephyr RTOS、Raspberry Pi 5 控制，UWB 9 号信道、64 MHz PRF、128 符号前导码、6.8 Mbps，未使用 802.15.4z 加扰时间戳序列；锚点响应时延预设为 8 ms（受 DW3000 时间栅格影响，实际平均短 3.9 ns）。
- **结果（每种配置 10 次、视距、室内田径场馆）：** 被动定位误差为 0.102 m（边长 5 m、中心）、0.826 m（5 m、A1A2 中点）、0.272 m（10 m、中心）、0.070 m（10 m、中点）；在锚点凸包之外误差为 11.465 m（5 m）和 5.443 m（10 m），作者将其归因于几何构型。良性条件下最大残差的均值在所有位置均为 0.594-0.636 m。被动锚点间距离的平均误差为 0.561-0.668 m，主动测距为 0.247-0.256 m。
- **作者自述的局限：** 硬件评估仅涵盖良性运行（攻击检测通过仿真）；逐帧日志拉长了挑战-响应间隔（128 轮约需 14 s）；锚点角色固定；仅单一视距场地；仅二维。

## Why it matters / what's new (EN)
The paper addresses a gap the authors name directly: no existing approach, in their words, resolves the tension between passive operation and authenticated ranging without fixed infrastructure. It moves the cryptographic and hardware trust to a few anchors and lets observers stay silent. Evidence for the security claim is analytical and simulated; the hardware numbers show only benign-case accuracy. In the KB it sits next to 2026-12-09_arxiv-consensus-secure-cooperative-positioning-uwb-sidelink-broadcast, another UWB secure-positioning prototype on Qorvo hardware.

## Why it matters / what's new (ZH)
论文针对作者明确指出的空白：用他们的话说，现有方法无法在没有固定基础设施的前提下化解被动工作与经认证测距之间的矛盾。它把密码学与硬件信任集中到少数锚点，让观察者保持静默。安全性的依据来自分析与仿真，硬件数据仅展示良性场景下的精度。在知识库中，它与 2026-12-09_arxiv-consensus-secure-cooperative-positioning-uwb-sidelink-broadcast（同样基于 Qorvo 硬件的 UWB 安全定位原型）相邻。

## Images
![SPL message flow: MMP-GDB ring, observer timeline and relative-frame fix | SPL 消息流程：MMP-GDB 环、观察者时间线与相对坐标系定位](https://arxiv.org/html/2612.20823v1/MessageFlow_c.png)
![Experimental setup | 实验布置](https://arxiv.org/html/2612.20823v1/ExperitmentalSetup.png)
