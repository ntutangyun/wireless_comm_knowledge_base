---
id: 2026-12-29_fcc-uwb-nprm-nativeclaim-reply-rule-text
date_published: 2026-12-28
date_found: 2026-12-29
type: industry-news
technology: uwb
title_en: "Reply comments in ET Docket 26-245 say the FCC's proposed UWB rule text does not match its preamble, and draft amendments on test method, dwell time and duty cycle"
title_zh: "ET Docket 26-245 答复意见称 FCC 拟议 UWB 规则文本与序言不一致，并就测试方法、驻留时间和占空比提出修订条文"
url: "https://www.fcc.gov/ecfs/document/26110087567/1"
source_quality: full
topics: [FCC, Part-15, UWB, regulatory, spectrum-policy, dwell-time, duty-cycle, ET Docket 26-245]
topic_primary: uwb-fi-ra
topics_secondary: [uwb-radar]
novelty_score: 3
cover: "assets/2026-12-29_fcc-uwb-nprm-nativeclaim-reply-rule-text/cover.png"
cover_kind: screenshot
---

## Summary (EN)
The Native Claim Firm (NCF) filed reply comments in the FCC's UWB proceeding (ET Docket 26-245), received on 28 December 2026. NCF supports replacing repeated waivers with general UWB rules, and recommends five amendments so that the printed rule text does what the notice says. It reports that four of seven changes do not match between the preamble and the text.

NCF calls the most important defect the one in §15.521(d): the preamble says the paragraph will specify that, if pulse gating is used, measurements may be made in normal operating mode, but the printed text deletes the current pulse-gating sentence and puts nothing in its place. The other requests concern dwell time for hopping, stepping or sweeping transmitters, changes to §15.521(a) on toys and ships, the missing text for the proposed new device category, and §15.525's provision for areas where imaging is prohibited, which the removal would also delete.

NCF states the limits of its review: it worked from the Federal Register synopsis, did not review the full text of FCC 26-66, the comments in the FCC's electronic filing system, ANSI C63.10-2020 or any FCC/NTIA coordination report, and made no laboratory measurements.

## Summary (ZH)
The Native Claim Firm（NCF）在 FCC 的 UWB 程序（ET Docket 26-245）中提交了答复意见，接收日期为 2026 年 12 月 28 日。NCF 支持用通用 UWB 规则取代反复发放的豁免，并建议做五项修订，使印发的规则文本与公告所述一致。它指出，七项变更中有四项在序言与条文之间不一致。

NCF 认为最重要的缺陷在 §15.521(d)：序言称该段将明确，若采用脉冲门控，可在正常工作模式下测量；但印发的条文删除了现行的脉冲门控语句，且未写入任何替代内容。其余请求涉及跳频、步进或扫频发射机的驻留时间，§15.521(a) 中关于玩具和船舶的改动，拟议新设备类别缺少条文，以及删除 §15.525 时会一并删去的禁止成像区域规定。

NCF 说明了其审阅范围的局限：依据的是《联邦公报》刊载的摘要，未审阅 FCC 26-66 全文、FCC 电子备案系统中的意见、ANSI C63.10-2020 或任何 FCC/NTIA 协调报告，也未做任何实验室测量。

## Key technical points (EN)
- **Measurement method:** NCF asks the rule to allow measurement in normal operating mode when pulse gating, hopping, stepping or sweeping is used, with the highest averaging interval governing, but to keep gated-on, function-stopped testing in 1164–1240 MHz and 1559–1610 MHz. It also asks to reconcile the text's "1 MHz or 1KHz" resolution bandwidth wording with the following sentence, which still fixes 1 MHz.
- **Why the method matters:** by NCF's calculation, assuming one visit per millisecond, a device spending 58 µs of each millisecond on one frequency could be 12.4 dB higher while on that frequency than a stopped-sweep test would allow and still pass the same average limit; at 2 µs the difference is 27.0 dB. The separate peak limit still applies.
- **Dwell time:** NCF says the proposed UWB definition carries forward the waivers' relief from meeting the bandwidth at any point in time, but not their time limits. It proposes a new §15.521(k): reach the bandwidth within each hop, step or sweep sequence, complete each sequence within 100 ms, and stay no more than 280 µs at a time on any one step or within any 5 MHz segment of a continuous sweep.
- **Toys and ships:** the printed §15.521(a) drops the toy ban and allows operation on ships within inland waters, although the preamble only seeks comment. NCF supports lifting the toy ban provided the general UWB limits continue to apply, asks for reasons, and proposes defining "inland waters" by 33 CFR 83.03(q).
- **New device category:** no rule text creates it. On the proposed duty cycle of under 1% in any 24-hour period, NCF notes that this permits 14.4 minutes of continuous transmission, and suggests 1% of any 60-second period (0.6 s).
- **Section 15.525:** removing the whole section would also remove the provision for areas where imaging systems are prohibited. NCF proposes dropping the advance filing while keeping any prohibited areas as a posted list.

## Key technical points (ZH)
- **测量方法：** NCF 请求规则允许在采用脉冲门控、跳频、步进或扫频时按正常工作模式测量，并以最高的平均区间为准；但在 1164–1240 MHz 和 1559–1610 MHz 频段保留门控开启、相关功能停止的测试。它还请求理顺条文中“1 MHz 或 1KHz”分辨率带宽的表述与下一句仍固定为 1 MHz 之间的矛盾。
- **方法为何重要：** 按 NCF 的计算（假设每毫秒访问一次），每毫秒在某一频率停留 58 µs 的设备，在该频率上的电平可比停扫测试所允许的高 12.4 dB，仍能通过同一平均限值；停留 2 µs 时差值为 27.0 dB。单独的峰值限值仍然适用。
- **驻留时间：** NCF 称拟议的 UWB 定义沿用了豁免中“无需在任一时刻满足带宽”的放宽，却没有沿用其时间限制。它建议新增 §15.521(k)：在每个跳频、步进或扫频序列内达到该带宽，每个序列在 100 ms 内完成，且在任一频率步进上或连续扫频的任一 5 MHz 段内每次停留不超过 280 µs。
- **玩具与船舶：** 印发的 §15.521(a) 取消了玩具禁令，并允许在内陆水域内的船舶上运行，而序言只是征求意见。NCF 支持在通用 UWB 限值继续适用的前提下取消玩具禁令，要求说明理由，并建议按 33 CFR 83.03(q) 界定“内陆水域”。
- **新设备类别：** 没有任何条文设立该类别。对于拟议的“任意 24 小时内低于 1%”占空比，NCF 指出这允许连续发射 14.4 分钟，建议改为任意 60 秒内的 1%（0.6 秒）。
- **第 15.525 条：** 整条删除会一并删去关于禁止成像系统运行区域的规定。NCF 建议取消事前备案，同时把任何禁用区域以公布清单的形式保留。

## Why it matters / what's new (EN)
The filing reads the proposed amendatory text against the preamble of the NPRM (2026-09-14_fcc-uwb-part15-rules-overhaul-nprm) and supplies replacement wording. Duty-cycle windows were also raised earlier in the docket: CTIA asked for limits over shorter periods in addition to the 24-hour one (2026-12-21_fcc-uwb-nprm-ctia-comments-7-ghz-mobile-layered-duty-cycle-limits), while Arctic Sensing asked that the 24-hour cap not apply to sensing devices (2026-12-23_fcc-uwb-nprm-arctic-sensing-comments-separate-sensing-category). These are requests in an open docket, not rules.

## Why it matters / what's new (ZH)
这份提交件将拟议修订条文与 NPRM（2026-09-14_fcc-uwb-part15-rules-overhaul-nprm）的序言逐项对照，并给出替代措辞。占空比的统计窗口此前已在案卷中被提及：CTIA 要求在 24 小时限制之外增加更短时间窗口的限制（2026-12-21_fcc-uwb-nprm-ctia-comments-7-ghz-mobile-layered-duty-cycle-limits），而 Arctic Sensing 要求 24 小时上限不适用于感知设备（2026-12-23_fcc-uwb-nprm-arctic-sensing-comments-separate-sensing-category）。这些只是公开案卷中的请求，并非规则。

## Images
None.
