---
id: 2026-12-18_fcc-uwb-nprm-qualcomm-comments-duty-cycle-limits-keep-toy-ban
date_published: 2026-12-02
date_found: 2026-12-18
type: industry-news
technology: uwb
title_en: "Qualcomm's comments on the FCC UWB NPRM (ET Docket 26-245): extra duty-cycle limits, no higher emission limits, keep the toy ban, and an IMT coexistence analysis"
title_zh: "Qualcomm 对 FCC UWB NPRM（ET Docket 26-245）的意见：增加占空比限制、不提高发射限值、保留玩具禁令，并附 IMT 共存分析"
url: "https://www.fcc.gov/ecfs/document/26110085806/1"
source_quality: full
topics: [FCC, Part-15, UWB, regulatory, spectrum-policy, duty cycle, IMT coexistence, ET Docket 26-245]
topic_primary: uwb-ranging
topics_secondary: [uwb-fi-ra]
novelty_score: 3
---

## Summary (EN)
Qualcomm filed comments on 2 December 2026 in the FCC's UWB Part 15 rulemaking (ET Docket 26-245, NPRM FCC 26-66). This entry summarises the filing, read in full from the FCC file server: nine numbered pages of comments plus an appendix titled "UWB to IMT Downlink Coexistence Analysis". Qualcomm describes itself as a leading UWB chipset provider and says its FastConnect 8800 and 7900 mobile connectivity systems combine UWB with Wi-Fi and Bluetooth. It supports the NPRM and many of its proposals, including a new fixed and mobile UWB device category to cover recent waiver requests for keyless entry and door locks, vehicle and rail safety ranging, and tracking, but says some proposals must be tempered so that licensed services (it names 5G and upcoming 6G) and other unlicensed devices such as Wi-Fi and Bluetooth are not unduly affected.

Its five requests are: protect licensed and other unlicensed operations; keep the restriction on UWB in toys; allow the new fixed and mobile category to operate at -41.3 dBm/MHz only within 6.0 to 10.6 GHz and add two duty-cycle limits (5% over 100 ms and 1% over 1 s); do not increase UWB emission limits; and, if the "ten second" rule for UWB imaging systems is revised or removed, ensure those systems cannot transmit continuously.

Qualcomm argues that the NPRM's proposed 1% duty cycle over 24 hours would permit 14.4 minutes of continuous UWB transmission, and that even continuous transmission "on the order of milliseconds" can disrupt licensed services such as 5G mobile operations. It also notes that the Alliance for Automotive Innovation et al. petition (RM-12014) proposed 5% over 1 second, which it says would allow 50 milliseconds of continuous transmission each second.

## Summary (ZH)
Qualcomm 于 2026 年 12 月 2 日向 FCC 提交意见，回应 UWB Part 15 修订程序（ET Docket 26-245，NPRM FCC 26-66）。本条目概述该文件（已从 FCC 文件服务器完整阅读）：正文意见共九页（按页码），另有题为“UWB to IMT Downlink Coexistence Analysis”的附录。Qualcomm 自述为 UWB 芯片组的主要供应商，并称其 FastConnect 8800 与 7900 移动连接系统将 UWB 与 Wi-Fi、蓝牙结合。Qualcomm 支持 NPRM 及其多项提议，包括新增固定与移动 UWB 设备类别以涵盖近期针对无钥匙进入与门锁、车辆与轨道安全测距以及追踪的豁免申请；但认为部分提议需要收紧，以免对授权业务（文中点名 5G 及即将到来的 6G）以及 Wi-Fi、蓝牙等其他非授权设备造成不当影响。

其五项请求为：保护授权业务及其他非授权运行；保留 UWB 玩具禁令；新的固定与移动类别仅在 6.0 至 10.6 GHz 内以 -41.3 dBm/MHz 运行，并增加两项占空比限制（100 ms 内 5% 与 1 s 内 1%）；不提高 UWB 发射限值；若修改或取消 UWB 成像系统的“十秒”规则，必须确保这些系统不能连续发射。

Qualcomm 称，NPRM 提出的 24 小时内 1% 占空比将允许 14.4 分钟的连续 UWB 发射，而即便是“毫秒量级”的连续发射也可能干扰 5G 移动业务等授权业务。文件还指出，汽车创新联盟等方的请愿（RM-12014）提出的是 1 秒内 5%，Qualcomm 称这将允许每秒 50 毫秒的连续发射。

## Key technical points (EN)
- **Frequency range:** limit the new fixed and mobile category at -41.3 dBm/MHz to 6.0-10.6 GHz (the filing says this spans UWB Channels 5 through 15 and includes Channel 9, centred at 7987.2 MHz). Its main text and the appendix's conclusions slide state (the appendix simulates only Channel 9 at 8 GHz) that allowing -41.3 dBm/MHz below 6 GHz would cause harmful interference to existing IMT services because of lower propagation loss; the main text gives 5G in the C band as an example.
- **Duty cycle:** add 5% over 100 ms (to accommodate ranging and limit bursty interference) and 1% over 1 s (so that UWB does not cause continued harmful interference that could interrupt service, force handovers or trigger radio link failure procedures).
- **Emission limits:** do not raise them; the appendix analysis concludes that -31.3 dBm/MHz would significantly increase the number of impacted IMT devices.
- **Toys:** do not remove the prohibition in Section 15.521(a); Qualcomm says no UWB waiver granted or filed in the quarter century of the rules implicated it. If a definition is needed, it proposes items primarily designed for children to play with or used exclusively for amusement, excluding consumer devices such as smartphones, tablets and laptops.
- **Appendix analysis (Qualcomm's):** a co-channel indoor scenario (3 m x 3 m area, one or two UWB devices) against an IMT user equipment, using the ITU-R WP5D protection criterion I/N of -6 dB and the IMT radio-link-monitoring and radio-link-failure procedure (200 ms observation periods; out-of-sync at 10% and in-sync at 2% control-channel block error rate). For one UWB device at 5% over 100 ms, it reports that approximately 3-8% of IMT UEs are impacted at -41.3 dBm/MHz and approximately 11-22% at -31.3 dBm/MHz; for two devices, 4-8% and 14-22%. The slides state the assumption that a UWB transmission of 0.5 ms overlaps one IMT measurement resource.
- **Imaging systems:** if the ten-second rule is changed, require that these systems cannot transmit continuously.

## Key technical points (ZH)
- **频率范围：** 新的固定与移动类别在 -41.3 dBm/MHz 下仅限 6.0-10.6 GHz（文件称这涵盖 UWB Channel 5 至 15，包括中心频率 7987.2 MHz 的 Channel 9）。正文及附录结论页称（附录仅仿真了 8 GHz 的 Channel 9），若允许在 6 GHz 以下以 -41.3 dBm/MHz 运行，由于传播损耗更低，将对现有 IMT 业务造成有害干扰；正文以 C 频段 5G 为例。
- **占空比：** 增加 100 ms 内 5%（兼顾测距并限制突发干扰）与 1 s 内 1%（避免 UWB 造成持续有害干扰而中断业务、迫使切换或触发无线链路失败流程）。
- **发射限值：** 不提高；附录分析的结论是 -31.3 dBm/MHz 会显著增加受影响的 IMT 设备数量。
- **玩具：** 不取消 Section 15.521(a) 的禁令；Qualcomm 称规则实施的四分之一世纪内，已批准或已提交的 UWB 豁免没有一项涉及该禁令。若需定义，建议为主要供儿童玩耍或仅用于娱乐的物品，不含智能手机、平板与笔记本等消费电子设备。
- **附录分析（Qualcomm 自行完成）：** 室内同信道场景（3 m x 3 m 区域，一到两台 UWB 设备）对 IMT 用户设备，采用 ITU-R WP5D 保护准则 I/N 为 -6 dB，以及 IMT 无线链路监测与无线链路失败流程（200 ms 观测周期；控制信道误块率 10% 为失步，2% 为同步）。对一台 UWB 设备、100 ms 内 5% 的情形，文件报告 -41.3 dBm/MHz 时约 3-8% 的 IMT 终端受影响，-31.3 dBm/MHz 时约 11-22%；两台设备时分别为 4-8% 与 14-22%。幻灯片所述假设为一次 0.5 ms 的 UWB 发射与一个 IMT 测量资源重叠。
- **成像系统：** 若修改十秒规则，要求这些系统不能连续发射。

## Why it matters / what's new (EN)
Qualcomm, which describes itself as a leading UWB chipset provider with interests across licensed and unlicensed technologies, asks for tighter duty-cycle limits than the NPRM proposes, opposes the proposed removal of the toy ban, and asks the Commission not to raise emission limits (on which the NPRM sought comment), with a quantified coexistence argument against IMT user equipment. It sits against the more permissive requests already in the KB (UWB Alliance, Cisco, Apple) and the joint petitioners' filing of the same date (2026-12-18_fcc-uwb-nprm-joint-petitioners-comments-fixed-outdoor-indoor-power-ten-second-rule), which asks for no duty-cycle limit on fixed outdoor devices; the Wi-Fi Alliance entry (2026-12-17_fcc-uwb-nprm-wi-fi-alliance-comments-interference-analysis-mandatory-coexistence) covers the unlicensed-side view. The interference figures are Qualcomm's own simulation under the stated assumptions, not a Commission finding. Reply comments are due 4 January 2027.

## Why it matters / what's new (ZH)
Qualcomm 自述为 UWB 芯片组主要供应商、在授权与非授权技术上均有利益；其要求比 NPRM 提议更严格的占空比限制，反对 NPRM 提议的取消玩具禁令，并请求不提高发射限值（NPRM 仅就此征求意见），同时给出针对 IMT 用户设备的量化共存论证。它与知识库中已有的更宽松请求（UWB Alliance、Cisco、Apple）以及同日的联合请愿方文件（2026-12-18_fcc-uwb-nprm-joint-petitioners-comments-fixed-outdoor-indoor-power-ten-second-rule，该文件要求对固定室外设备不设占空比限制）形成对照；Wi-Fi Alliance 条目（2026-12-17_fcc-uwb-nprm-wi-fi-alliance-comments-interference-analysis-mandatory-coexistence）涵盖非授权侧的观点。文中干扰数字是 Qualcomm 在所述假设下的自行仿真，并非 FCC 的结论。回复意见截止日为 2027 年 1 月 4 日。

## Images
None.
