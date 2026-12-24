---
id: 2026-12-24_fcc-uwb-nprm-alphatheta-comments-geofencing-6-9ghz-duty-cycle
date_published: 2026-12-02
date_found: 2026-12-24
type: industry-news
technology: uwb
title_en: "AlphaTheta's comments on the FCC UWB NPRM (ET Docket 26-245): a non-geofencing compliance option, 6-9 GHz with up to 2.5 GHz bandwidth, long-term duty-cycle limits"
title_zh: "AlphaTheta 对 FCC UWB NPRM（ET Docket 26-245）的意见：保留无需地理围栏的合规方式、6-9 GHz 最大 2.5 GHz 带宽、按长时间窗口限制占空比"
url: "https://www.fcc.gov/ecfs/document/26110085734/1"
source_quality: full
topics: [FCC, Part-15, UWB, regulatory, spectrum-policy, duty-cycle, geofencing, ET Docket 26-245]
topic_primary: uwb-ranging
topics_secondary: []
novelty_score: 3
cover: "assets/2026-12-24_fcc-uwb-nprm-alphatheta-comments-geofencing-6-9ghz-duty-cycle/cover.png"
cover_kind: screenshot
---

## Summary (EN)
AlphaTheta Corporation, a Japan-based company headquartered in Yokohama that develops and markets DJ systems, audio products and music software under the AlphaTheta and Pioneer DJ brands, filed comments dated 2 December 2026 in the FCC's UWB rulemaking (ET Docket 26-245). This entry summarises the 5-page filing, read in full from the FCC file server. The company says that, in addition to its audio business, it is developing impulse radio UWB ranging technology.

The comments cover three areas: the proposed geofencing requirement for UWB operation on ships in inland waters, the proposed application of maritime and aeronautical technical standards, and technical parameters for the new UWB device category, which AlphaTheta analyses using the existing handheld category as its basis.

## Summary (ZH)
AlphaTheta Corporation 是总部位于日本横滨的公司，以 AlphaTheta 和 Pioneer DJ 品牌开发销售 DJ 系统、音频产品和音乐软件。该公司于 2026 年 12 月 2 日在 FCC 的 UWB 规则制定程序（ET Docket 26-245）中提交意见。本条目概述该份 5 页文件（已从 FCC 文件服务器完整阅读）。公司称，除音频业务外，它正在开发脉冲无线电 UWB 测距技术。

意见涉及三个方面：拟议的内河船舶 UWB 运行地理围栏要求、拟议适用的海事与航空技术标准，以及新 UWB 设备类别的技术参数（AlphaTheta 以现有手持类别为分析基础）。

## Key technical points (EN)
- **Geofencing:** many UWB ranging devices lack the capability to support location-based controls, so devices that cannot support automated geofencing should keep warning statements and operational restrictions as an alternative.
- **Maritime standards:** rely on existing Part 15 emission limits; do not require IEC 60533 or IEC 60945 compliance of Part 15 UWB devices unless evidence shows a need, noting that Section 15.250 operation has been permitted aboard vessels for more than twenty years without maritime EMC requirements.
- **Band and bandwidth:** 6-9 GHz with a maximum bandwidth of 2.5 GHz, consistent with the Bosch proposal. The company says future IEEE 802.15.4ab developments include pulse repetition frequencies (PRF) up to 499.2 MHz, so devices may need bandwidths approaching 1 GHz.
- **Long-term duty cycle:** at most 5% over one minute and at most 1% over 24 hours. It cites low-duty-cycle requirements elsewhere, where 11.6% is evaluated over one second.
- **PRF:** a separate limit may be unnecessary given peak and average emission limits; if one is set, 500 MHz would be appropriate.
- **Antenna and height:** an antenna pattern with upper and lower nulls and about 60 degrees beamwidth appears reasonable, but pointing requirements may not be practical; installation up to 20 m for devices with reliable height-based geofencing, otherwise about 3 m or lower with user instructions and warnings.
- **Unchanged:** existing handheld emission limits, with no additional operating-environment restrictions.

## Key technical points (ZH)
- **地理围栏：** 许多 UWB 测距设备不具备支持基于位置控制的能力，因此无法支持自动地理围栏的设备应可继续以警示声明和使用限制作为替代合规方式。
- **海事标准：** 继续以现有 Part 15 发射限值为准；除非有证据表明必要，不应要求 Part 15 UWB 设备符合 IEC 60533 或 IEC 60945；公司指出第 15.250 条设备获准在船上运行已逾二十年，并无海事 EMC 要求。
- **频段与带宽：** 6-9 GHz、最大带宽 2.5 GHz，与 Bosch 提案一致。公司称未来 IEEE 802.15.4ab 的发展包含最高 499.2 MHz 的脉冲重复频率（PRF），因此设备可能需要接近 1 GHz 的带宽。
- **长期占空比：** 一分钟内最多 5%，24 小时内最多 1%；并援引其他法域的低占空比要求（按一秒周期评估 11.6%）。
- **PRF：** 鉴于已有峰值和平均发射限值，可能无需单独限值；若设限，500 MHz 较为合适。
- **天线与高度：** 上下方向有零陷、波束宽度约 60 度的方向图较合理，但指向要求可能难以实施；具备可靠高度地理围栏的设备允许安装至 20 米，否则约 3 米或以下并配用户说明和警示。
- **保持不变：** 沿用现有手持设备发射限值，不增加运行环境限制。

## Why it matters / what's new (EN)
This entry adds a filing from an audio-equipment maker with concrete duty-cycle numbers to the KB's ET Docket 26-245 coverage. SPARK Microsystems, by contrast, asks for no duty cycle and no PRF limit (2026-12-21_fcc-uwb-nprm-spark-microsystems-comments-50-mhz-bandwidth-no-duty-cycle-no-prf-limit). These are positions in an open docket, not rules; reply comments are due 4 January 2027.

## Why it matters / what's new (ZH)
本条目为知识库的 ET Docket 26-245 案卷补充了一家音频设备商给出具体占空比数值的意见。相比之下，SPARK Microsystems 请求不设占空比和 PRF 限制（2026-12-21_fcc-uwb-nprm-spark-microsystems-comments-50-mhz-bandwidth-no-duty-cycle-no-prf-limit）。这些只是公开案卷中的立场，并非规则；回复意见截止日为 2027 年 1 月 4 日。

## Images
None.
