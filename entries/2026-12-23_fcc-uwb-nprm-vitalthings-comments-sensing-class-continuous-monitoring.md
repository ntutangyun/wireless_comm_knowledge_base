---
id: 2026-12-23_fcc-uwb-nprm-vitalthings-comments-sensing-class-continuous-monitoring
date_published: 2026-12-02
date_found: 2026-12-23
type: industry-news
technology: uwb
title_en: "VitalThings' comments on the FCC UWB NPRM (ET Docket 26-245): a sensing class not tied to AI, continuous patient monitoring, a performance standard instead of the manual switch for imaging"
title_zh: "VitalThings 对 FCC UWB NPRM（ET Docket 26-245）的意见：不与 AI 绑定的感知类别、连续病人监护、以性能标准取代成像设备的手动开关"
url: "https://www.fcc.gov/ecfs/document/26110085741/1"
source_quality: full
topics: [FCC, Part-15, UWB, IR-UWB, radar, sensing, vital signs, regulatory, spectrum-policy, ET Docket 26-245]
topic_primary: uwb-radar
topics_secondary: [uwb-ranging]
novelty_score: 3
cover: "assets/2026-12-23_fcc-uwb-nprm-vitalthings-comments-sensing-class-continuous-monitoring/cover.png"
cover_kind: screenshot
---

## Summary (EN)
VitalThings AS, a Norwegian company that says it develops impulse-radio UWB (IR-UWB) radar silicon, including the Novelda X4 and X7 chips, and builds clinical and commercial sensing products, filed comments on 2 December 2026 in the FCC's UWB Part 15 rulemaking (ET Docket 26-245, NPRM FCC 26-66, released 1 October 2026). This entry summarises the filing, read in full from the FCC file server. The company's products, it says, detect respiration and heartbeat without contact, hold presence on a stationary person and wake systems on approach, and include the Guardian M10 patient monitor with MDR IIb medical certification; products from VitalThings and Novelda are certified under Sections 15.517 and 15.519.

The filing rests on three points: the record supports relaxation (the NPRM itself says the 2002 limits were "intentionally conservative" and that UWB devices operated "without reported harmful impacts"); relaxation should be additive, keeping the existing Section 15.517 and 15.519 provisions available with no new restrictions so certified products keep a simple route to market; and the Commission should add a sensing device category that is not tied to AI, as a complement to the NPRM's proposed event-driven category.

## Summary (ZH)
VitalThings AS 是一家挪威公司，自称开发脉冲无线电 UWB（IR-UWB）雷达芯片（包括 Novelda X4 和 X7），并制造临床与商用感知产品。该公司于 2026 年 12 月 2 日向 FCC 提交意见，回应 UWB Part 15 修订程序（ET Docket 26-245，NPRM FCC 26-66，2026 年 10 月 1 日发布）。本条目概述该文件（已从 FCC 文件服务器完整阅读）。该公司称其产品可无接触检测呼吸与心跳、对静止的人保持存在检测、并在人靠近时唤醒系统，产品包括获得 MDR IIb 医疗认证的 Guardian M10 病人监护仪；VitalThings 与 Novelda 有产品按第 15.517 条和第 15.519 条获得认证。

文件立足于三点：现有记录支持放宽（NPRM 自身称 2002 年的限值“有意保守”，并称 UWB 设备运行“未见有害影响的报告”）；放宽应是“增量式”的，保留第 15.517 条和第 15.519 条的现有规定且不增加新限制，使已认证产品仍有简单的上市路径；FCC 应增设不与 AI 绑定的感知设备类别，作为 NPRM 所提事件驱动类别的补充。

## Key technical points (EN)
- **Sensing class defined by function:** a non-communicating device that emits UWB signals to detect presence, motion, vital signs or spatial geometry, without a point-to-point data link. VitalThings says this should not be tied to AI, because whether baseband data is analysed on a microcontroller, an edge processor or in the cloud does not change the RF environment. It says the NPRM's event-driven new category suits ranging and access control but not continuous sensing.
- **Safeguards:** it asks that listen-before-talk not be applied to sensing devices, because radar and pulse-Doppler processing depend on evenly spaced transmission intervals. It says a cap under 1% in 24 hours would make continuous applications such as 24/7 patient monitoring unviable, and suggests antenna directivity as an alternative mitigation. Antenna directivity and context awareness should be optional routes to higher power, not mandates.
- **Power:** up to 10 dB higher average EIRP for indoor sensing under Section 15.517 and the new sensing class, "similar to" ECC Decision (06)04, citing higher detection accuracy for small or distant movements such as heartbeat, monitoring of infants and children, and fall detection for the elderly; the closing section asks for indoor transmissions up to -31.3 dBm/MHz and fixed outdoor transmissions for the new class. It also asks to replace the UWB-specific limits above 10.6 GHz with the general Section 15.209 limits and does not seek changes to the GPS and GNSS protections.
- **Fixed outdoor use:** valuable for sensing, in its view; it argues the prohibition in NPRM paragraph 37 is not engaged because sensing applications form no wide-area network, and says it sees interest in UWB sensing for commercial building management, industrial automation and construction safety in other regions.
- **Ten-second and manual-switch rules:** it asks the Commission to clarify that automated receiver-validity checks (firmware stopping the transmitter when the receiver detects invalid data or loss of signal) satisfy Section 15.519(a)(1) with no physical switch or external handshake, or to remove the requirement. For imaging systems it proposes replacing the manual switches in Sections 15.509(c), 15.510(c)(3) and 15.513(c) with a performance standard: the transmitter operates only when enabled by the operator's or installer's configuration and emissions cease within ten seconds of losing a valid receive signal.
- **Other rule clean-up:** support for eliminating the Section 15.525 written-coordination requirement; removal of eligibility restrictions across Sections 15.509-15.513 and consolidation of the imaging rules; removal of the licensed-practitioner restriction in Section 15.513(b); deletion of Section 15.507 and the class-specific labels, with a single standardised statement or electronic label instead; and a technology-neutral definition and test procedure that does not penalise impulse waveforms or require frequency sweeping.

## Key technical points (ZH)
- **按功能定义的感知类别：** 不进行通信、发射 UWB 信号以检测存在、运动、生命体征或空间几何、且没有点对点数据链路的设备。VitalThings 称该类别不应与 AI 绑定，因为基带数据是在微控制器、边缘处理器还是云端分析，并不改变射频环境。文件认为 NPRM 的事件驱动新类别适合测距和门禁，但不适合连续感知。
- **保护措施：** 请求不对感知设备适用先听后说，因为雷达和脉冲多普勒处理依赖等间隔的发射。文件称 24 小时内低于 1% 的上限会使 24/7 病人监护等连续应用不可行，并建议以天线方向性作为替代缓解手段；天线方向性和情境感知应是获得更高功率的可选路径，而非强制要求。
- **功率：** 在第 15.517 条和新的感知类别下，室内感知的平均 EIRP 最多提高 10 dB，“与 ECC Decision (06)04 类似”，理由是提高对心跳等微小或远处运动的检测精度，以及婴幼儿监护和老人跌倒检测；结论部分请求新类别允许室内发射至 -31.3 dBm/MHz，并允许固定室外发射。文件还请求用一般的第 15.209 条限值取代 10.6 GHz 以上的 UWB 专用限值，且不寻求改变 GPS 和 GNSS 的保护。
- **固定室外使用：** 文件认为这对感知很有价值；并主张 NPRM 第 37 段的禁止性规定不适用，因为感知应用不组成广域网；公司称在其他地区看到商业楼宇管理、工业自动化和施工安全方面对 UWB 感知的兴趣。
- **十秒规则与手动开关规则：** 请求 FCC 澄清：固件在接收机检测到无效数据或信号丢失时停止发射的自动接收有效性检查，无需物理开关或外部握手，即满足第 15.519(a)(1) 条；否则请删除该要求。对成像系统，提议以性能标准取代第 15.509(c)、15.510(c)(3) 和 15.513(c) 条的手动开关：发射机仅在操作员或安装人员的配置启用时工作，并在失去有效接收信号后十秒内停止发射。
- **其他规则整理：** 支持取消第 15.525 条的书面协调要求；取消第 15.509-15.513 条的资格限制并整合成像规则；取消第 15.513(b) 条中持证从业者的限制；删除第 15.507 条及各类别专用标签，改用单一的标准化声明或电子标签；定义和测试程序应保持技术中立，不应对脉冲波形不利，也不应要求频率扫描。

## Why it matters / what's new (EN)
Like Arctic Sensing (2026-12-23_fcc-uwb-nprm-arctic-sensing-comments-separate-sensing-category), VitalThings asks for a sensing class separate from the NPRM's event-driven category, no listen-before-talk, says a cap under 1% in 24 hours would make continuous monitoring unviable, and asks for -31.3 dBm/MHz indoors; it also sets out a patient-monitoring use case and a performance-based replacement for the imaging manual switch. These are positions in an open docket, not rules; reply comments are due 4 January 2027.

## Why it matters / what's new (ZH)
与 Arctic Sensing（2026-12-23_fcc-uwb-nprm-arctic-sensing-comments-separate-sensing-category）相同，VitalThings 请求设立区别于 NPRM 事件驱动类别的感知类别，不要求先听后说，称 24 小时内低于 1% 的上限会使连续监护不可行，并请求室内 -31.3 dBm/MHz；文件还提出了病人监护用例，以及以性能标准取代成像设备手动开关的做法。这些只是公开案卷中的立场，并非规则；回复意见截止日为 2027 年 1 月 4 日。

## Images
None.
