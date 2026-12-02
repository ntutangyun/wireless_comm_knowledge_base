---
id: 2026-12-02_arxiv-remote-wifi-performance-tool-paired-measurements-fault-attribution-32-day-deployment
date_published: 2026-11-29
date_found: 2026-12-02
technology: wifi
type: academic-paper
title_en: "A Remote WiFi Performance Tool: Paired Measurements and Fault Attribution from a Month-Long Unattended Deployment"
title_zh: "远程 WiFi 性能测量工具：基于配对测量的故障归因及一个月无人值守部署的结果"
url: "https://arxiv.org/abs/2611.39557"
source_quality: full
topics: [WiFi measurement, application-level QoE, fault attribution, Raspberry Pi probe, shared WiFi, deployment case study]
topic_primary: wifi7-deployment
topics_secondary: []
novelty_score: 2
---

## Summary (EN)
The paper (Selim Gul, University of Liverpool; arXiv 2611.39557, submitted 29 November 2026, 15 pages) describes a tool that measures a WiFi network from inside it, using application workloads rather than a throughput test, and reports a 32-day unattended deployment together with the places where its fault diagnosis failed. A Raspberry Pi 4 joins the network as an ordinary client and, on a schedule, loads a web page in a headless Chromium browser (timings from the browser's Navigation Timing interface), fetches a video with a simulated player (start-up after two seconds of video, stalls recorded when the player runs out of data), fetches mail over IMAP and downloads a file (a 50 MB public test file at the real endpoint; the reference copies serve a 25 MiB file). Every 10 s it also measures round-trip time and packet loss to five destination classes: the default gateway, two public addresses (1.1.1.1 and 8.8.8.8), a large CDN host and the project's cloud reference. The Python probe is about 1,300 lines; records are JSON, stored first in a local SQLite database and uploaded with retries.

The central design is a three-way endpoint split. Web, video and download workloads run against a wired local reference server, an identical cloud copy of the content, and the real service, and the three verdicts (good, degraded or poor) are read as a pattern: all three slow points to the wireless link or the probe itself; local fine but the other two slow points to the uplink or paths beyond; only the real service slow points to that service. The paper states the assumptions and says the pattern is evidence for a class of fault, not a measurement of one segment, and that the design never subtracts one endpoint's time from another's. A health score maps each workload's median headline metric to a 0-100 index tied to the ITU-T P.800 five-point MOS scale (good threshold to 75, poor to 25), combined with stated weights (video 0.35, responsiveness 0.25, web 0.25, download 0.10, email 0.05) and multiplied by availability; the paper says the index is an engineering index, not a validated quality-of-experience measure.

The probe ran for 32 days in July and August 2026 in student accommodation in Liverpool, where the network blocks traffic between clients, so no local reference could run and the gateway round trip stood in for the wireless link. Over the last 10.4 days the round trip to a public address had a median 7.75 ms above the gateway's in the same 10-second cycle; when the gateway's exceeded its own 95th percentile, the public address's exceeded its own in 92% of cases, against 0.4% otherwise (the paper notes this shows the two move together, not how delay divides along the path). A 39-minute loss of off-site reachability on 18 August 2026, while the gateway kept answering, was read by the deployed code as missing data and, after two corrections, as a fault beyond the gateway. Five impairments injected with Linux tc netem and a control were scored against verdicts written down beforehand; the exercise exposed three more defects, and after fixing them the control and three of the five impairments were diagnosed as expected, with the two misses attributed to limits of fixed thresholds. The paper reports that no video rebuffering occurred in the month and catalogues eight cases in which the tool itself created or hid an apparent fault through errors of collection, aggregation or presentation. It concludes that monitoring from a WiFi client proved practical while diagnosis by fixed thresholds was not reliable. The code is stated to be public under the MIT licence.

## Summary (ZH)
本文（利物浦大学 Selim Gul；arXiv 2611.39557，2026 年 11 月 29 日提交，共 15 页）介绍了一种从网络内部、以应用负载而非吞吐测试来测量 WiFi 网络的工具，并报告了 32 天无人值守部署的结果，以及其故障诊断失败之处。一台 Raspberry Pi 4 作为普通客户端加入网络，并按计划执行：在无头 Chromium 浏览器中加载网页（时间取自浏览器的 Navigation Timing 接口）；用模拟播放器获取视频（先缓冲两秒视频后开始播放，播放器数据耗尽时记录卡顿）；通过 IMAP 取邮件；下载文件（真实端点为 50 MB 公共测试文件，参照副本为 25 MiB 文件）。此外它每 10 秒测量一次到五类目的地的往返时延和丢包：默认网关、两个公网地址（1.1.1.1 与 8.8.8.8）、一台大型 CDN 主机以及项目自有的云端参照。该 Python 探针约 1,300 行；记录为 JSON，先写入本地 SQLite 数据库，再带重试地上传。

核心设计是三路端点划分。网页、视频和下载负载分别对有线本地参照服务器、内容完全相同的云端副本以及真实服务运行，三个结论（良好、降级或差）被作为一种模式来解读：三者都慢指向无线链路或探针本身；本地正常而另两者慢指向上行链路或其后的路径；仅真实服务慢则指向该服务。论文说明了所依赖的假设，指出该模式是某一类故障的证据而非对某一段的测量，且设计从不把一个端点的时间减去另一个端点的时间。健康评分将各负载的中位关键指标映射为 0 至 100 的指数，并与 ITU-T P.800 五分制 MOS 对应（良好阈值对应 75，差对应 25），按文中给出的权重合成（视频 0.35、响应性 0.25、网页 0.25、下载 0.10、邮件 0.05），再乘以可用性；论文称该指数是工程指数，而非经过验证的体验质量度量。

探针于 2026 年 7 至 8 月在利物浦的学生公寓运行 32 天；该网络阻止客户端之间的通信，因此无法运行本地参照，只能以网关往返时延代表无线链路。在最后 10.4 天里，到公网地址的往返时延中位数比同一 10 秒周期内网关的高 7.75 ms；当网关的往返时延超过其自身第 95 百分位时，公网地址的往返时延在 92% 的情形下也超过其自身，其余情形下仅为 0.4%（论文指出这只说明二者同步变化，并不说明时延如何沿路径分配）。2026 年 8 月 18 日有一次 39 分钟的站外不可达，而网关仍在应答；已部署代码把它读作数据缺失，经两处修正后读作网关之外的故障。使用 Linux tc netem 注入了五种损伤并设置一个对照，按事先写下的结论评分；该实验又暴露了三处缺陷，修复后对照和五种损伤中的三种按预期被诊断，两次漏判被归因于固定阈值的局限。论文报告该月内未发生视频重缓冲，并列出八个由工具自身在采集、聚合或展示环节造成或掩盖表面故障的案例。结论是：从 WiFi 客户端监测是可行的，而依靠固定阈值诊断并不可靠。代码据称以 MIT 许可公开。

## Key technical points (EN)
- Raspberry Pi 4 client probe: web page load (headless Chromium), simulated video player, IMAP mail fetch, file download (50 MB at the real endpoint, 25 MiB from the references), plus a 10 s baseline of RTT/loss to gateway, 1.1.1.1, 8.8.8.8, a CDN host and a cloud reference.
- Three-way endpoint split (local reference, cloud copy, real service) with verdict-pattern attribution: wireless link or probe, uplink or beyond, or the service; presented as evidence for a fault class, not a segment measurement.
- Health score: 0-100 index anchored to ITU-T P.800 MOS (75 good, 25 poor), weighted video 0.35 / responsiveness 0.25 / web 0.25 / download 0.10 / email 0.05, multiplied by availability; described as an engineering index, not validated QoE.
- Deployment: 32 days in student accommodation with client isolation, so the gateway RTT stood in for the wireless link; public-address RTT a median 7.75 ms above the gateway's over the last 10.4 days; co-exceedance of own 95th percentile 92% versus 0.4%.
- 39-minute off-site outage on 18 Aug 2026 first read as missing data; five netem impairments plus a control scored against pre-written verdicts, three of five impairments and the control diagnosed correctly after fixes; eight measurement artefacts catalogued.

## Key technical points (ZH)
- Raspberry Pi 4 客户端探针：网页加载（无头 Chromium）、模拟视频播放器、IMAP 取邮件、文件下载（真实端点 50 MB，参照副本 25 MiB），另有每 10 秒到网关、1.1.1.1、8.8.8.8、一台 CDN 主机和云端参照的 RTT/丢包基线。
- 三路端点划分（本地参照、云端副本、真实服务）加结论模式归因：无线链路或探针、上行链路及其后、或服务本身；作为某类故障的证据，而非对某一段的测量。
- 健康评分：与 ITU-T P.800 MOS 对应的 0 至 100 指数（75 为良好、25 为差），权重为视频 0.35 / 响应性 0.25 / 网页 0.25 / 下载 0.10 / 邮件 0.05，再乘以可用性；被描述为工程指数，而非经过验证的体验质量。
- 部署：在有客户端隔离的学生公寓运行 32 天，因此以网关 RTT 代表无线链路；最后 10.4 天中公网地址 RTT 比网关的中位数高 7.75 ms；同时超过各自第 95 百分位的比例为 92%，对比 0.4%。
- 2026 年 8 月 18 日的 39 分钟站外中断最初被读作数据缺失；五种 netem 损伤与一个对照按事先写好的结论评分，修复后对照和五种损伤中的三种被正确诊断；共整理出八个测量伪影。

## Why it matters / what's new (EN)
This is a case-study paper on measuring application-level experience over shared WiFi from a client probe, with a catalogue of eight cases in which the tool itself created or hid an apparent fault. The authors say none of the ingredients is new on its own (small probes, browser workloads, gateway comparison, rule-based diagnosis) and that the contribution is an open implementation of one combination plus a record of how its diagnosis fared against a real fault and injected ones. It is a single-site result (one building, two endpoints instead of three at the site), and the authors state that fixed-threshold diagnosis was not reliable. No closely related entry exists in this KB; it sits nearest the deployment-side topic bins.

## Why it matters / what's new (ZH)
这是一篇关于从客户端探针测量共享 WiFi 上应用层体验的案例研究论文，并列出八个由工具自身造成或掩盖表面故障的案例。作者称其各个组成部分单独看都不新（小型探针、浏览器负载、与网关对比、基于规则的诊断），贡献在于对某一种组合的开源实现，以及该诊断在真实故障和注入故障下表现的记录。这是单站点结果（一栋楼，现场只有两个端点而非三个），作者明确指出固定阈值诊断并不可靠。本知识库中没有与之密切相关的条目；它最接近部署侧的主题分类。
