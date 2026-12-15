---
id: 2026-12-15_arxiv-rivetar-client-edge-dynamic-anchoring-mobile-ar-offload
date_published: 2026-12-11
date_found: 2026-12-15
type: academic-paper
technology: edge-ai
title_en: "RivetAR: Continuous Dynamic Anchoring for Mobile Augmented Reality"
title_zh: "RivetAR：面向移动增强现实的连续动态锚定"
url: "https://arxiv.org/abs/2612.17794"
source_quality: full
topics: [mobile AR, client-edge offloading, object pose tracking, uplink payload]
topic_primary: compute-offloading
topics_secondary: [on-device-inference]
novelty_score: 3
---

## Summary (EN)
Link: simulated (ns-3 TCP) generic point-to-point link, not a wireless radio. The paper's simulation uses a full-duplex link with 100 Mbps in each direction, 8 ms one-way propagation delay and a 100-packet drop-tail queue per sender, with no random packet loss; the authors state this fixed link "does not model cellular or Wi-Fi radio access". Read the results as client-edge offloading over a fixed-rate link.

RivetAR is a client-edge system for continuous dynamic anchoring in mobile augmented reality, keeping virtual content attached to moving objects through prior-free object tracking. The authors' stated problem is that generating depth for every frame can exceed mobile compute budgets, while waiting for offloaded inferences delays pose updates. The client reuses 3D points reconstructed from earlier depth to estimate current poses, while the edge renews reference geometry and corrects pose estimates. Tracking-guided cropping and task coordination reduce the cost and delay of reference updates.

Evaluation combines two recorded real-world sequences (qualitative, captured with an XREAL Beam Pro, showing virtual content staying aligned with a LEGO vehicle) and controlled simulations of 30 synthetic sequences with depth generation included. Against FoundationPose, which uses a CAD model as a prior, the paper reports an 85.4% reduction in mean pose latency and 61.0% lower query-time translation RMSE. It also reports that region-of-interest processing reduces the total uplink payload by 57.7% relative to full images.

## Summary (ZH)
链路：仿真的通用点对点链路，并非无线电。论文仿真使用全双工链路，每个方向 100 Mbps，单向传播时延 8 ms，每个发送端 100 包的尾部丢弃队列，且不注入随机丢包；作者明确说明该固定链路"不对蜂窝或 Wi-Fi 无线接入建模"。结果应理解为在固定速率链路上的端-边卸载。

RivetAR 是面向移动增强现实连续动态锚定的端-边系统，通过无先验的目标跟踪使虚拟内容保持附着在运动物体上。作者给出的问题是：为每一帧生成深度可能超出移动端算力预算，而等待卸载推理的结果又会延迟位姿更新。客户端复用此前深度重建出的 3D 点来估计当前位姿，边缘端则更新参考几何并校正位姿估计；跟踪引导的裁剪与任务协调降低了参考更新的开销和延迟。

评测包括两段真实录制序列（定性，使用 XREAL Beam Pro 采集，展示虚拟内容与乐高车辆保持对齐）以及含深度生成的 30 条合成序列的受控仿真。与以 CAD 模型为先验的 FoundationPose 相比，论文报告平均位姿时延降低 85.4%，查询时刻平移 RMSE 降低 61.0%；并报告感兴趣区域（ROI）处理使总上行负载相比完整图像降低 57.7%。

## Key technical points (EN)
- Link: simulated (ns-3) fixed 100 Mbps per direction, 8 ms one-way delay, 100-packet drop-tail queue, no random loss; not a Wi-Fi or cellular model.
- Split: client estimates poses from reused 3D points; edge renews reference geometry and corrects poses.
- Tracking-guided cropping and task coordination cut reference-update cost and delay.
- Reported vs FoundationPose (30 synthetic sequences, simulation): mean pose latency -85.4%, query-time translation RMSE -61.0%.
- ROI processing lowers total uplink payload by 57.7% relative to full images.

## Key technical points (ZH)
- 链路：仿真的固定链路，每方向 100 Mbps，单向时延 8 ms，100 包尾部丢弃队列，无随机丢包；并非 Wi-Fi 或蜂窝模型。
- 划分：客户端用复用的 3D 点估计位姿；边缘端更新参考几何并校正位姿。
- 跟踪引导的裁剪与任务协调降低参考更新的开销与延迟。
- 相对 FoundationPose 的报告结果（30 条合成序列，仿真）：平均位姿时延 -85.4%，查询时刻平移 RMSE -61.0%。
- ROI 处理使总上行负载相比完整图像降低 57.7%。

## Why it matters / what's new (EN)
The entry is a client-edge AI offloading design where uplink payload and round-trip delay are measured in the evaluation. The link is deliberately generic, so it says little about behaviour over real Wi-Fi or cellular access, and the quantitative results are from simulation of synthetic sequences.

## Why it matters / what's new (ZH)
这是一个端-边 AI 卸载设计，评测中度量了上行负载与往返时延。链路刻意采用通用设定，因此对真实 Wi-Fi 或蜂窝接入下的表现说明有限，且定量结果来自合成序列的仿真。

## Images
![RivetAR fast/slow system overview | RivetAR 快慢系统概览](https://arxiv.org/html/2612.17794v1/fast_slow_system_overview.png)
