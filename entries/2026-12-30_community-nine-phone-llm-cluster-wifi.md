---
id: 2026-12-30_community-nine-phone-llm-cluster-wifi
date_published: 2026-12-04
date_found: 2026-12-30
type: community-signal
technology: edge-ai
title_en: "Nine old Android phones as an LLM cluster over Wi-Fi: a published project reports split-model speeds and Wi-Fi power-save latency"
title_zh: "九部旧安卓手机经 Wi-Fi 组成大模型集群：开源项目公布模型切分速度与 Wi-Fi 省电时延实测"
url: "https://github.com/The-Geek-Freaks/smartphone-llm-cluster"
source_quality: full
topics: [Wi-Fi, llama.cpp-RPC, on-device-LLM, pipeline-parallelism]
topic_primary: distributed-inference
topics_secondary: [offload-energy, home-edge-ai]
novelty_score: 3
cover: "https://raw.githubusercontent.com/The-Geek-Freaks/smartphone-llm-cluster/HEAD/docs/img/dashboard.png"
cover_kind: figure
---

## Summary (EN)
The open-source project smartphone-llm-cluster, published on GitHub by The Geek Freaks, runs nine unrooted Android phones as a language-model cluster over Wi-Fi. A model that does not fit one phone is split by layers across several using llama.cpp's RPC backend; a model that fits runs as whole copies behind a load balancer. A small controller on the home network plans the layers. The authors publish raw logs for most of the tests; some figures, including the 1.01 and 1.42 tokens/s rows, come from their run notes; the figures were measured on 4 December 2026 on one home router with two 5 GHz radios, CPU only, and most rows are two or three short probes.

For Mistral 7B (Q4_K_M) split over three phones, decode speed rose from 1.01 tokens per second with dark screens to 1.42 with the Wi-Fi radios kept awake; a different set of three phones, with the app in the foreground at load time and more layers on the faster phones, reached about 3.1. A single Pixel 9 Pro holding the whole model was faster, so the authors advise splitting only what does not fit. A fourth phone made the split slower because each phone in the chain adds a network hop per token.

On an idle link with dark screens, some phones answered after a median of 30 to 270 ms; a keepalive of 20 small packets per second brought this to 8 to 11 ms. At 3.19 tokens per second with three phones, the authors estimate that 18 to 54 % of the token time is spent waiting for the network. Wi-Fi Direct between two phones alongside the home network gave no gain.

## Summary (ZH)
The Geek Freaks 在 GitHub 发布的开源项目 smartphone-llm-cluster，把九部未 root 的安卓手机经 Wi-Fi 组成大语言模型集群。单机装不下的模型用 llama.cpp 的 RPC 后端按层切分到多部手机；装得下的模型则以完整副本运行在负载均衡器之后，由家庭网络上的一台小型控制器规划层分配。作者公开了大部分测试的原始日志，部分数字（包括 1.01 与 1.42 token/s 两行）来自其运行笔记；数据于 2026 年 12 月 4 日在一台带两个 5 GHz 射频的家用路由器上测得，仅用 CPU，多数行是两到三次短请求。

Mistral 7B（Q4_K_M）切分到三部手机时，熄屏状态下解码速度为每秒 1.01 个 token，保持 Wi-Fi 射频唤醒后为 1.42；换用另一组三部手机，在应用处于前台时加载模型并给较快手机分配更多层后约为 3.1。装得下整个模型的单部 Pixel 9 Pro 更快，因此作者建议只切分单机装不下的模型。加入第四部手机反而使切分变慢，因为链路上每部手机每个 token 都多一个网络跳。

熄屏且链路空闲时，部分手机的响应时延中位数为 30 至 270 ms；每秒发送 20 个小保活包后降到 8 至 11 ms。三部手机以每秒 3.19 个 token 运行时，作者估算 18% 至 54% 的 token 时间用于等待网络。在保留家庭网络连接的同时让两部手机走 Wi-Fi Direct，没有带来收益。

## Key technical points (EN)
- Layer split over llama.cpp RPC (through the DistAI app); whole-model copies for throughput.
- Mistral 7B split: 1.01 → 1.42 (Wi-Fi kept awake) → about 3.1 tokens/s (last figure on a different set of three phones).
- Idle-link latency 30–270 ms on some phones under power save, 8–11 ms with a 20 packet/s keepalive.
- Five SmolLM2 135M copies with five or six simultaneous requests: 439–465 tokens/s in total.
- Limits stated by the authors: short runs only, power draw not measured, no authentication anywhere.

## Key technical points (ZH)
- 经 llama.cpp RPC（借助 DistAI 应用）按层切分；以完整副本换吞吐。
- Mistral 7B 切分：1.01 → 1.42（Wi-Fi 保持唤醒）→ 约 3.1 token/s（最后一项为另一组三部手机）。
- 省电状态下部分手机空闲链路时延 30–270 ms，用每秒 20 个包的保活后为 8–11 ms。
- 五个 SmolLM2 135M 副本并发处理五到六个请求：总计 439–465 token/s。
- 作者声明的局限：仅短时运行、未测功耗、全系统无认证。

## Why it matters / what's new (EN)
A community measurement, with logs, of how Wi-Fi power save and per-hop round trips affect a layer-split model on consumer phones. It is one rack measured by its own builders and has not been independently reproduced. It entered this knowledge base as a late pickup, 26 days after the measurement date.

## Why it matters / what's new (ZH)
这是一份附日志的社区实测，展示 Wi-Fi 省电和逐跳往返时延如何影响消费级手机上的按层切分推理。它是项目作者对自家一套设备的测量，尚无独立复现。本条为迟收录，距测量日期 26 天。

## Images
![Cluster dashboard with the phone rack and split models | 集群控制台：手机机架与切分模型](https://raw.githubusercontent.com/The-Geek-Freaks/smartphone-llm-cluster/HEAD/docs/img/dashboard.png)
