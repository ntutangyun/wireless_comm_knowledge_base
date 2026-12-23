---
id: 2026-12-11_arxiv-ble-advertising-layer-spam-dataset-flipper-zero
date_published: 2026-12-09
date_found: 2026-12-11
type: academic-paper
technology: bluetooth
title_en: "Bluetooth Low Energy in the Crosshairs: An Open Advertising-Layer Dataset and Lessons Learned from Spam Attack Analysis"
title_zh: "聚焦 BLE：开放的广播层数据集及垃圾广播攻击分析的经验教训"
url: "https://arxiv.org/abs/2612.15408"
source_quality: full
topics: [BLE-advertising, spam-attack, Flipper-Zero, dataset, intrusion-detection, address-randomization, proximity-pairing]
topic_primary: bt-security
topics_secondary: [bt-le]
novelty_score: 3
cover: "https://arxiv.org/html/2612.15408v1/figures/spectrum_open.png"
cover_kind: figure
---

## Summary (EN)
This cs.CR paper (Martinez, Rauf and Mohsen; Mercy University and University of Groningen; submitted 9 Dec 2026) addresses BLE advertising spam, in which a programmable radio such as a Flipper Zero broadcasts forged proximity-pairing advertisements that make nearby phones and laptops show unsolicited pairing pop-ups. Because advertisements are neither encrypted nor authenticated, any radio can claim to be any device, so defence falls to monitoring on the advertising channels.

The paper makes three contributions: a comparison of six public BLE datasets (BLEBeacon, BlueTack, SDR4IoT, Bouaru et al., CICIoMT2024, AirTagged) against three criteria (raw link-layer advertisements kept, attack traffic present, realistic device mix); an open dataset of 5,747,012 raw advertisement packets (about 27 h 44 min) captured with an nRF52840 dongle running Nordic's nRF Sniffer, in an unshielded environment with Android, iOS and Windows hosts, ambient IoT devices and a Flipper Zero attacker; and six lessons learned plus open challenges. The captures are released as PCAPNG files on Mendeley Data under CC BY 4.0, with a guide to rebuilding the testbed.

## Summary (ZH)
这篇 cs.CR 论文（Martinez、Rauf、Mohsen；Mercy University 与格罗宁根大学；2026 年 12 月 9 日提交）研究 BLE 广播垃圾攻击：Flipper Zero 等可编程射频设备广播伪造的邻近配对广播，使附近手机和笔记本弹出未经请求的配对提示。由于广播既不加密也不认证，任何射频设备都可以冒充任何设备，因此防御主要依赖对广播信道的监测。

论文有三项贡献：按三项标准（是否保留原始链路层广播、是否包含攻击流量、设备组合是否真实）对比六个公开 BLE 数据集（BLEBeacon、BlueTack、SDR4IoT、Bouaru 等、CICIoMT2024、AirTagged）；发布一个开放数据集，含 5,747,012 个原始广播包（约 27 小时 44 分钟），由运行 Nordic nRF Sniffer 的 nRF52840 USB 适配器在非屏蔽环境中采集，包含 Android、iOS、Windows 主机、环境 IoT 设备和 Flipper Zero 攻击者；并给出六条经验教训与开放问题。数据以 PCAPNG 文件发布于 Mendeley Data，采用 CC BY 4.0 许可，并附带重建测试平台的步骤说明。

## Key technical points (EN)
- Attack families at the advertising layer, as the paper lists them: spam (forged proximity-pairing messages for Apple, Google Fast Pair, Microsoft Swift Pair and Samsung), spoofing (replaying a legitimate device's address and payload), flooding (advertising at the 20 ms minimum from many random addresses) and tracking (following devices with stable addresses or payloads).
- Dataset composition: three extended sessions (two 100 ms spam sessions of about 5.5 to 5.8 h with a fresh random address per event, one 12 h benign session) and four one-hour short sessions (benign baseline, a 20 ms spam session, two 100 ms spam sessions) with address randomization disabled so attacker packets are attributable by address. Each record keeps timestamp, advertising channel, advertiser address, PDU type and full payload. The paper states that only the AirTagged dataset and its own keep raw link-layer advertisements, one record per packet, and that its own is the only one that can track attacks leveraging the advertising layer.
- Lesson on volume: the 20 ms attacker produced about 124 packets/s (68% of traffic in that session), but a 100 ms attacker added only 27 to 28 packets/s, the same as the Windows laptop's own beacons (25 to 27 packets/s), so a frequency-threshold detector that flags it would also flag the laptop.
- Lesson on identity: with address randomization the extended sessions show about 590 distinct advertiser addresses per minute against 11 to 18 in other sessions; with a fixed address one device claims to be Apple, Google, Microsoft and Samsung accessories in turn; the spammer marks every address, even random ones, as public, while genuine public addresses were at most five per session.
- Lesson on labels: the spam app cycles through five or six fixed payload formats; a signature built from them matched the attacker's fixed-address packets with no false positives or negatives in sessions S2 to S4 and attributes 40% and 31% of frames in the two randomized sessions to the attacker.
- Capture caveats: 1.4% to 6.3% of frames fail CRC and, if unfiltered, inflate distinct addresses (91 to 2,581 in the benign baseline); the single-radio nRF52840 caught 95% to 97% of attacker events but on average only 2.7 to 2.9 of three channel copies, so counts are lower bounds. The paper suggests three synchronized sniffers, one per advertising channel.
- Host behaviour (observed, not logged in the dataset): Windows filtered least effectively; Android and Apple devices showed initial pop-ups, then progressive platform filtering with rate-limited pop-ups on a cooldown cycle.

## Key technical points (ZH)
- 论文列出的广播层攻击类型：垃圾（伪造 Apple、Google Fast Pair、Microsoft Swift Pair 和 Samsung 的邻近配对消息）、欺骗（重放合法设备的地址和载荷）、泛洪（以 20 ms 最小间隔、使用大量随机地址广播）和追踪（跟踪地址或载荷长期不变的设备）。
- 数据集构成：三个长时会话（两个约 5.5 至 5.8 小时、每个广播事件使用新随机地址的 100 ms 垃圾会话，以及一个 12 小时的良性会话）和四个一小时短会话（良性基线、一个 20 ms 垃圾会话、两个 100 ms 垃圾会话），短会话关闭地址随机化，因此可按地址归属攻击者数据包。每条记录保留时间戳、广播信道、广播者地址、PDU 类型和完整载荷。论文称只有 AirTagged 数据集和本数据集保留逐包记录的原始链路层广播，且只有本数据集能够追踪利用广播层的攻击。
- 关于流量：20 ms 攻击者产生约 124 包/秒（该会话流量的 68%），而 100 ms 攻击者只增加 27 至 28 包/秒，与 Windows 笔记本自身信标（25 至 27 包/秒）相当，因此能标记它的频率阈值检测器也会标记该笔记本。
- 关于身份：启用地址随机化时，长时会话每分钟约有 590 个不同广播者地址，其他会话为 11 至 18 个；固定地址时，同一设备轮流冒充 Apple、Google、Microsoft 和 Samsung 配件；垃圾发送者把所有地址（包括随机地址）都标记为公共地址，而真实的公共地址每个会话至多五个。
- 关于标注：垃圾应用循环使用五到六种固定载荷格式；据此构建的签名在 S2 至 S4 会话中与攻击者固定地址的数据包完全吻合，无误报和漏报，并在两个随机化会话中把 40% 和 31% 的帧归属于攻击者。
- 采集注意事项：每个会话有 1.4% 至 6.3% 的帧未通过 CRC，若不过滤会虚增不同地址数（良性基线中从 91 增至 2,581）；单射频的 nRF52840 捕获了 95% 至 97% 的攻击者事件，但每个事件三个信道副本平均只收到 2.7 至 2.9 个，因此计数只是下界。论文建议使用三台时钟同步的嗅探器，每台固定在一个广播信道。
- 主机行为（观察所得，未记录在数据集中）：Windows 过滤效果最差；Android 和 Apple 设备先弹出提示，随后平台逐步过滤，并以冷却周期限制弹窗频率。

## Why it matters / what's new (EN)
The KB already holds an earlier paper from the same group on BLE spam and flooding (2026-09-04), which quantified impact and proposed a duty-cycle-randomization defence. This entry is the data-side complement: raw, labelled advertising-layer captures that other researchers can use to build and compare detectors, plus concrete evidence that rate thresholds fail against a patient spammer while address churn, public-address flags and repeated payload signatures do not. Caveats: the dataset uses one attack tool (Flipper Zero) with an off-the-shelf payload set, so payload signatures may not cover a custom attacker (the paper says so); one sniffer misses some channel copies; host reactions are not recorded; and it describes no deployed detector or evaluated classifier. The source is an arXiv preprint (v1) with no journal or venue listed.

## Why it matters / what's new (ZH)
知识库已有同一团队关于 BLE 垃圾与泛洪攻击的早期论文（2026-09-04），该文量化了影响并提出占空比随机化防御。本条目是其数据侧的补充：提供原始、带标注的广播层抓包，供其他研究者构建和比较检测器，并给出具体证据：对耐心的垃圾发送者，速率阈值失效，而地址频繁变化、公共地址标志和重复载荷签名仍然有效。注意：数据集只使用一种攻击工具（Flipper Zero）及其现成载荷集合，因此载荷签名可能无法覆盖自定义攻击者（论文自己也这样指出）；单个嗅探器会漏掉部分信道副本；主机反应未被记录；论文未描述已部署的检测器或经过评估的分类器。来源为 arXiv 预印本（v1），未注明期刊或会议。

## Images
No figures are embedded; see the arXiv HTML rendering (https://arxiv.org/html/2612.15408v1) for the testbed diagram and traffic-composition charts.
