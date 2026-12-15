---
id: 2026-12-15_arxiv-splitft-split-federated-llm-fine-tuning-80-jetson-wifi
date_published: 2026-12-11
date_found: 2026-12-15
type: academic-paper
technology: edge-ai
title_en: "SplitFT: Device-Server Pipeline Parallelism for Heterogeneity-Aware Split Federated Fine-Tuning"
title_zh: "SplitFT：面向异构场景的设备-服务器流水线并行拆分联邦微调"
url: "https://arxiv.org/abs/2612.17989"
source_quality: full
topics: [split federated learning, LLM fine-tuning, LoRA, Wi-Fi testbed, Jetson]
topic_primary: edge-federated-learning
topics_secondary: [compute-offloading]
novelty_score: 4
---

## Summary (EN)
Link: Wi-Fi, measured. In the paper's testbed all devices connect to the parameter server (PS) over Wi-Fi, and the authors report iperf3 throughput fluctuating between 1 Mb/s and 30 Mb/s during fine-tuning.

SplitFT targets split federated fine-tuning of large language models (LLMs) on edge devices. In earlier split schemes, a device runs the forward pass of the bottom part of the model and uploads the intermediate features to the server, which finishes the forward and backward pass and returns gradients for the device's next backward pass. The authors say this forward-backward dependency serialises device and server execution and increases fine-tuning time. SplitFT removes on-device backward propagation during fine-tuning so that devices can keep running forward passes and upload features to a feature pool on the PS without waiting, which allows device-server pipeline parallelism.

Because device compute rates and data distributions differ, the paper adds an adaptive splitting module that chooses each device's split layer, with a constraint that the device's per-iteration computing time must be no less than the corresponding feature transmission time, and a feature-patching mechanism that organises layer-specific features on the PS. The PS also configures LoRA ranks. The status monitor collects device state including battery, free memory, and computing and communication capabilities.

The evaluation uses a physical testbed of 80 NVIDIA Jetson devices (TX2, Xavier NX and AGX, with performance modes resampled every five rounds), divided into four groups placed 2 m, 8 m, 14 m and 20 m from the routers. RoBERTa and DeBERTaV3-large are fine-tuned on four tasks (SST-2, QNLI, QQP, MNLI) against FedLoRA, FeDeRA, HetLoRA and SplitLoRA. The abstract reports 1.65x-2.98x faster fine-tuning and 1.9%-3.7% higher accuracy than the baselines under heterogeneous scenarios; on QNLI the paper reports 10,457 s to reach 91% accuracy versus 19,428 s for SplitLoRA.

## Summary (ZH)
链路：Wi-Fi（实测）。论文测试床中所有设备通过 Wi-Fi 连接参数服务器（PS），作者报告微调期间用 iperf3 测得的吞吐在 1 Mb/s 至 30 Mb/s 之间波动。

SplitFT 面向边缘设备上的大语言模型（LLM）拆分联邦微调。在已有拆分方案中，设备运行模型下半部分的前向传播并把中间特征上传到服务器，由服务器完成剩余的前向与反向传播，并把梯度返回给设备用于下一次反向传播。作者指出，这种前向-反向依赖使设备与服务器的执行串行化，增加了微调时间。SplitFT 在微调中取消设备端反向传播，设备可以持续做前向传播并不间断地把特征上传到 PS 上的特征池，从而实现设备-服务器流水线并行。

由于设备算力和数据分布各不相同，论文加入了自适应拆分模块来为每个设备选择拆分层（约束条件为设备每次迭代的计算时间不得小于相应的特征传输时间），以及在 PS 上组织各层特征的特征拼接机制；PS 同时配置 LoRA 秩。状态监测模块收集设备的电量、空闲内存、计算与通信能力等状态。

评测使用由 80 台 NVIDIA Jetson 设备（TX2、Xavier NX、AGX，性能模式每五轮重新采样）组成的实物测试床，分为四组，分别距路由器 2 m、8 m、14 m、20 m。在 SST-2、QNLI、QQP、MNLI 四个任务上微调 RoBERTa 与 DeBERTaV3-large，对比 FedLoRA、FeDeRA、HetLoRA 和 SplitLoRA。摘要报告在异构场景下微调加速 1.65x-2.98x、精度提高 1.9%-3.7%；在 QNLI 上，论文报告达到 91% 精度需 10,457 s，而 SplitLoRA 需 19,428 s。

## Key technical points (EN)
- Link: Wi-Fi to the PS, with iperf3-measured throughput of 1 Mb/s to 30 Mb/s during fine-tuning; devices at 2 m, 8 m, 14 m and 20 m from the routers.
- Removes on-device backward propagation so devices upload features continuously, giving device-server pipeline parallelism.
- Adaptive split-layer choice constrained by per-iteration computing time being no less than feature transmission time; feature patching on the PS balances features from different split layers.
- Testbed: 80 NVIDIA Jetson devices (TX2, Xavier NX, AGX); RoBERTa and DeBERTaV3-large on SST-2, QNLI, QQP and MNLI.
- Reported: 1.65x-2.98x faster fine-tuning and 1.9%-3.7% higher accuracy than the baselines under heterogeneous scenarios (abstract).

## Key technical points (ZH)
- 链路：设备经 Wi-Fi 连接 PS，微调期间 iperf3 实测吞吐为 1 Mb/s 至 30 Mb/s；设备距路由器 2 m、8 m、14 m、20 m。
- 取消设备端反向传播，设备持续上传特征，实现设备-服务器流水线并行。
- 自适应拆分层选择受"每次迭代计算时间不小于特征传输时间"约束；PS 上的特征拼接用于平衡来自不同拆分层的特征。
- 测试床：80 台 NVIDIA Jetson 设备（TX2、Xavier NX、AGX）；在 SST-2、QNLI、QQP、MNLI 上微调 RoBERTa 与 DeBERTaV3-large。
- 报告结果：在异构场景下较基线微调加速 1.65x-2.98x，精度提高 1.9%-3.7%（摘要）。

## Why it matters / what's new (EN)
The compute here is LLM fine-tuning split between devices and a server, and the link is a real Wi-Fi network whose throughput the authors measured and treat as a variable in the split decision. The setup is a measured testbed rather than a simulated channel. The paper does not describe any change to Wi-Fi itself.

## Why it matters / what's new (ZH)
这里的计算是设备与服务器之间拆分的 LLM 微调，链路是作者实测吞吐、并在拆分决策中作为变量考虑的真实 Wi-Fi 网络。该工作使用实测测试床而非仿真信道。论文没有涉及对 Wi-Fi 本身的任何改动。

## Images
![SplitFT overview | SplitFT 总体框架](https://arxiv.org/html/2612.17989v1/SplitFT_overview.png)
