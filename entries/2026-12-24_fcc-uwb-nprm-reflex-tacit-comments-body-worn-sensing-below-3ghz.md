---
id: 2026-12-24_fcc-uwb-nprm-reflex-tacit-comments-body-worn-sensing-below-3ghz
date_published: 2026-12-02
date_found: 2026-12-24
type: industry-news
technology: uwb
title_en: "Tacit's comments on the FCC UWB NPRM (ET Docket 26-245): a body-worn, AI-based sensing subclass at 400 MHz to 3.1 GHz for silent speech, governed by dwell time and duty cycle"
title_zh: "Tacit 对 FCC UWB NPRM（ET Docket 26-245）的意见：为无声语音设备设立 400 MHz–3.1 GHz 穿戴式 AI 感知子类别，以驻留时间和占空比约束"
url: "https://www.fcc.gov/ecfs/document/26110085777/1"
source_quality: full
topics: [FCC, Part-15, UWB, regulatory, spectrum-policy, radar-sensing, silent-speech, wearables, ET Docket 26-245]
topic_primary: uwb-radar
topics_secondary: []
novelty_score: 3
cover: "assets/2026-12-24_fcc-uwb-nprm-reflex-tacit-comments-body-worn-sensing-below-3ghz/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Reflex Technologies, Inc., which operates as Tacit and describes itself as a U.S. technology company founded in 2023, filed comments dated 2 December 2026 supporting the FCC's NPRM to update the UWB rules (ET Docket 26-245, FCC 26-66). This entry summarises the filing and its proposed rule text, read in full from the FCC file server. Tacit describes a head-worn, very low power radar-based device that detects changes in the oral cavity to identify words without sound. It uses stepped-frequency RF sensing below 3.1 GHz, interpreted by AI models, and Tacit says it does not fit squarely within any existing UWB category.

The company argues that access below 3.1 GHz is needed because biological tissue is a lossy dielectric whose attenuation rises steeply with frequency: it puts penetration depth in muscle at roughly 2 to 4 cm near 1 GHz (power and field depth, respectively) and under 1 cm above 5 GHz. It asks for operation from 400 MHz to 3.1 GHz at the Section 15.209 general emission limits, including in restricted bands other than the GPS bands, and for an AI-based body-worn sensing category or subclass open to consumer use. A footnote says Tacit tests under FCC Part 5 experimental licence WQ2XGB and has a waiver petition on Section 15.31(c) pending (ET Docket 26-309, filed 24 September 2026).

## Summary (ZH)
Reflex Technologies, Inc.（对外以 Tacit 名义运营，自称是 2023 年成立的美国技术公司）于 2026 年 12 月 2 日向 FCC 提交意见，支持更新 UWB 规则的 NPRM（ET Docket 26-245，FCC 26-66）。本条目概述该意见及其拟议规则文本（已从 FCC 文件服务器完整阅读）。Tacit 介绍了一种头戴式、极低功率的雷达感知设备：它检测口腔内的变化，在不发声的情况下识别词语。该设备在 3.1 GHz 以下做步进频率射频感知，由 AI 模型解读；Tacit 称它无法归入任何现有 UWB 类别。

该公司称必须使用 3.1 GHz 以下频段，因为生物组织是有损介质，衰减随频率急剧上升：肌肉中的穿透深度在 1 GHz 附近约为 2 至 4 厘米（分别按功率深度和场强深度），5 GHz 以上则不足 1 厘米。它请求允许在 400 MHz 至 3.1 GHz 按第 15.209 条的一般发射限值运行，包括 GPS 频段以外的限制频段，并设立面向消费者的 AI 穿戴感知类别或子类别。脚注称 Tacit 依据 FCC Part 5 实验许可 WQ2XGB 进行测试，另有一项关于第 15.31(c) 条的豁免请求待决（ET Docket 26-309，2026 年 9 月 24 日提交）。

## Key technical points (EN)
- **Waveform measurement:** supports removing the "at any point in time" requirement and measuring stepped, swept and hopping waveforms in their normal operating mode. Tacit says a stepped system spanning 400 MHz to 3.1 GHz would then meet the bandwidth criteria of the Section 15.503(d) UWB transmitter definition. It also says the NPRM describes a normal-operating-mode provision for Section 15.521(d) that the Appendix A rule text omits.
- **Dwell time and duty cycle:** Tacit wants these to be the governing measures for stepped and hopping signals, under the Section 15.209 average limit measured with the sequence active and averaged over the 100 ms period of Section 15.35(c) instead of the 1 ms period of Section 15.521(d), with no new emission metric.
- **Example value:** about 200 µs dwell per discrete frequency, which the filing places between waiver conditions of 58 µs (Rod Radar) and 4.5 ms (Sensible Medical). The rule text leaves it in brackets as a placeholder.
- **Restricted bands:** the proposed rule keeps GPS-band limits in 1164-1240 MHz and 1559-1610 MHz. If the Commission will not open all other restricted bands, Tacit offers two fallbacks: hopping-only operation there under tighter duty-cycle conditions, or at a minimum operation in the non-restricted bands, such as 1722.2-2200 MHz.
- **Compliance:** an optional measurement on a tissue-equivalent head or body phantom in the worn position.

## Key technical points (ZH)
- **波形测量：** 支持删除“任一时刻”要求，并在正常工作模式下测量步进、扫频和跳频波形。Tacit 称这样一来，跨越 400 MHz 至 3.1 GHz 的步进系统即满足第 15.503(d) 条 UWB 发射机定义的带宽条件。它还指出，NPRM 正文描述了可写入第 15.521(d) 条的正常工作模式条款，但附录 A 的规则文本遗漏了该条款。
- **驻留时间与占空比：** Tacit 主张以二者作为步进和跳频信号的主要衡量指标，沿用第 15.209 条平均限值，在序列开启状态下测量，并按第 15.35(c) 条的 100 ms（而非第 15.521(d) 条的 1 ms）取平均，不新增发射指标。
- **示例数值：** 每个离散频点驻留约 200 µs，文件称其介于豁免条件 58 µs（Rod Radar）与 4.5 ms（Sensible Medical）之间；规则文本中该值以方括号占位。
- **限制频段：** 拟议规则在 1164-1240 MHz 和 1559-1610 MHz 保持 GPS 频段限值。若 FCC 不愿开放其余全部限制频段，Tacit 给出两个备选：仅允许跳频方式在占空比更严的条件下进入，或至少允许在非限制频段（如 1722.2-2200 MHz）运行。
- **合规测试：** 可选在组织等效的头部或身体模型上按佩戴位置测量。

## Why it matters / what's new (EN)
This entry adds a body-worn sensing use below the 3.1-10.6 GHz range to the KB's coverage of ET Docket 26-245. Tacit supports a separate AI-based sensing class, while VitalThings asks for a sensing category that is not tied to AI (2026-12-23_fcc-uwb-nprm-vitalthings-comments-sensing-class-continuous-monitoring). The filing states that Tacit intends to provide measured data as the record develops; these are positions in an open docket, not rules, and reply comments are due 4 January 2027.

## Why it matters / what's new (ZH)
本条目为知识库的 ET Docket 26-245 案卷补充了一类低于 3.1-10.6 GHz 范围的穿戴式感知用途。Tacit 支持设立单独的 AI 感知类别，而 VitalThings 主张感知类别不与 AI 绑定（2026-12-23_fcc-uwb-nprm-vitalthings-comments-sensing-class-continuous-monitoring）。文件称 Tacit 打算随案卷推进提供实测数据。这些只是公开案卷中的立场，并非规则；回复意见截止日为 2027 年 1 月 4 日。

## Images
None.
