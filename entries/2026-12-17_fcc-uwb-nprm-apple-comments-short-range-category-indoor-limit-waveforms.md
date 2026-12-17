---
id: 2026-12-17_fcc-uwb-nprm-apple-comments-short-range-category-indoor-limit-waveforms
date_published: 2026-12-02
date_found: 2026-12-17
type: industry-news
technology: uwb
title_en: "Apple's comments on the FCC UWB NPRM (ET Docket 26-245): a short-range device category, a possible 10 dB higher indoor Channel 9 limit, and alternative waveforms"
title_zh: "Apple 对 FCC UWB NPRM（ET Docket 26-245）的意见：短距离设备类别、研究将室内 Channel 9 限值提高 10 dB、以及替代波形"
url: "https://www.fcc.gov/ecfs/document/26110085807/1"
source_quality: full
topics: [FCC, Part-15, UWB, regulatory, spectrum-policy, wearables, Channel 9, building entry loss, ET Docket 26-245]
topic_primary: uwb-ranging
topics_secondary: [uwb-fi-ra]
novelty_score: 3
---

## Summary (EN)
Apple filed comments on 2 December 2026 in the FCC's UWB Part 15 rulemaking (ET Docket 26-245, NPRM FCC 26-66). This entry summarises the filing itself, an 18-page filing (20 PDF pages including cover and table of contents), read in full from the FCC file server. Apple argues that modern UWB mostly supports short-range functions with "brief, intermittent transmissions triggered by specific user actions", that the Commission's 2002 rules reflect different assumptions, and that a handful of targeted changes would reduce the need for repeated waiver requests.

Apple's five recommendations are: create a flexible UWB category for short-range applications including fixed installations indoors or outdoors (door locks, building access, transit and parking gates); rename and widen the handheld category so that worn and carried devices qualify; explore a 10 dB relaxation of indoor limits in UWB Channel 9; remove the prohibitions on aircraft, ship and toy use; and accommodate stepped-frequency, swept-frequency and frequency-hopping waveforms.

## Summary (ZH)
Apple 于 2026 年 12 月 2 日向 FCC 提交意见，回应 UWB Part 15 修订程序（ET Docket 26-245，NPRM FCC 26-66）。本条目概述该文件本身（共 18 页正文及签署页（含封面与目录的 PDF 为 20 页），已从 FCC 文件服务器完整阅读）。Apple 认为，现代 UWB 主要用于短距离功能，特点是“由特定用户动作触发的短暂、间歇发射”，2002 年规则基于不同的假设，若干有针对性的修改可减少反复出现的豁免申请。

Apple 的五项建议：设立灵活的短距离 UWB 设备类别，涵盖室内或室外的固定安装（门锁、门禁、公交与停车闸机）；重命名并扩展手持类别，使佩戴和随身携带的设备也适用；研究在 UWB Channel 9 放宽室内限值 10 dB；取消飞机、船舶和玩具上的使用禁令；容纳步进频率、扫频和跳频波形。

## Key technical points (EN)
- **Short-range category:** the filing says door locks, access readers, transit gates and parking gates are neither "primarily hand held" nor indoor-only, so they fall between existing categories, which Apple, quoting the NPRM, links to a "sharp increase in nearly identical UWB waiver requests". It says the category should not unnecessarily restrict device dimensions or form factors and should avoid arbitrary mounting-height limits, and cautions that numerical limits on pulse repetition frequency, pulse repetition interval or dwell time could exclude standardized impulse-radio UWB (a PRF limit below 4 MHz "may exclude some IEEE-standardized" devices). Apple argues event-triggered operation counsels against a strict numerical duty-cycle cap.
- **Handheld category:** Apple proposes renaming it "Mobile and Portable UWB Systems" (Sections 15.503(m) and 15.519(a)) to cover smartwatches, headphones and trackers.
- **Grandfathering:** across all rule revisions, Apple asks the Commission to clarify that previously certified UWB devices are grandfathered and may keep operating without modification.
- **Indoor emission limits:** the current indoor and handheld limits are -41.3 dBm/MHz average EIRP and 0 dBm/50 MHz peak. Apple says a 10 dB increase (to -31.3 dBm/MHz and 10 dBm/50 MHz) for indoor operation in Channel 9 "may be beneficial" and asks the Commission to explore it, citing the FiRa statement that Channel 9 is the only mandatory FiRa channel, building entry loss (a 20.5 dB median assumption was used in the 6 GHz low-power-indoor analysis), and the European Commission's May 2024 decision allowing a 10 dB increase. If supported by the record, it could extend to mobile/portable or short-range UWB devices, but only while they are associated with an indoor UWB system.
- **Use restrictions:** Apple asks to drop the aircraft and ship prohibitions, particularly for devices on Channels 9 and 10 (which it says do not overlap the principal maritime-navigation, airborne-weather or airport-surface-movement radar bands), and to drop the prohibition on UWB in toys. Apple cites the European Commission's permission for UWB aboard aircraft in 6.6752–8.5 GHz (with ECC Decision (12)03 as a further reference), roughly 17 dB fuselage attenuation at 5 GHz relied on when the FCC authorised 6 GHz LPI aboard aircraft, and a FiRa simulation report attaching a Roberson and Associates SEAMCAT study of terrestrial UWB aggregate interference (which, Apple notes, did not model transmissions from inside aircraft).
- **Waveforms:** it supports deleting "at any point in time" so that IR-UWB, multi-carrier or FMCW solutions with frequency stepping, sweeping or hopping qualify without waivers, and asks that measurements be made in normal operating configurations with those functions enabled.
- **Context figures cited by Apple (third-party sources):** ABI Research's forecast of nearly 1.4 billion UWB devices shipping annually by 2030 and a Telecom Advisory Services estimate of $5.1 billion US economic benefit in 2025.

## Key technical points (ZH)
- **短距离类别：** 文件指出门锁、门禁读卡器、公交闸机和停车闸机既不属于“主要手持”，也不只限室内，因此落在现有类别之间，Apple 引用 NPRM 的说法，将其与“几乎相同的 UWB 豁免申请大幅增加”联系起来。Apple 指出该类别不应不必要地限制设备尺寸或外形，并避免任意的安装高度限制，并提醒对脉冲重复频率、脉冲重复间隔或驻留时间设定数值限制可能把标准化的脉冲无线电 UWB 排除在外（PRF 限值低于 4 MHz“可能排除部分 IEEE 标准化”设备）。Apple 认为事件触发式工作不宜设严格的数值占空比上限。
- **手持类别：** Apple 提议改名为“Mobile and Portable UWB Systems”（涉及 15.503(m) 与 15.519(a)），以涵盖智能手表、耳机和追踪器。
- **祖父条款：** 对于全部规则修订，Apple 请 FCC 明确已认证的 UWB 设备按祖父条款继续有效，无需修改即可继续运行。
- **室内发射限值：** 现行室内与手持限值为 -41.3 dBm/MHz 平均 EIRP 和 0 dBm/50 MHz 峰值。Apple 称 Channel 9 室内工作将两者各提高 10 dB（至 -31.3 dBm/MHz 与 10 dBm/50 MHz）“可能有益”，并请 FCC 研究其可行性，理由包括：FiRa 称 Channel 9 是唯一强制信道、建筑穿透损耗（6 GHz 低功率室内分析采用 20.5 dB 中值假设），以及欧盟委员会 2024 年 5 月允许提高 10 dB 的决定。若记录支持，可延伸至移动/便携或短距离 UWB 设备，但仅限其与室内 UWB 系统关联期间。
- **使用限制：** Apple 请求取消飞机和船舶禁令（尤其针对 Channel 9 与 10 上的设备，Apple 称其不与主要海上导航雷达、机载气象雷达和机场场面监视雷达频段重叠），并取消玩具中使用 UWB 的禁令。Apple 引用欧盟委员会允许在 6.6752–8.5 GHz 于飞机上使用 UWB 的规定（并参引 ECC Decision (12)03）、FCC 批准飞机上 6 GHz LPI 时依据的 5 GHz 下约 17 dB 机身衰减，以及 FiRa 发布、附有 Roberson and Associates SEAMCAT 地面 UWB 集总干扰研究的仿真报告（Apple 指出该研究未模拟机舱内发射）。
- **波形：** 支持删除“at any point in time”，使采用步进、扫频或跳频的 IR-UWB、多载波或 FMCW 方案无需豁免即可适用，并要求在启用这些功能的正常工作配置下测量。
- **Apple 引用的背景数据（第三方来源）：** ABI Research 预测 2030 年 UWB 设备年出货量近 14 亿；Telecom Advisory Services 估算 2025 年美国经济收益为 51 亿美元。

## Why it matters / what's new (EN)
This entry reads a device maker's own filing in the UWB rulemaking directly. Apple's suggestion that the Commission explore a 10 dB higher indoor Channel 9 limit parallels the UWB Alliance's request already in the KB, and its waveform and "at any point in time" position contrasts with the Wi-Fi Alliance, which accepts a revised definition only with per-waveform interference assessments and matching limits and measurement procedures (separate entry the same day). These are positions in an open docket, not Commission decisions; reply comments are due 4 January 2027.

## Why it matters / what's new (ZH)
本条目直接阅读了设备厂商在 UWB 立法程序中所提交的文件。Apple 建议 FCC 研究将 Channel 9 室内限值提高 10 dB，与知识库已有的 UWB Alliance 诉求相呼应，其关于波形和“at any point in time”的立场则与 Wi-Fi Alliance 形成对照：后者仅在按波形分别做干扰评估并配套相应限值与测量程序的前提下接受修订定义（同日另有条目）。这些都是公开案卷中的各方立场，并非 FCC 决定；回复意见截止日为 2027 年 1 月 4 日。

## Images
None.
