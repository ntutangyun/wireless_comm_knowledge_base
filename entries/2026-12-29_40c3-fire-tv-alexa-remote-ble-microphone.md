---
id: 2026-12-29_40c3-fire-tv-alexa-remote-ble-microphone
date_published: 2026-12-29
date_found: 2026-12-29
type: industry-news
technology: bluetooth
title_en: "40C3 talk: a researcher turns the Fire TV Alexa Voice Remote into a microphone that streams audio over Bluetooth LE"
title_zh: "40C3 演讲：研究者将 Fire TV 的 Alexa 语音遥控器变为经低功耗蓝牙外传音频的麦克风"
url: "https://events.ccc.de/congress/2026/hub/event/40c3-2662-always-listening-turning-amazon-s-firetv-stick-into-an-over-the-air-spying-device/"
source_quality: full
topics: [BLE, pairing, GATT, OTA-update, firmware-security, voice-remote, 40C3]
topic_primary: bt-security
topics_secondary: [bt-le]
novelty_score: 4
cover: "assets/2026-12-29_40c3-fire-tv-alexa-remote-ble-microphone/slide16-remote-software-stack.png"
cover_kind: figure
---

## Summary (EN)

The 40th Chaos Communication Congress programme lists a talk on 29 December 2026 by independent security researcher Gian Carlo Martinelli (Hexpwn) on the Alexa Voice Remote that ships with Fire TV devices. The remote has a microphone and a Bluetooth radio, talks to the Fire TV Stick over Bluetooth Low Energy, and is built on a Cypress/Infineon CYW20735 Bluetooth 5.0 system-on-chip. The published slides describe two separate attack chains, from 2021 and 2026, both ending in the researcher's own code running on the remote. The findings below are the researcher's claims.

The 2021 chain abused the over-the-air firmware update: a time-of-check to time-of-use flaw let an image that Amazon had not signed pass the signature check. The slides record a report on 8 October 2021, an 18,000 US dollar bounty and a fix placed into production on 21 April 2022. Microphone capture was not completed at that time.

The 2026 chain combines two weaknesses. The remote accepted a fresh "Just Works" pairing from a device presenting the address of the Fire TV Stick it was already bonded to, and a record used by the remote's infrared function could overflow a fixed-size buffer. According to the slides, the attacker waits for the user's ordinary wake-up key press, which makes the remote advertise for the Stick; the attacker then pairs and plants the record, and a later key press runs the planted code, which turns on the microphone and streams voice frames over the attacker's BLE link. The abstract says the attack needs no deliberate action from the victim, survives pulling the batteries out and works on current firmware.

The slides report the 2026 issue to Amazon through HackerOne on 26 June 2026, triage on 2 July, a lowering of severity from Critical to High on 28 July "due to the proximity-based nature of the attack" with a 7,000 US dollar bounty, and closure on 14 September with no comment, which the slides mark as "resolved (?)". The sources read for this entry include no vendor statement or independent confirmation.

## Summary (ZH)

第 40 届混沌通信大会（40C3）日程列有独立安全研究者 Gian Carlo Martinelli（Hexpwn）2026 年 12 月 29 日的演讲，对象是随 Fire TV 设备附带的 Alexa 语音遥控器。该遥控器带有麦克风和蓝牙射频，通过低功耗蓝牙与 Fire TV Stick 通信，主控为 Cypress/Infineon 的 CYW20735 蓝牙 5.0 单芯片。公开的幻灯片介绍了 2021 年和 2026 年两条相互独立的攻击链，结果都是让研究者自己的代码在遥控器上运行。以下发现均为研究者本人的说法。

2021 年的攻击链利用空中固件升级流程中的“检查时间与使用时间不一致”（TOCTOU）缺陷，使未经 Amazon 签名的镜像通过了签名检查。幻灯片记载：2021 年 10 月 8 日提交报告，获得 1.8 万美元赏金，修复于 2022 年 4 月 21 日进入生产环境。当时并未完成麦克风窃听部分。

2026 年的攻击链结合了两个弱点：遥控器接受了出示其已绑定 Fire TV Stick 地址的设备发起的全新“Just Works”配对；遥控器红外功能使用的一种记录可使一个固定大小的缓冲区溢出。幻灯片称，攻击者等待用户日常的唤醒按键，该按键使遥控器发出寻找 Stick 的广播；攻击者随后完成配对并植入记录，之后的一次按键使植入代码运行，打开麦克风并经攻击者的 BLE 链路传出语音帧。演讲摘要称该攻击无需受害者任何刻意操作，拔掉电池后依然存在，且在当前固件上有效。

幻灯片记载，2026 年的问题于 6 月 26 日经 HackerOne 报告给 Amazon，7 月 2 日完成分类；7 月 28 日“因攻击需要邻近距离”将严重级别由严重（Critical）下调为高（High），赏金 7,000 美元；9 月 14 日关闭，未附说明，幻灯片标注为“resolved (?)”。本条目所读资料中没有厂商声明或独立验证。

## Key technical points (EN)

- **Target**: Alexa Voice Remote with a CYW20735 (Arm Cortex-M4) running a ThreadX-based stack; the 2026 work used a Fire TV Stick 4K Max remote with the same chip as in 2021.
- **Bond handling**: per the slides, the pairing code did not check for an existing bond, so the new keys replaced the Stick's bond.
- **Address exposure**: on reconnection the remote sends directed advertising that carries the Stick's public Bluetooth address unencrypted.
- **Audio path**: once running, the code uses the remote's own microphone-start routine, and the remote streams Opus/CELT voice frames over BLE.
- **Persistence**: the planted record is stored in serial flash, not RAM.
- **AI assistance**: the 2026 work used an AI coding agent and took about ten days, against about five months part-time by hand in 2021.

## Key technical points (ZH)

- **目标设备**：采用 CYW20735（Arm Cortex-M4）、运行基于 ThreadX 软件栈的 Alexa 语音遥控器；2026 年的研究使用 Fire TV Stick 4K Max 的遥控器，芯片与 2021 年相同。
- **绑定处理**：据幻灯片，配对代码不检查是否已存在绑定，新密钥因此替换了 Stick 的绑定。
- **地址暴露**：遥控器重连时发送定向广播，其中以明文携带 Stick 的公共蓝牙地址。
- **音频路径**：代码运行后调用遥控器自身的麦克风启动流程，遥控器经 BLE 传出 Opus/CELT 语音帧。
- **持久性**：植入的记录保存在串行闪存中，而非 RAM。
- **AI 辅助**：2026 年的工作使用了 AI 编程智能体，耗时约十天；2021 年纯手工、业余时间约五个月。

## Why it matters / what's new (EN)

In this case the point of entry is the Bluetooth LE accessory rather than the host it pairs with: per the slides, the remote accepted a new pairing under an address it was already bonded to, which gave the attacker the write path needed to plant the oversized record. The slides also name voice remotes on pay-TV platforms as a related device class, without reporting a tested flaw in them.

## Why it matters / what's new (ZH)

本例的入口是低功耗蓝牙配件本身，而非与之配对的主机：据幻灯片，遥控器接受了以已绑定地址发起的新配对，使攻击者获得植入超长记录所需的写入路径。幻灯片还提到付费电视平台的语音遥控器属于同类设备，但未报告在这些设备上测试到的缺陷。

## Images

![Software stack of the Alexa Voice Remote (slide 16 of the talk) | Alexa 语音遥控器的软件栈（演讲幻灯片第 16 页）](assets/2026-12-29_40c3-fire-tv-alexa-remote-ble-microphone/slide16-remote-software-stack.png)
