---
id: 2026-12-14_arxiv-national-view-starlink-pricing-affordability-dynamic-pricing-bead
date_published: 2026-11-25
date_found: 2026-12-14
type: academic-paper
technology: satellite
title_en: "A National View into Starlink's Evolving Pricing and Affordability"
title_zh: "全国视角下 Starlink 定价与可负担性的演变"
url: "https://arxiv.org/abs/2611.34050"
source_quality: full
topics: [Starlink, residential pricing, dynamic pricing, affordability, BEAD, measurement study, demand surcharge]
topic_primary: starlink
topics_secondary: []
novelty_score: 3
cover: "https://arxiv.org/html/2611.34050v2/map_simple_column.png"
cover_kind: figure
---

## Summary (EN)

This measurement paper (Shaddi Hasan; arXiv v1 25 November 2026, v2 revised 10 December 2026, cs.NI) collects Starlink's residential offers across the United States. The author finds that offers are uniform within H3 resolution-6 grid cells (about 36 km2), so one query per populated cell, more than 160,000 cells, suffices. Three survey rounds were taken (11 to 26 October, 24 to 29 November, 1 to 4 December 2026), with a rate-limited crawl and no contact information submitted. The paper describes this as the first national census of Starlink's residential pricing, which is the author's own framing.

In October the plans were Residential 100 Mbps at $55 per month, Residential 200 Mbps at $85 and Residential Max at $130, but some cells offered only Max or added demand surcharges of $100 to $1,500 (clustered in east Texas, Louisiana, Puget Sound and Alaska). In November each cell received a price adjustment of -20%, -10%, +10%, +20% or none, with Max-only cells priced at $143 or $156. Temporary promotions masked the change, but underlying first-year cost rose for 35.6 million locations and fell for 3.6 million. Using a 2%-of-monthly-income affordability threshold, about 27 million households are priced out at non-promotional prices, of which 5.9 million are attributed to service restrictions, surcharges or increases.

## Summary (ZH)

这篇测量论文（Shaddi Hasan；arXiv v1 于 2026 年 11 月 25 日提交，v2 于 12 月 10 日修订，cs.NI）采集了美国各地 Starlink 的住宅套餐报价。作者发现报价在 H3 分辨率 6 的网格单元（约 36 平方公里）内一致，因此对每个有人居住的单元查询一次（超过 16 万个单元）即可。共进行三轮调查（2026 年 10 月 11 日至 26 日、11 月 24 日至 29 日、12 月 1 日至 4 日），爬取受速率限制，且未提交任何联系信息。论文称这是首次对 Starlink 住宅定价的全国普查，此为作者自述。

10 月的套餐为 Residential 100 Mbps（每月 55 美元）、Residential 200 Mbps（85 美元）和 Residential Max（130 美元），但部分单元只提供 Max 套餐，或附加 100 至 1,500 美元的需求附加费（集中在得克萨斯东部、路易斯安那、普吉特海湾和阿拉斯加）。11 月起每个单元获得 -20%、-10%、+10%、+20% 或不变的价格调整，仅 Max 的单元定价为 143 或 156 美元。临时促销掩盖了变化，但实际首年费用在 3,560 万个地点上升、仅在 360 万个地点下降。以月收入 2% 为可负担性阈值，按非促销价格约 2,700 万户家庭负担不起，其中 590 万户可归因于服务限制、附加费或涨价。

## Key technical points (EN)

- **Method:** one pricing query per H3 resolution-6 cell; 162,027 cells in October, 166,265 in November and December, 161,948 in the comparison set; 99.97% of queries returned served-with-prices results.
- **Constrained cells:** Max-only or surcharged cells rose from 9.8% of cells (14.2% of locations) in October to 22.5% of cells (35.9% of locations, 38.5 million) in December.
- **Dynamic pricing:** from November, 11.1% of cells (22.4 million locations) had +10% or +20% underlying prices by December, while 7,460 cells in Kansas and northern Missouri saw 10 to 20% cuts.
- **Affordability:** about $57 per month first-year base price needs roughly $34k annual income under the 2% rule; about 27 million households are priced out, up 1.4 million from October; in Max-only areas 53% of households are priced out.
- **BEAD:** of about 468,000 award locations (445,978 matched), 148,337 (33.3%) are in constrained pricing areas; Texas has 44,947 of 59,904 award locations constrained. The paper notes that under NTIA's zero-outlay model agreement, rates could not be regulated.
- **Limitations:** only new-customer prices observed; income data (ACS 2020 to 2024) predates the late-2026 prices; constrained pricing is a signal of possible capacity limits, not a capacity measurement.

## Key technical points (ZH)

- **方法：** 对每个 H3 分辨率 6 单元查询一次价格；10 月 162,027 个单元，11 月和 12 月 166,265 个，对比集 161,948 个；99.97% 的查询返回了带价格的有服务结果。
- **受限单元：** 仅 Max 或带附加费的单元，由 10 月占单元 9.8%（地点 14.2%）升至 12 月占单元 22.5%（地点 35.9%，3,850 万个）。
- **动态定价：** 自 11 月起，到 12 月 11.1% 的单元（2,240 万个地点）实际价格上涨 10% 或 20%，而堪萨斯和密苏里北部 7,460 个单元降价 10% 至 20%。
- **可负担性：** 首年基础价约每月 57 美元，按 2% 规则需年收入约 3.4 万美元；约 2,700 万户负担不起，比 10 月增加 140 万；在仅提供 Max 的地区，53% 的家庭负担不起。
- **BEAD：** 约 46.8 万个资助地点（匹配 445,978 个）中，148,337 个（33.3%）位于受限定价区域；得克萨斯 59,904 个资助地点中 44,947 个受限。论文指出，在 NTIA 的零支出示范协议下，资费不受监管。
- **局限：** 仅观察到新客户价格；收入数据（ACS 2020 至 2024）早于 2026 年末的价格；受限定价只是可能存在容量限制的信号，而非容量测量。

## Why it matters / what's new (EN)

The paper adds a nationwide price-side view to Starlink's availability story, showing that offered cost varies by cell and shifted with the November move to dynamic pricing. It measures offers, not delivered service quality or capacity.

## Why it matters / what's new (ZH)

论文为 Starlink 的可用性叙事补充了全国范围的价格视角，表明报价因单元而异，并随 11 月转向动态定价而变化。它测量的是报价，而非实际服务质量或容量。

## Images

None.
