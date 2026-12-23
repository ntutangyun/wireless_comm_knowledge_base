---
id: 2026-12-21_ookla-satellite-elevation-starlink-mobile-ast-spacemobile-study
date_published: 2026-12-15
date_found: 2026-12-21
type: satellite-news
technology: satellite
title_en: "Ookla Study: A Satellite's Height in the Sky Shapes Phone Service on Starlink Mobile and AST SpaceMobile"
title_zh: "Ookla 研究：卫星在天空中的高度决定 Starlink Mobile 与 AST SpaceMobile 的手机服务表现"
url: "https://www.ookla.com/articles/starlink-mobile-ast-spacemobile-study-2026"
source_quality: partial
topics: [Starlink Mobile, direct-to-device, AST SpaceMobile, satellite elevation, handover, timing advance, RootMetrics, measurement study]
topic_primary: sat-direct-device
topics_secondary: [starlink]
novelty_score: 4
cover: "https://www.ookla.com/s/media/2026/12/hero_final2_nologo_bright_3840-1200x675.png"
cover_kind: share
---

## Summary (EN)

Ookla Research (author Luke Kehoe, article dated 15 December 2026) reports a technical study of Starlink Mobile (SpaceX's direct-to-device service, launched as Starlink Direct to Cell) and early trials of AST SpaceMobile. The study combines Ookla background signal scans from Android phones in 22 countries and territories, about 230 hours of RootMetrics modem logs from drive tests on T-Mobile in the U.S. through November 2026 (Samsung Galaxy phones), and published satellite orbits; additional December drives were used to check several findings.

In the drive tests, most drops fell in the same one-second window of a 15-second cycle (78% of dropped Starlink Mobile links versus 7% at the edge of T-Mobile's terrestrial 4G coverage). Using published orbits, Ookla worked out which satellite would be highest in the phone's sky 15 seconds after the window opened: when it was the phone's own serving satellite, 14% of open connections dropped in that second; with one other satellite higher, 50%; with two or more, 74%. Connection setup was also easier with a high satellite: outside handovers, first attempts to open, restore or resume a connection succeeded 94% of the time above 40 degrees and 10% at 15 to 25 degrees.

Other findings reported: a rising Starlink Mobile satellite rarely serves phones until it is about 25 degrees above the horizon as seen from the centre of the ground cell it serves (some phones stay on it below that angle as it sets); a round trip took a median 210 ms on Starlink Mobile versus 79 ms on T-Mobile's 4G network; and for AST SpaceMobile, 12 BlueBird satellites were at operating height in November 2026, giving just under two hours a day with at least one 25 degrees or more above the horizon at Denver's latitude.

## Summary (ZH)

Ookla Research（作者 Luke Kehoe，文章日期 2026 年 12 月 15 日）发布了对 Starlink Mobile（SpaceX 的直连终端服务，最初以 Starlink Direct to Cell 推出）及 AST SpaceMobile 早期试验的技术研究。研究综合了来自 22 个国家和地区 Android 手机的 Ookla 后台信号扫描、截至 2026 年 11 月在美国 T-Mobile 网络上用 Samsung Galaxy 手机完成的约 230 小时 RootMetrics 路测调制解调器日志，以及公开的卫星轨道数据；12 月又增加了路测以验证部分结论。

路测中，多数掉线发生在 15 秒周期内的同一个一秒窗口（Starlink Mobile 掉线链路中 78% 落在该窗口，而 T-Mobile 地面 4G 覆盖边缘为 7%）。Ookla 利用公开轨道推算窗口打开 15 秒后哪颗卫星在手机天空中最高：若是手机当前服务卫星，则 14% 的在线连接在该秒掉线；若另有一颗更高，为 50%；若有两颗或更多，为 74%。卫星较高时连接建立也更容易：在非切换情形下，首次尝试打开、恢复或继续连接的成功率在仰角 40 度以上为 94%，在 15 至 25 度为 10%。

报告的其他发现：从其服务的地面小区中心看，上升中的 Starlink Mobile 卫星通常要到约 25 度仰角才开始为手机服务（卫星下落时部分手机在低于该角度时仍保持连接）；Starlink Mobile 的往返时延中位数为 210 ms，T-Mobile 自有 4G 网络为 79 ms；对 AST SpaceMobile，2026 年 11 月有 12 颗 BlueBird 卫星处于工作高度，在丹佛纬度每天约有近两小时至少一颗位于地平线以上 25 度或更高。

## Key technical points (EN)

- **Drop timing:** 78% of dropped Starlink Mobile links fell in the peak second of each 15-second cycle (7% at the edge of T-Mobile's terrestrial 4G coverage); Ookla could identify connections at greater risk of a drop two seconds in advance. The phone reconnected within two seconds after 70% of the drops in the satellite-position comparison.
- **Handover coordination:** for nearby phones on the same cell given handover commands 0.5 to 2 s apart naming the same target cell, the second phone succeeded 90% of the time when the first succeeded and 9% when the first failed.
- **Timing advance:** with the satellite 25 to 35 degrees up, the middle 90% of timing-advance values on successful attempts spanned about 80 km of the range, versus about 11 km at 70 to 80 degrees; phones were less likely to connect when the value was near either end of the range.
- **Signal strength:** distance alone would make a satellite at 25 to 30 degrees about 6 dB weaker, but same-phone, same-day background scans showed only 1 to 2 dB weaker in the U.S., Canada, Chile and New Zealand, and slightly stronger in Brazil, Australia and Peru.
- **Coverage gaps:** from 6 to 8 October 2026, published orbits show a satellite at least 25 degrees up almost always between about 38 and 52 degrees latitude; between the equator and 22 degrees, 130 to 200 gaps a day, typically 30 to 40 s each. After SpaceX moved one of its two satellite groups to a lower orbit in late 2026, the share of time at the equator with no satellite that high rose from about 8% to 13%, and was back under 10% by early December.
- **Latency:** 32-byte round trip median 210 ms (Starlink Mobile), 79 ms (T-Mobile 4G), about 150 ms (roaming on other terrestrial networks).
- **AST SpaceMobile:** in the U.S. a BlueBird was at least 20 degrees up for 95% of trial readings that passed checks (5% to 15% for time-shifted controls); in Rakuten Mobile's Japan trial 91% of sessions away from one fixed site matched (6% shifted); in the UK 80% matched even though every reading showed no service. London averaged 169 minutes a day with a satellite 25 degrees or more up, Lerwick 31 minutes.

## Key technical points (ZH)

- **掉线时机：**Starlink Mobile 掉线链路的 78% 落在每个 15 秒周期的峰值秒内（T-Mobile 地面 4G 覆盖边缘为 7%）；Ookla 能提前两秒识别掉线风险更高的连接。在卫星位置对比中，70% 的掉线在两秒内重新连上。
- **切换协同：**同一小区内、相隔 0.5 至 2 秒收到指向同一目标小区切换命令的相邻手机，第一部手机成功时第二部成功率为 90%，第一部失败时为 9%。
- **定时提前量：**卫星仰角 25 至 35 度时，成功接入尝试中间 90% 的定时提前量取值跨度约 80 km，而在 70 至 80 度时约 11 km；取值接近范围两端时手机更难连接。
- **信号强度：**仅距离因素会使 25 至 30 度的卫星信号弱约 6 dB，但同手机同日的后台扫描显示，美国、加拿大、智利和新西兰仅弱 1 至 2 dB，巴西、澳大利亚和秘鲁则略强。
- **覆盖间隙：**2026 年 10 月 6 至 8 日，公开轨道显示约 38 至 52 度纬度之间几乎总有一颗卫星仰角不低于 25 度；赤道至 22 度之间每天 130 至 200 个间隙，通常每个 30 至 40 秒。2026 年末 SpaceX 把两组卫星之一移到较低轨道后，赤道处没有这样高卫星的时间占比从约 8% 升至 13%，12 月初回落到 10% 以下。
- **时延：**32 字节往返中位数：Starlink Mobile 210 ms，T-Mobile 4G 79 ms，漫游其他地面网络约 150 ms。
- **AST SpaceMobile：**美国试验中，通过检查的读数里 95% 有一颗 BlueBird 仰角至少 20 度（时间错位对照为 5% 至 15%）；Rakuten Mobile 日本试验中，远离某固定站点的会话有 91% 匹配（错位对照 6%）；英国 80% 匹配，尽管所有读数均显示无服务。伦敦平均每天 169 分钟有卫星仰角 25 度或更高，设得兰 Lerwick 为 31 分钟。

## Why it matters / what's new (EN)

This is an Ookla measurement report that ties direct-to-device phone behaviour to satellite geometry, using published orbits, crowdsourced scans and drive-test modem logs. The article says a University of Minnesota team has since measured the 15-second rhythm in dropped links and links to that team's paper, which is in the KB (2026-12-04_arxiv-starlink-direct-to-cell-beam-reconfigurations-lte-handover-failures, arXiv 2612.00709). The full study (a download linked from the article) was not read; this entry covers the article text, and the AST SpaceMobile figures come from trials as described by Ookla.

## Why it matters / what's new (ZH)

这是一份 Ookla 的测量报告，用公开轨道、众包扫描和路测调制解调器日志，把直连终端的手机行为与卫星几何关联起来。文章称明尼苏达大学团队此后在掉线链路中测得该 15 秒节律，并链接到该团队的论文，即 KB 中的 2026-12-04_arxiv-starlink-direct-to-cell-beam-reconfigurations-lte-handover-failures（arXiv 2612.00709）。完整研究报告（文章中的下载链接）未读，本条目仅覆盖文章正文；AST SpaceMobile 的数据来自 Ookla 所述的试验。

## Images

None.
