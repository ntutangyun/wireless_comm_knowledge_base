---
id: 2026-12-07_arxiv-queuespec-speculative-action-execution-edge-cloud-ai-glasses-wifi
date_published: 2026-12-01
date_found: 2026-12-07
technology: edge-ai
type: academic-paper
title_en: "Seeing Sooner: Speculative Action Execution in Edge-Cloud Collaboration for AI Glasses"
title_zh: "更早看到答案：面向 AI 眼镜边云协同的推测式动作执行"
url: "https://arxiv.org/abs/2612.01152"
source_quality: full
topics: [AI-glasses, speculative-execution, edge-cloud-collaboration, vision-language-model, Wi-Fi, Jetson, queueing, wearable-AI]
topic_primary: on-device-inference
topics_secondary: [compute-offloading, edge-orchestration]
novelty_score: 3
---

## Summary (EN)

The paper (Zhengru Fang, Xuanrui Zhu, Yanan Ma, Enqi Zhao, Chenghong Bian, Yuanliang Sun, Yuguang Fang and Jun Zhang) targets AI glasses that answer questions about what the wearer sees. A query takes several turns between a cloud vision-language model and perception tools on a nearby edge node, and the authors report that waiting for cloud replies takes 73% to 99% of the latency. They propose QueueSpec, a queue-aware speculative execution framework: it runs likely tools on the edge while the cloud responds, pre-issues the next cloud request when a tool finishes early, and prices the extra waiting that wrong predictions impose on other wearers sharing the edge and cloud, to set a confidence threshold per decision. They also state conditions under which verification preserves the cloud-only answer distribution.

Links: Wi-Fi from glasses to edge (measured on a testbed, modelled in simulation) and a wide-area link from edge to cloud (recorded cloud API response times in the simulator, live cloud APIs over Ethernet on the testbed). In the three-tier deployment the glasses capture a frame and IMU readings and send them to a Jetson Orin edge over Wi-Fi; the glasses run no neural network beyond the trigger. The simulator gives the glasses a 50 Mb/s Wi-Fi link with a 5 ms round trip. The authors state that the glasses-to-edge Wi-Fi transfers are the same under every policy, so QueueSpec's decisions do not depend on them; the decisions are driven by edge queues and cloud turn latency.

Trace-driven experiments with eight wearers sharing a Jetson Orin NX report a 43.5% to 58.2% reduction in mean latency relative to execution without speculation. With 28 wearers and a 20% error injection probability, the reduction relative to the fastest baseline is 6.9% to 8.9% on the two models tested. On a RayNeo X3 Pro testbed the mean latency from frame receipt at the edge to the verified answer, which excludes the Wi-Fi upload, falls from 13.23 s to 7.38 s over 398 paired queries.

## Summary (ZH)

论文（Zhengru Fang、Xuanrui Zhu、Yanan Ma、Enqi Zhao、Chenghong Bian、Yuanliang Sun、Yuguang Fang、Jun Zhang）面向回答"佩戴者所见内容"问题的 AI 眼镜。一次查询需要云端视觉语言模型与附近边缘节点上的感知工具之间多轮交互，作者报告等待云端回复占延迟的 73% 至 99%。他们提出 QueueSpec，一个感知队列的推测式执行框架：在云端响应期间于边缘端运行可能用到的工具，工具提前完成时预先发出下一个云端请求，并对错误预测给共享边缘和云的其他佩戴者带来的额外等待定价，据此为每个决策设定置信度阈值。作者还给出了验证可保持与纯云端相同答案分布的条件。

所经链路：眼镜到边缘的 Wi-Fi（测试台实测，仿真中建模），以及边缘到云的广域链路（仿真使用记录的云 API 响应时间，测试台经以太网调用真实云 API）。在三层部署中，眼镜采集一帧图像和 IMU 读数，经 Wi-Fi 发送到 Jetson Orin 边缘节点；眼镜除触发器外不运行神经网络。仿真中眼镜与边缘之间为 50 Mb/s 的 Wi-Fi 链路，往返时延 5 ms。作者明确指出，眼镜到边缘的 Wi-Fi 传输在各种策略下相同，因此 QueueSpec 的决策不依赖它；决策由边缘队列和云端轮次延迟驱动。

在共享一块 Jetson Orin NX 的 8 名佩戴者的轨迹驱动实验中，平均延迟相对无推测执行降低 43.5% 至 58.2%。在 28 名佩戴者、20% 错误注入概率下，相对最快基线，两个被测模型的平均延迟降低 6.9% 至 8.9%。在 RayNeo X3 Pro 测试台上，从边缘收到图像帧到给出经验证答案的平均延迟（不含 Wi-Fi 上传）在 398 组配对查询中从 13.23 s 降至 7.38 s。

## Key technical points (EN)

- Workload: the profiled tools include YOLO11s detection, Depth-Anything-V2-Small depth estimation, a Gomoku engine, a KataGo Go engine and a walking planner; the evaluation covers Go and Gomoku board queries, object finding and walking navigation, and the authors report 3,697 recorded tool calls.
- Testbed link: the glasses send a 1920 by 1440 JPEG frame over a 2.4 GHz 802.11n hotspot hosted by the Jetson. The glasses' Wi-Fi power-save mode delayed packets from the Jetson; holding a low-latency Wi-Fi lock cut the mean Jetson-to-glasses round trip from 44 ms to 3.6 ms, and the 90th-percentile upload time for 0.56 MB from 0.91 s to 0.39 s over 30 uploads.
- Wearer-visible latency: adding about 0.85 s of device overhead (0.40 s capture, median 0.27 s Wi-Fi upload) gives estimated wearer-visible latencies of 14.1 s for cloud-only and 8.2 s for QueueSpec, about 42% lower.
- Edge load on the testbed: the edge GPU is 33% to 46% busy and the module draws 11.5 W to 12.8 W on average.
- Additional wearers on the testbed are emulated by replaying frames captured with the same glasses to the same Jetson; the cloud is reached over Ethernet from the Jetson.

## Key technical points (ZH)

- 工作负载：被剖析的工具包括 YOLO11s 检测、Depth-Anything-V2-Small 深度估计、五子棋引擎、KataGo 围棋引擎和步行规划器；评估涵盖围棋和五子棋棋盘查询、物体查找与步行导航，作者报告共记录 3,697 次工具调用。
- 测试台链路：眼镜通过 Jetson 搭建的 2.4 GHz 802.11n 热点发送 1920×1440 的 JPEG 帧。眼镜的 Wi-Fi 省电模式会延迟来自 Jetson 的数据包；持有低延迟 Wi-Fi 锁后，Jetson 到眼镜的平均往返时延从 44 ms 降至 3.6 ms，30 次 0.56 MB 上传的第 90 百分位上传时间从 0.91 s 降至 0.39 s。
- 佩戴者可见延迟：加上约 0.85 s 的设备开销（采集 0.40 s，Wi-Fi 上传中位数 0.27 s），估计纯云端的佩戴者可见延迟为 14.1 s，QueueSpec 为 8.2 s，约低 42%。
- 测试台上的边缘负载：边缘 GPU 利用率为 33% 至 46%，模组平均功耗 11.5 W 至 12.8 W。
- 测试台上其余佩戴者通过把同一副眼镜采集的帧回放到同一块 Jetson 来模拟；Jetson 经以太网访问云端。

## Why it matters / what's new (EN)

This is connected-wearable AI where the compute split spans a short-range hop and a wide-area hop. The Wi-Fi measurements are a useful data point for glasses-to-edge offload (power-save behaviour alone changed the round trip from 44 ms to 3.6 ms), but the authors themselves state that the Wi-Fi hop does not enter QueueSpec's decisions, so the link is part of the evaluation rather than of the mechanism. Latency gains come from a trace-driven simulator and a small testbed with emulated additional wearers.

## Why it matters / what's new (ZH)

这是联网可穿戴设备上的 AI，其计算划分跨越一段短距离链路和一段广域链路。Wi-Fi 的测量结果是眼镜到边缘卸载的有用数据点（仅省电模式就使往返时延在 44 ms 与 3.6 ms 之间变化），但作者自己指出 Wi-Fi 一跳并不进入 QueueSpec 的决策，因此链路属于评估的一部分，而不是机制的一部分。延迟收益来自轨迹驱动的仿真器和一个带有模拟额外佩戴者的小型测试台。
