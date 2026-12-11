---
id: 2026-12-11_nearlink-sle-vs-ble-through-wall-coverage-measurement-cisr
date_published: 2026-08-01
date_found: 2026-12-11
type: academic-paper
technology: nearlink
title_en: "CISR 2026: SparkLink Low Energy vs BLE 5.2 line-of-sight and through-wall measurements, SLE rate about 36x BLE at 7.8 m"
title_zh: "CISR 2026：星闪 SLE 与 BLE 5.2 视距及穿墙实测对比，7.8 米处 SLE 速率约为 BLE 的 36 倍"
url: "https://doi.org/10.1109/CISR70722.2026.11680450"
source_quality: "abstract_only (IEEE Xplore full text gated; abstract and venue/date metadata read via the OpenAlex record)"
topics: [NearLink, SparkLink, SLE, BLE, coverage, through-wall, packet-loss, indoor-deployment]
topic_primary: nearlink-sle
topics_secondary: [nearlink-coexistence]
novelty_score: 4
---

## Summary (EN)

"Communication-Aware Deployment for Intelligent Unmanned Systems: Sparklink vs. Bluetooth" (Junxia Zhao, Hao Feng, Boyuan Wang, Rong Zheng; Nanjing University of Science and Technology ZiJin College) is a six-page paper at the International Conference on Intelligent Systems and Robotics (CISR), dated 2026-08-01 in OpenAlex (DOI 10.1109/CISR70722.2026.11680450). It compares two low-power short-range links, BLE 5.2 and SparkLink Low Energy (SLE), measuring how distance in line-of-sight (LOS) conditions and different wall obstructions in non-line-of-sight (NLOS) conditions affect signal attenuation, transmission rate and packet loss. The authors report that in LOS the SLE transmission rate at 7.8 m and 54 m is about 36 times and 34 times that of BLE at the same distances. In NLOS they report that SLE stays relatively stable after passing a load-bearing wall, while BLE's bit error rate fluctuates between 10% and 40%. From the measurements they generate coverage heatmaps for typical household layouts, offered as input for planning low-power wireless networks indoors.

## Summary (ZH)

《Communication-Aware Deployment for Intelligent Unmanned Systems: Sparklink vs. Bluetooth》（Junxia Zhao、Hao Feng、Boyuan Wang、Rong Zheng；南京理工大学紫金学院）为国际智能系统与机器人会议（CISR）论文，共6页，OpenAlex 记录日期为 2026-08-01（DOI 10.1109/CISR70722.2026.11680450）。论文比较两种低功耗短距链路——BLE 5.2 与星闪低功耗接入（SLE），测量视距（LOS）下距离以及非视距（NLOS）下不同墙体遮挡对信号衰减、传输速率和丢包率的影响。作者报告：LOS 下 7.8 米和 54 米处 SLE 的传输速率分别约为同距离 BLE 的 36 倍和 34 倍；NLOS 下 SLE 穿过承重墙后仍相对稳定，而 BLE 的误码率在 10% 至 40% 之间波动。作者据实测数据生成了典型户型的覆盖热力图，供室内低功耗无线网络规划参考。

## Key technical points (EN)

- **Technologies compared**: BLE 5.2 and SLE (SparkLink Low Energy).
- **Test axes**: LOS distance sweep; NLOS with various wall types, including a load-bearing wall.
- **Metrics**: signal attenuation, transmission rate, packet loss / bit error rate.
- **Reported results** (authors' own): SLE rate roughly 36x BLE at 7.8 m and 34x at 54 m in LOS; BLE bit error rate 10-40% behind a load-bearing wall while SLE stays relatively stable.
- **Output**: coverage heatmaps for typical household layouts.
- **Limits of this record**: abstract only; device models, PHY configuration (BLE 1M/2M/coded), transmit power and the absolute SLE rate are not stated, so the ratios cannot be compared across studies.

## Key technical points (ZH)

- **对比技术**：BLE 5.2 与 SLE（星闪低功耗接入）。
- **测试维度**：LOS 距离扫描；NLOS 下多种墙体（含承重墙）。
- **指标**：信号衰减、传输速率、丢包率/误码率。
- **报告结果**（作者自述）：LOS 下 7.8 米处 SLE 速率约为 BLE 的 36 倍，54 米处约 34 倍；承重墙后 BLE 误码率 10%-40%，SLE 相对稳定。
- **产出**：典型户型覆盖热力图。
- **本记录局限**：仅有摘要；设备型号、BLE PHY 配置（1M/2M/Coded）、发射功率及 SLE 绝对速率均未给出，倍数结果无法与其他研究直接比较。

## Why it matters / what's new (EN)

It adds a through-wall dimension that complements the January 2026 ACM TIoT SLE-vs-BLE measurement study already in the KB. The ratios depend on unreported configuration choices and come from a conference paper summarised here from its abstract.

## Why it matters / what's new (ZH)

本文加入穿墙维度，与知识库已收录的 2026 年 1 月 ACM TIoT SLE 与 BLE 实测研究互为补充。倍数结果取决于未披露的配置，且本记录仅依据会议论文摘要。

## Images

_No images._
