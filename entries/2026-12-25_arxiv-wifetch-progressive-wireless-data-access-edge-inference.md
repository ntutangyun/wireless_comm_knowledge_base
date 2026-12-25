---
id: 2026-12-25_arxiv-wifetch-progressive-wireless-data-access-edge-inference
date_published: 2026-12-24
date_found: 2026-12-25
type: academic-paper
technology: edge-ai
title_en: "WiFetch: Progressive Wireless Data Access for Interactive AI"
title_zh: "WiFetch：面向交互式 AI 的渐进式无线数据获取（三设备 Wi-Fi 测试床与仿真）"
url: "https://arxiv.org/abs/2612.40395"
source_quality: full
topics: [Wi-Fi, edge-inference, VLM, progressive-inference, uplink-scheduling]
topic_primary: compute-offloading
topics_secondary: [edge-ai-networking, task-oriented-communication]
novelty_score: 4
cover: "https://arxiv.org/html/2612.40395v1/fig_method.png"
cover_kind: figure
---

## Summary (EN)
Zongxi Liu, Hongyang Du, Kaibin Huang and Dong In Kim (The University of Hong Kong and Sungkyunkwan University, arXiv 24 Dec 2026) study an edge server that answers questions about a scene using camera views uploaded by several mobile devices over a shared wireless uplink. The vision-language model can start processing each view as it arrives and may answer from a subset of them.

WiFetch lets the server choose and authorise individual transfers, drawing on the write operation of remote direct memory access. It weighs how much a further view is expected to improve a timely correct answer against its airtime and memory cost and the computation still left before the deadline. It can stop fetching and answer with what it has. The authors implement this as a receiver-authorised protocol on existing network stacks.

On a Wi-Fi testbed with three Jetson devices sharing one access point wired to the GPU host, WiFetch achieves 4.5% higher mean weighted utility of timely correct answers than the best-performing baseline, with 24.7% less image payload, averaged over four loads and two memory budgets. Larger gains are reported in particular settings. Simulations cover twelve sources sharing the uplink.

## Summary (ZH)
Zongxi Liu、Hongyang Du、Kaibin Huang 与 Dong In Kim（香港大学与成均馆大学，arXiv 2026 年 12 月 24 日）研究这样的场景：边缘服务器利用多台移动设备经共享无线上行上传的摄像头视角回答关于场景的问题。视觉语言模型可以在每个视角到达时就开始处理，也可以只用部分视角作答。

WiFetch 借鉴远程直接内存访问（RDMA）的写操作，让服务器选择并授权每一次传输。它把新增视角对“按时给出正确答案”的预期提升，与其占用的空口时间、内存代价以及截止时间前剩余的计算量进行权衡，也可以停止获取、用已有数据作答。作者在现有网络协议栈上把它实现为接收端授权协议。

在由三台 Jetson 设备共享一个接入点（接入点以有线连接 GPU 主机）的 Wi-Fi 测试床上，WiFetch 的按时正确答案平均加权效用比表现最好的基线高 4.5%，图像载荷少 24.7%（四种负载、两种内存预算的平均）。在特定配置下报告的增益更大。仿真部分覆盖十二个数据源共享上行链路的情形。

## Key technical points (EN)
- Testbed: Realtek RTL8822CE radios on 20 MHz; each device's PHY setting is redrawn every one to three seconds from 6, 9 or 12 Mbit/s OFDM and single-stream VHT MCS 0 or 1, while the radios contend over the air; five paired 150-second runs per configuration.
- Mean distinct image payload per run falls from 63.34 to 47.67 MB against value-aware SEDF-SAF scheduling.
- With 256 MB of task memory at load 1.2, the gain over progressive bundle-SRPT is 72.9%; value-aware SEDF-SAF reaches comparable utility under that budget.
- With 8 GB at load 2.0, weighted utility is 0.137 against 0.106 for value-aware SEDF-SAF.
- In simulation at load 2.5 with 256 MB, WiFetch delivers 0.472 weighted utility, against 0.437 for value-aware SEDF-SAF and 0.399 for progressive bundle-SRPT.
- The deployed version uses a cheaper index-only admission rule; at 80 active tasks it cuts median scheduling time from 1.36 s to 221 ms.

## Key technical points (ZH)
- 测试床：Realtek RTL8822CE 网卡，20 MHz；每台设备的物理层设置每 1 至 3 秒从 6、9、12 Mbit/s OFDM 与单流 VHT MCS 0 或 1 中重新抽取，同时各无线设备在空口竞争；每种配置做五次配对的 150 秒实验。
- 相对价值感知 SEDF-SAF 调度，每次实验的平均去重图像载荷从 63.34 MB 降至 47.67 MB。
- 任务内存 256 MB、负载 1.2 时，相对渐进式 bundle-SRPT 的增益为 72.9%；在该预算下价值感知 SEDF-SAF 的效用与之相当。
- 8 GB、负载 2.0 时，加权效用为 0.137，价值感知 SEDF-SAF 为 0.106。
- 仿真中 256 MB、负载 2.5 时，WiFetch 的加权效用为 0.472，价值感知 SEDF-SAF 为 0.437，渐进式 bundle-SRPT 为 0.399。
- 部署版本采用开销更低的 index-only 准入规则；80 个活跃任务时，调度时间中位数从 1.36 s 降至 221 ms。

## Why it matters / what's new (EN)
The order and even the need for each upload are decided from what the model at the receiver has already processed, not only from data size and link rate. The Wi-Fi measurements use three devices whose PHY settings (6-12 Mbit/s OFDM or single-stream VHT MCS 0-1) were varied on purpose to impose repeatable channel variation, and the authors list source mobility, information freshness and data reuse across tasks as future work.

## Why it matters / what's new (ZH)
每次上传的顺序乃至是否需要上传，由接收端模型已处理的内容决定，而不只看数据大小和链路速率。Wi-Fi 实测使用三台设备，其物理层设置（6-12 Mbit/s OFDM 或单流 VHT MCS 0-1）被有意不断变换，以施加可重复的信道变化；作者把数据源移动性、信息新鲜度和跨任务数据复用列为后续工作。

## Images
![WiFetch scheduler, wireless uplink and edge GPU | WiFetch 调度器、无线上行与边缘 GPU](https://arxiv.org/html/2612.40395v1/fig_method.png)
![Three-device Wi-Fi testbed and floor plan | 三设备 Wi-Fi 测试床与平面布局](https://arxiv.org/html/2612.40395v1/fig_testbed.png)
