---
id: 2026-12-18_arxiv-edge-ai-task-oriented-semantic-communication-adaptive-knowledge-base-model-updating
date_published: 2026-12-16
date_found: 2026-12-18
type: academic-paper
technology: edge-ai
title_en: "Edge AI-Enabled Task-Oriented Semantic Communications for Next-Generation Wireless Mobile Networks: Adaptive Knowledge Base and Model Updating"
title_zh: "面向下一代无线移动网络的边缘 AI 使能任务导向语义通信：自适应知识库与模型更新"
url: "https://arxiv.org/abs/2612.25655"
source_quality: full
topics: [task-oriented-semantic-communication, knowledge-base-mismatch, edge-intelligence, generative-AI, distributed-learning]
topic_primary: task-oriented-communication
topics_secondary: [edge-orchestration, edge-federated-learning]
novelty_score: 2
---

## Summary (EN)
Hong Chen, Iqra Batool, Fang Fang and Xianbin Wang present an article-length framework for keeping the knowledge bases (KBs) and semantic models of a task-oriented semantic communication system aligned in a mobile network. The authors argue that effectiveness depends on matched KBs at transmitter and receiver, that mobility, changing demands and evolving environments break that match, and that KB and model updates compete with task traffic for radio, computing and energy resources while cloud-only updates add backhaul latency.

The proposed three-layer framework spans mobile devices, edge servers (ESs) and a central cloud, and combines three designs: cooperative knowledge sharing to resolve KB mismatch, generative AI at the edge to generate mismatched KB content instead of transferring it, and distributed learning to spread the computational load of semantic-model updating. A six-stage control loop ties them into a continuously self-correcting lifecycle; a trust gate is described so that generation is used only after retrieval fails and every candidate is verified before synchronisation.

The only quantitative evidence is a simulated case study of the knowledge-sharing design in a vehicular network: one cloud, three roadside ESs with 200 m overlapping coverage, 15 vehicles, and 10 knowledge classes (each vehicle needs 5-7, each ES stores 6). Device-ES association is solved with Kuhn-Munkres matching. Three collaboration depths are compared (1-layer: no sharing, mismatches fall back to bit transmission; 2-layer: a vehicle may upload a mismatched class to its ES; 3-layer: the ES may instead fetch it from the cloud). The effective semantic rate rises with delay tolerance and with transmit power; the ordering 3-layer >= 2-layer >= 1-layer held over 100 trials, and the 3-layer scheme is highest particularly at low power. The authors say the parameters are illustrative and that validation on measured traces is future work.

## Summary (ZH)
Hong Chen、Iqra Batool、Fang Fang 和 Xianbin Wang 提出一个文章篇幅的框架，用于在移动网络中保持任务导向语义通信系统的知识库（KB）与语义模型对齐。作者认为，系统效果取决于收发两端 KB 的匹配，而移动性、需求变化和环境演进会破坏这种匹配；KB 与模型更新会与任务流量争夺无线、计算和能量资源，而仅依赖云端更新又会增加回传时延。

所提三层框架覆盖移动设备、边缘服务器（ES）和中心云，结合三项设计：协同知识共享以解决 KB 失配，在边缘用生成式 AI 生成失配的 KB 内容而不是传输它，以及用分布式学习分担语义模型更新的计算负担。一个六阶段控制回路将它们整合为持续自校正的生命周期；文中还描述了信任门控，即仅在检索失败后才使用生成，且每个候选在同步前都需验证。

唯一的定量证据是对知识共享设计的车联网仿真案例：1 个云、3 个覆盖重叠 200 m 的路侧 ES、15 辆车、10 个知识类别（每辆车需要 5-7 个，每个 ES 存储 6 个），设备与 ES 的关联用 Kuhn-Munkres 匹配求解。比较三种协作深度（1 层：不共享，失配回退到比特传输；2 层：车辆可向其 ES 上传失配类别；3 层：ES 也可改从云获取）。有效语义速率随时延容忍度和发射功率上升；3 层 >= 2 层 >= 1 层的顺序在 100 次试验中均成立，3 层方案尤其在低功率时最高。作者表示参数仅为示例，基于实测轨迹的验证留待未来工作。

## Key technical points (EN)
- Link: vehicle-to-roadside-ES wireless links with a cloud behind the ESs; simulated, illustrative parameters, no measured trace.
- Three layers (device, ES, cloud); three designs (collaborative knowledge sharing, GAI-assisted KB updating, distributed-learning model updating).
- Six-stage control loop for KB drift detection, acquisition, verification and synchronisation, with a trust gate on generated knowledge.
- Case study: 3 RSU-mounted ESs, 15 vehicles, 10 knowledge classes, Kuhn-Munkres association; effective semantic rate vs delay tolerance and transmit power (100 trials).
- Open directions named by the authors: calibration against real vehicular traces, joint device-ES-ES orchestration, standardisation and trust.

## Key technical points (ZH)
- 链路：车辆到路侧 ES 的无线链路，ES 之后连接云；仿真，参数为示例，无实测轨迹。
- 三层（设备、ES、云）；三项设计（协同知识共享、GAI 辅助 KB 更新、分布式学习模型更新）。
- 六阶段控制回路，涵盖 KB 漂移检测、获取、验证与同步，并对生成的知识设置信任门控。
- 案例：3 个路侧 ES、15 辆车、10 个知识类别，Kuhn-Munkres 关联；有效语义速率随时延容忍度与发射功率变化（100 次试验）。
- 作者提出的开放方向：基于真实车辆轨迹校准、设备-ES-ES 联合编排、标准化与信任。

## Why it matters / what's new (EN)
The contribution is a framework and a small case study rather than a measured system. It places KB and semantic-model maintenance (a computation task) at the edge tier and shows, in simulation, that letting edge servers fetch knowledge from the cloud keeps the highest effective semantic rate, particularly at low device transmit power, which the authors attribute to reduced dependence on the device-ES channel. Because the numbers come from illustrative parameters, treat the result as qualitative.

## Why it matters / what's new (ZH)
该工作贡献的是一个框架和一个小型案例，而非实测系统。它把 KB 与语义模型的维护（一类计算任务）放在边缘层，并在仿真中显示：让边缘服务器从云获取知识可保持最高的有效语义速率，在设备发射功率较低时尤为明显，作者将其归因于降低了对设备-ES 信道的依赖。由于数字来自示例参数，应视为定性结果。

## Images
None.
