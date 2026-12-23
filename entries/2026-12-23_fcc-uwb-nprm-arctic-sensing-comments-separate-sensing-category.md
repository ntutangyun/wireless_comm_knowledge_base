---
id: 2026-12-23_fcc-uwb-nprm-arctic-sensing-comments-separate-sensing-category
date_published: 2026-12-02
date_found: 2026-12-23
type: industry-news
technology: uwb
title_en: "Arctic Sensing's comments on the FCC UWB NPRM (ET Docket 26-245): a separate sensing category with no listen-before-talk, no 1%-per-24-hours cap and -31.3 dBm/MHz indoors"
title_zh: "Arctic Sensing 对 FCC UWB NPRM（ET Docket 26-245）的意见：单设感知类别，不要求先听后说、不设 24 小时 1% 上限，室内 -31.3 dBm/MHz"
url: "https://www.fcc.gov/ecfs/document/26110085740/1"
source_quality: full
topics: [FCC, Part-15, UWB, IR-UWB, radar, sensing, regulatory, spectrum-policy, ET Docket 26-245]
topic_primary: uwb-radar
topics_secondary: [uwb-ranging]
novelty_score: 3
cover: "assets/2026-12-23_fcc-uwb-nprm-arctic-sensing-comments-separate-sensing-category/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Arctic Sensing AS, which designs, manufactures and sells impulse-radio UWB radar sensors and says it was established in 2025 as a spin-out from Novelda AS, filed comments on 2 December 2026 in the FCC's UWB Part 15 rulemaking (ET Docket 26-245, NPRM FCC 26-66, released 1 October 2026). This entry summarises the filing, read in full from the FCC file server. It supports replacing "regulation by waiver" with durable, technology-neutral rules and concentrates on how the proposals would work for sensing devices, which it describes as devices that detect and characterise targets by processing reflections of their own emissions. Its current products target a bandwidth of 4 GHz and may be indoor or outdoor and portable or fixed.

The filing makes eight requests: a general relaxation of the Subpart F rules, including the modernised measurement procedures; changes to Sections 15.517 and 15.519 that are additive, so existing indoor and hand-held pathways stay available unchanged; elimination of the Section 15.525 written-coordination requirement; a UWB sensing device category separate from the event-driven category proposed in the NPRM; sensing-specific safeguards (no listen-before-talk, no 1%-per-24-hours duty-cycle cap, antenna directivity as the alternative safeguard if one is needed); permission for fixed outdoor installation of sensing devices subject to physical safeguards; up to 10 dB higher average EIRP (-31.3 dBm/MHz) for indoor sensing devices in 6.0-8.5 GHz; and confirmation that a sensing device satisfies the ten-second and manual-switch rules by monitoring the validity of the reflected data it receives.

## Summary (ZH)
Arctic Sensing AS 设计、制造并销售脉冲无线电 UWB 雷达传感器，自称于 2025 年从 Novelda AS 分拆成立。该公司于 2026 年 12 月 2 日向 FCC 提交意见，回应 UWB Part 15 修订程序（ET Docket 26-245，NPRM FCC 26-66，2026 年 10 月 1 日发布）。本条目概述该文件（已从 FCC 文件服务器完整阅读）。Arctic Sensing 支持以持久的、技术中立的规则取代“靠豁免监管”，并重点讨论这些提议对感知设备的影响；文件把感知设备描述为通过处理自身发射信号的反射来探测并表征目标的设备。其现有产品以 4 GHz 带宽为目标，可用于室内或室外、便携或固定场景。

文件提出八项请求：整体放宽 Subpart F 规则，包括采用更新的测量程序；对第 15.517 条和第 15.519 条的修改应是“增量式”的，使现有室内与手持路径保持不变；取消第 15.525 条的书面协调要求；设立与 NPRM 中事件驱动类别相区别的 UWB 感知设备类别；对感知设备采用专门的保护措施（不要求先听后说、不设每 24 小时 1% 的占空比上限，若需要进一步保护则以天线方向性作为替代）；在有物理保护措施的前提下允许感知设备固定室外安装；6.0-8.5 GHz 室内感知设备的平均 EIRP 最多提高 10 dB（-31.3 dBm/MHz）；并确认感知设备通过监测所接收反射数据的有效性即满足十秒规则与手动开关规则。

## Key technical points (EN)
- **Additive changes:** Arctic Sensing asks that Sections 15.517 (indoor) and 15.519 (hand-held) remain available certification pathways with any amendments limited to relaxations, that new-category conditions (such as a 1% 24-hour duty-cycle cap, mounting limits or session rules) not be imported into them, and that manufacturers choose the section that fits a product.
- **Indoor power:** up to 10 dB higher average EIRP, i.e. -31.3 dBm/MHz with a 10 dBm peak in 50 MHz, in 6.0-8.5 GHz for sensing devices under Section 15.517. The filing says ECC Decision (06)04, as amended in 2022, has permitted these levels in Europe for indoor-only devices under networked or controlled operation with a duty cycle of up to 5% per second; limits outside 6.0-8.5 GHz, including in the GNSS bands, would stay unchanged.
- **Sensing category:** defined by function (sensing through reflected energy), not by the type of processing, so that AI-enabled sensing is covered without a separate "AI" class; any modulation (impulse, FMCW, stepped frequency) meeting the bandwidth and emission limits, measured in normal operating mode; continuous or periodic sensing, with no event-driven session requirement; no user-eligibility restrictions; local links between sensing nodes and a controller permitted, no wide-area networks.
- **No listen-before-talk:** the filing gives four reasons: UWB devices at or below -41.3 dBm/MHz are near the thermal noise floor, so energy sensing cannot reliably detect other UWB devices or incumbent receivers; radar processing relies on regular coherent frame timing, which random back-off would disrupt; it adds cost without benefit; and ECC/DEC/(06)04 does not require it for generic UWB use.
- **Duty cycle:** a 1% cap over 24 hours allows only 14.4 minutes of transmission per day (the filing's figure), which suits a door lock used ten times a day but not a sensor watching a room around the clock; if a cap is adopted it should count only actual transmitter on-time (for impulse radio, the pulse on-time), not frame or session duration. The filing cites Bosch's proposal as showing 24-hour motion detection with a pulse-level duty cycle under 1%.
- **Fixed outdoor sensing:** governed by physical and technical safeguards: main beam directed to the sensing zone and tilted downward, a maximum mounting height for general installations (greater heights with downward tilt or reduced EIRP), antenna patterns limiting radiation toward the zenith and horizon, and no wide-area networking. The filing says the European framework allows mounting heights up to 10 m and requires directive, down-tilted antennas above 2.5 m.
- **Ten-second and manual-switch rules:** a sensing device complies if it continuously checks that the reflected data are valid and stops transmitting within 10 seconds when they are not; the filing gives three example validity tests (reflections above a minimum level and coherent with the transmitted waveform; a reflection profile consistent with the configured sensing zone; no fault in the receive and processing chain), and suggests devices could drop to a lower frame rate when no target is present.

## Key technical points (ZH)
- **增量式修改：** Arctic Sensing 请求保留第 15.517 条（室内）和第 15.519 条（手持）作为可用的认证路径，对其修订仅限于放宽；不要把新类别的条件（如 24 小时 1% 占空比上限、安装限制或会话规则）引入这两条；并让厂商自行选择适合产品的条款。
- **室内功率：** 在 6.0-8.5 GHz，第 15.517 条下的感知设备平均 EIRP 最多提高 10 dB，即 -31.3 dBm/MHz，50 MHz 内峰值 10 dBm。文件称 ECC Decision (06)04（2022 年修订）自 2022 年起在欧洲对联网或受控运行的纯室内设备允许这一水平，占空比最高每秒 5%；6.0-8.5 GHz 以外（包括 GNSS 频段）的限值保持不变。
- **感知类别：** 按功能（通过反射能量进行感知）而不是按处理方式定义，这样无需单设“AI”类即可覆盖 AI 感知；允许满足带宽和发射限值的任何调制方式（脉冲、FMCW、步进频），并在正常工作模式下测量；允许连续或周期性感知，不要求事件驱动会话；不设用户资格限制；允许感知节点之间及与控制器之间的本地链路，不允许广域网。
- **不要求先听后说：** 文件给出四点理由：UWB 设备在 -41.3 dBm/MHz 或更低，接近热噪声底，能量检测无法可靠地发现其他 UWB 设备或现有业务接收机；雷达处理依赖规则的相干帧定时，随机退避会破坏这一点；它增加成本而无收益；ECC/DEC/(06)04 对一般 UWB 使用也不要求。
- **占空比：** 24 小时 1% 的上限只允许每天发射 14.4 分钟（文件给出的数字），适合每天用十次的门锁，但不适合全天候监视房间的传感器；若设定上限，应只统计发射机实际发射时间（对脉冲无线电为脉冲持续时间），不计帧或会话时长。文件引用 Bosch 的提案，说明 24 小时运动检测可用低于 1% 的脉冲级占空比实现。
- **固定室外感知：** 以物理和技术保护措施而非禁令来管理：主波束指向感知区域并向下倾斜；一般安装设最大安装高度（配合向下倾斜或降低 EIRP 时可更高）；天线方向图限制朝天顶和地平方向的辐射；不允许广域网。文件称欧洲框架允许最高 10 m 的安装高度，并要求 2.5 m 以上的天线为定向且向下倾斜。
- **十秒规则与手动开关规则：** 感知设备只要持续检查所接收反射数据是否有效，并在数据无效时 10 秒内停止发射，即视为合规；文件给出三项有效性判据示例（反射强度高于最低电平且与发射波形相干；反射轮廓与所配置的感知区域一致；接收与处理链无故障），并提出无目标时设备可降低帧率。

## Why it matters / what's new (EN)
Arctic Sensing, a radar-sensor maker, asks that two safeguards under consideration in the NPRM (the 1%-per-24-hours cap and listen-before-talk) not apply to sensing devices. The Skyworks entry (2026-12-21_fcc-uwb-nprm-skyworks-comments-indoor-power-increase-outdoor-category) records a similar indoor figure of -31.3 dBm/MHz mean EIRP for fixed indoor infrastructure; Arctic Sensing asks for it for sensing devices in 6.0-8.5 GHz. VitalThings, whose filing names Novelda X4 and X7 chips among its products (Arctic Sensing describes itself as a Novelda spin-out), filed a request on the same day that shares several of these points (2026-12-23_fcc-uwb-nprm-vitalthings-comments-sensing-class-continuous-monitoring). These are positions in an open docket, not rules; reply comments are due 4 January 2027.

## Why it matters / what's new (ZH)
雷达传感器厂商 Arctic Sensing 请求 NPRM 中讨论的两项保护措施（24 小时 1% 上限和先听后说）不适用于感知设备。Skyworks 条目（2026-12-21_fcc-uwb-nprm-skyworks-comments-indoor-power-increase-outdoor-category）记录了固定室内基础设施 -31.3 dBm/MHz 平均 EIRP 的类似室内数值；Arctic Sensing 则是为 6.0-8.5 GHz 的感知设备提出该数值。VitalThings 当天也提交了意见，其中多项请求与此相同（2026-12-23_fcc-uwb-nprm-vitalthings-comments-sensing-class-continuous-monitoring），其文件在产品中点名了 Novelda X4 与 X7 芯片（Arctic Sensing 自称是 Novelda 的分拆公司）。这些只是公开案卷中的立场，并非规则；回复意见截止日为 2027 年 1 月 4 日。

## Images
None.
