---
id: 2026-12-18_fcc-uwb-nprm-joint-petitioners-comments-fixed-outdoor-indoor-power-ten-second-rule
date_published: 2026-12-02
date_found: 2026-12-18
type: industry-news
technology: uwb
title_en: "Joint comments from the Alliance for Automotive Innovation, CCC, FiRa, PI/omlox and UWB Alliance on the FCC UWB NPRM (ET Docket 26-245): three device categories, fixed outdoor installations, higher indoor power, no ten-second rule"
title_zh: "汽车创新联盟、CCC、FiRa、PI/omlox 与 UWB Alliance 对 FCC UWB NPRM（ET Docket 26-245）的联合意见：三类设备、固定室外安装、提高室内功率、取消十秒规则"
url: "https://www.fcc.gov/ecfs/document/26110085809/1"
source_quality: full
topics: [FCC, Part-15, UWB, regulatory, spectrum-policy, FiRa, CCC, omlox, ET Docket 26-245]
topic_primary: uwb-ranging
topics_secondary: [uwb-fi-ra]
novelty_score: 3
---

## Summary (EN)
Five organisations filed joint comments on 2 December 2026 in the FCC's UWB Part 15 rulemaking (ET Docket 26-245, NPRM FCC 26-66, together with RM-11844 and RM-12014): the Alliance for Automotive Innovation, the Car Connectivity Consortium (CCC), the FiRa Consortium, PROFIBUS & PROFINET International / omlox, and the UWB Alliance, which the filing calls the "Joint Petitioners". This entry summarises the 42-page PDF, read in full from the FCC file server. The filing says the NPRM largely reflects the December 2025 petition (RM-12014), and that the Joint Petitioners are not aware of any reports of UWB devices causing harmful interference to other users. It cites an independent compatibility study (the "Roberson Report", SEAMCAT-based) to argue that UWB devices, including the proposed fixed outdoor and higher-power indoor uses, are unlikely to interfere with licensed systems operating between 6.0 and 10.6 GHz and says no competing technical study has challenged it.

The filing asks the Commission to establish three categories of UWB device: (1) "mobile and portable" devices, renamed from "hand held" under Section 15.519; (2) a new "fixed outdoor" category that permits fixed outdoor installations; and (3) indoor devices under Section 15.517. It also asks the Commission to remove "at any point in time" from the definition of a UWB transmitter, remove the 10-second rule in Section 15.519(a)(1), remove the toy prohibition without defining "toy", lift the aircraft and ship restrictions, and remove the marketing restrictions in Section 15.507.

On power, the filing asks that fixed outdoor devices keep the current -41.3 dBm/MHz mean EIRP and 0 dBm/50 MHz peak limits, with no duty-cycle or event-driven requirement and a height limit of 20 m above ground level or the height of surrounding buildings, whichever is higher; and that indoor systems under Section 15.517 be allowed up to -31.3 dBm/MHz mean EIRP with a +10 dBm/50 MHz peak limit. The filing is one group's request in an open docket; the Commission has not decided these points.

## Summary (ZH)
2026 年 12 月 2 日，五家组织就 FCC 的 UWB Part 15 修订程序（ET Docket 26-245，NPRM FCC 26-66，并涉及 RM-11844 与 RM-12014）提交联合意见：汽车创新联盟（Alliance for Automotive Innovation）、车联网联盟（CCC）、FiRa Consortium、PROFIBUS & PROFINET International / omlox，以及 UWB Alliance；文件将其称为“联合请愿方”。本条目概述该份 42 页 PDF 文件（已从 FCC 文件服务器完整阅读）。文件称 NPRM 基本反映了 2025 年 12 月的请愿（RM-12014），并称联合请愿方未获悉任何 UWB 设备对其他用户造成有害干扰的报告。文件引用一份独立的兼容性研究（“Roberson Report”，基于 SEAMCAT）来说明 UWB 设备（包括拟议的固定室外与高功率室内应用）不太可能对 6.0 至 10.6 GHz 之间运行的授权无线系统造成干扰，并称没有相反的技术研究对其提出质疑。

文件请求 FCC 设立三类 UWB 设备：（1）“移动与便携”设备，由 Section 15.519 中的“手持”更名而来；（2）新的“固定室外”类别，允许固定室外安装；（3）Section 15.517 下的室内设备。同时请求从 UWB 发射机定义中删除“at any point in time”，删除 Section 15.519(a)(1) 中的 10 秒规则，取消玩具禁令且不对“玩具”下定义，取消飞机与船舶限制，并删除 Section 15.507 中的营销限制。

在功率方面，文件请求固定室外设备保持现行的 -41.3 dBm/MHz 平均 EIRP 与 0 dBm/50 MHz 峰值限值，不设占空比或事件驱动要求，高度上限为地面以上 20 m 或周围建筑物高度（取较高者）；并请求 Section 15.517 下的室内系统可达 -31.3 dBm/MHz 平均 EIRP、+10 dBm/50 MHz 峰值。该文件是公开案卷中一方的请求，FCC 尚未就这些问题作出决定。

## Key technical points (EN)
- **Transmitter definition and testing:** remove "at any point in time" so that frequency-swept, stepped-frequency and frequency-hopped designs whose aggregate bandwidth meets the UWB criterion (but whose instantaneous bandwidth may not) qualify; the filing says existing average and peak limits apply regardless of how the signal is generated. It supports the NPRM's proposals to add Section 15.31(c) to the provisions that do not apply to UWB (Section 15.505(a)) and to allow measurement in normal operating mode when pulse gating is used (Section 15.521(d)), so that no special test mode is needed.
- **Mobile and portable devices:** rename "hand held"; the category would include vehicle-mounted devices, and motor vehicles would not count as "fixed outdoor infrastructure". UWB devices operating entirely within an enclosed vehicle cabin (in-cabin ranging, theft detection, child and pet presence sensing) would be indoor devices under Section 15.517, with the Section 15.519 emission limits kept as an added safeguard. Equipment already authorized as "hand held" would stay authorized.
- **Ten-second rule:** remove it; the filing says many 802.15.4z and 802.15.4ab systems use Bluetooth LE or other narrowband signalling for discovery and session setup, so UWB transmits only during the ranging exchange.
- **Fixed outdoor category:** to cover access control and door locks, transit and traffic gates, hands-free ticketing, parking and EV charging, point-of-sale, RTLS and industrial positioning, geofencing, and automotive, drone and robotic uses; not limited to the NPRM's event-driven sessions. Power stays at -41.3 dBm/MHz mean EIRP and 0 dBm/50 MHz peak; if the Commission wants a further safeguard, the filing suggests an average PSD limit measured over any one-minute interval instead of a duty-cycle or event-driven rule. The filing notes that Channel 9 is the mandatory channel for omlox, FiRa and CCC Digital Key specifications and that much current UWB use sits in 7.4-9.3 GHz.
- **Indoor power:** up to -31.3 dBm/MHz mean EIRP and +10 dBm/50 MHz peak for fixed indoor installations and for portable or mobile devices associated with an indoor network (association by any suitable means: receiving the network's signals, completing session setup, or registration); a device that loses association reverts to the baseline limits. The filing says a 10 dB increase would roughly double the range of each anchor, and builds its interference argument on building entry loss in thermally efficient buildings of as much as 34 dB at 10.6 GHz (31 dB at 3.2 GHz; traditional models give about 17 dB), on real devices not radiating at maximum EIRP toward a victim, and on the peak-to-average difference, concluding that the average power leaving a building stays at –55.3 dBm/MHz as under the 2002 assumptions. As a more conservative option it offers limiting the relaxation to Channels 9, 10 and 12 (7.4-9.3 GHz).
- **Toys, aircraft, ships, drones:** delete the toy prohibition and do not define "toy" (and oppose what the filing calls the NPRM's proposal to restrict toys to Channels 8 and 9; the NPRM itself asked whether such a restriction would be effective); allow UWB on aircraft and ships, noting the EU permits aircraft use in 6.0-8.5 GHz and that the petitioners would support reasonable restrictions above 9.3 GHz; and avoid rules that foreclose UWB-based drone navigation and landing.
- **Existing devices:** grandfather existing certified equipment; remove sales-quantity limits on waiver-based devices, with a permissive-change route and a three-year transition after the final rules appear in the Federal Register. Devices that use relaxed power limits would need a new certification.

## Key technical points (ZH)
- **发射机定义与测试：** 删除“at any point in time”，使聚合带宽满足 UWB 标准（但瞬时带宽可能不满足）的扫频、步进频率和跳频设计也能纳入；文件称现有平均与峰值限值与信号产生方式无关，一律适用。文件支持 NPRM 的两项提议：将 Section 15.31(c) 加入不适用于 UWB 的条款（Section 15.505(a)），以及使用脉冲门控时允许在正常工作模式下测量（Section 15.521(d)），从而无需专用测试模式。
- **移动与便携设备：** “手持”更名；该类别可包含车载设备，机动车不属于“固定室外基础设施”。完全在封闭车厢内工作的 UWB 设备（车内测距、防盗检测、儿童与宠物存在检测）按 Section 15.517 视为室内设备，同时保留 Section 15.519 的发射限值作为附加保障。已按“手持”获批的设备保持有效。
- **十秒规则：** 请求删除；文件称许多 802.15.4z 与 802.15.4ab 系统使用蓝牙 LE 或其他窄带信令进行发现和会话建立，UWB 只在测距交换期间发射。
- **固定室外类别：** 涵盖门禁与门锁、交通与闸机、免手动票务、停车与电动车充电、销售点、RTLS 与工业定位、地理围栏，以及汽车、无人机和机器人用途；不限于 NPRM 的事件驱动会话。功率保持 -41.3 dBm/MHz 平均 EIRP 与 0 dBm/50 MHz 峰值；若 FCC 希望增加保障，文件建议用任意一分钟间隔内的平均 PSD 限值，取代占空比或事件驱动规则。文件指出 Channel 9 是 omlox、FiRa 与 CCC Digital Key 规范的强制信道，当前大量 UWB 使用位于 7.4-9.3 GHz。
- **室内功率：** 固定室内安装，以及与室内网络关联的便携或移动设备，可达 -31.3 dBm/MHz 平均 EIRP 与 +10 dBm/50 MHz 峰值（关联可通过任何合适方式建立：接收网络信号、完成会话建立或注册）；失去关联的设备恢复基础限值。文件称 10 dB 的提高可使每个锚点的范围大约翻倍，其干扰论证基于：节能建筑在 10.6 GHz 处的建筑穿透损耗可高达 34 dB（3.2 GHz 处 31 dB；传统模型约 17 dB）、实际设备不会朝受害接收机以最大 EIRP 辐射，以及峰值与平均 EIRP 的差异；文件据此认为离开建筑的平均功率仍为 –55.3 dBm/MHz，与 2002 年假设相同。作为更保守的选项，文件提出将放宽限定于 Channel 9、10 和 12（7.4-9.3 GHz）。
- **玩具、飞机、船舶、无人机：** 删除玩具禁令且不定义“玩具”（并反对文件所称的 NPRM 将玩具限定于 Channel 8 与 9 的提议；NPRM 本身仅就该限制是否有效征求意见）；允许在飞机和船舶上使用 UWB，并指出欧盟允许在 6.0-8.5 GHz 用于飞机，请愿方可接受对 9.3 GHz 以上的合理限制；避免出台会阻碍基于 UWB 的无人机导航与降落的规则。
- **既有设备：** 既有已认证设备予以保留；取消基于豁免的设备的销量限制，并设置“许可性变更”（permissive change）路径，在最终规则于联邦公报发布后给予三年过渡期。使用放宽功率限值的设备需要重新认证。

## Why it matters / what's new (EN)
This is the filing from the group that petitioned for the rulemaking (RM-12014); it carries the positions of FiRa, CCC and omlox alongside the UWB Alliance and the automakers' association. The earlier KB entries cover the UWB Alliance's own comments (2026-12-16_fcc-uwb-nprm-comments-uwb-alliance-requests-et-docket-26-245), Apple (2026-12-17_fcc-uwb-nprm-apple-comments-short-range-category-indoor-limit-waveforms), Cisco (2026-12-17_fcc-uwb-nprm-cisco-comments-indoor-power-ships-stadiums) and the Wi-Fi Alliance (2026-12-17_fcc-uwb-nprm-wi-fi-alliance-comments-interference-analysis-mandatory-coexistence). Its fixed-outdoor and indoor-power requests are specific numbers to compare with the Qualcomm and NTIA filings of the same day, which ask for more caution. Reply comments are due 4 January 2027.

## Why it matters / what's new (ZH)
这是推动该程序的请愿方（RM-12014）的意见，包含 FiRa、CCC 与 omlox 以及 UWB Alliance 和汽车行业协会的立场。此前条目分别涵盖 UWB Alliance 自己的意见（2026-12-16_fcc-uwb-nprm-comments-uwb-alliance-requests-et-docket-26-245）、Apple（2026-12-17_fcc-uwb-nprm-apple-comments-short-range-category-indoor-limit-waveforms）、Cisco（2026-12-17_fcc-uwb-nprm-cisco-comments-indoor-power-ships-stadiums）和 Wi-Fi Alliance（2026-12-17_fcc-uwb-nprm-wi-fi-alliance-comments-interference-analysis-mandatory-coexistence）。其固定室外和室内功率请求给出了具体数值，可与同日 Qualcomm 和 NTIA 要求更谨慎的意见对照。回复意见截止日为 2027 年 1 月 4 日。

## Images
None.
