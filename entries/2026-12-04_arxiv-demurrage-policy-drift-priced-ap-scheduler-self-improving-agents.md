---
id: 2026-12-04_arxiv-demurrage-policy-drift-priced-ap-scheduler-self-improving-agents
date_published: 2026-11-30
date_found: 2026-12-04
technology: wifi
type: academic-paper
title_en: "Policy-Drift-Aware Cognitive Scheduling of Self-Improving Agents for Shared Wi-Fi Networks"
title_zh: "面向共享 Wi-Fi 网络自我改进智能体的策略漂移感知认知调度"
url: "https://arxiv.org/abs/2612.00500"
source_quality: full
topics: [Wi-Fi scheduling, self-improving agents, edge learning, policy drift, 802.11ac, EDCA, VLA, GUI agent]
topic_primary: wifi-for-ai
topics_secondary: [agentic-wifi, ai-for-wifi]
novelty_score: 4
---

## Summary (EN)
The paper (Beining Wu, Zihao Ding, Jun Huang; arXiv 2612.00500, submitted 30 November 2026, 15 pages, cs.NI) looks at self-improving agents that act at the edge and learn in the cloud, so that their interaction, experience and policy traffic share one wireless link. On one 802.11ac access point it measures what that sharing costs learning: in a mixed group of up to ten terminals the "learning knee", the group size past which each added agent adds less than half an agent of learning, is 6 agents, while 99% of interaction items still meet their deadlines at ten agents (the quality-of-service knee in the busier channel is at 8). Ten agents learn only as fast as 6.9 would alone. Latency and learning disagree: a remote vision-language-action (VLA) policy's interaction latency grows 3.2x yet it learns only 13% slower because it acts from buffered action chunks, whereas GUI agents' latency grows 1.8x and they learn 48% slower; an on-board VLA policy sends no interaction over the link and still learns 24% slower because its policy and experience blocks arrive late. At the knee, 15% of policy blocks and 12% of experience blocks miss the loop event that consumes them, against 0.5% of interaction items missing their deadline.

The paper explains the knee by pricing delay by policy drift. A queued item's cost of waiting is the usable samples the learner loses: a sample is less usable the more the policy has moved since the sample was generated, usability is measured from the learner's clipped policy-gradient importance ratios, and the charge is settled at the "loop event" the item must meet (the end of an action buffer for an interaction item, the learner's next batch for an experience block, the next episode boundary for a policy block). The paper reports that the price of one second of delay differs by up to 5.8x across flows and agent types and changes order over training. Fed with prices measured on solo and delay-injection runs only, the model predicts the learning speed lost per unit of injected delay with rank correlation 0.998 and 8.0% mean error over 25 configurations, and predicts group speedup within 2.7% on average (5.6% at most) over 22 configurations, placing the knee at 6 agents where it is measured. Proposition 5 gives the condition under which adding a terminal raises the weighted rate of usable samples.

Demurrage is the AP-side scheduler built on this price. Each scheduling slot has three steps: Perceive (slack of each queued item and the loop event ahead of it, from hints sent over a light control channel or inferred from traffic, plus decoder backlog and GPU-memory pressure signals from the learner), Learn (the usability curves updated online from learner reports with a forgetting factor and a monotone projection, event-time distributions, and an airtime price updated by a dual subgradient step) and Decide (a service index of price divided by the airtime an item needs, in the style of weighted shortest-processing-time scheduling, with strict priority kept only as a guard for interaction items whose slack falls below a threshold, chunking of large blocks, and policy pushes held until the usable samples recovered exceed the airtime price). The paper states two guarantees: the guard meets an interaction item's deadline under stated airtime conditions, and, when prices are constant over a window, serving in decreasing price-per-airtime order minimises the total price paid.

The testbed has ten terminals on one 802.11ac AP (five Android emulators running GUI agents, two Jetson AGX Orin boards with arms and one Jetson AGX Thor running VLA policies, a Raspberry Pi 5 and a MacBook running voice agents), with a cloud learner and policy server on AMD Instinct MI300X GPUs. Against 12 baselines, Demurrage recovers 80% of the learning the link costs ten agents, against 62% for the strongest baseline and 64% for Demurrage with its price frozen offline; it reaches 98% of an offline optimum, no learning knee remains within the testbed, and the 95th-percentile interaction latency is 32 ms. The authors build on 802.11ac, which cannot schedule the uplink at the MAC, so a light agent on each terminal mirrors its queue to the AP and uploads only the bytes the AP grants; they note that trigger-based uplink in 802.11ax and restricted target wake time in 802.11be schedule the uplink at the MAC and that the same index could then select which stations to trigger.

## Summary (ZH)
本文（Beining Wu、Zihao Ding、Jun Huang；arXiv 2612.00500，2026 年 11 月 30 日提交，共 15 页，cs.NI）关注在边缘行动、在云端学习的自我改进智能体，其交互、经验和策略三类流量共享同一条无线链路。论文在一个 802.11ac 接入点上测量这种共享对学习的代价：在最多十个终端的混合组中，“学习拐点”（超过该组规模后，每增加一个智能体带来的学习不足半个智能体）为 6 个智能体，而十个智能体时仍有 99% 的交互项满足截止时间（较繁忙信道中的服务质量拐点为 8）。十个智能体的学习速度仅相当于单独运行时的 6.9 个。时延与学习并不一致：远程视觉-语言-动作（VLA）策略的交互时延增长 3.2 倍，学习却只慢 13%，因为它依靠缓冲的动作块行动；GUI 智能体的时延增长 1.8 倍，学习慢 48%；板载 VLA 策略不经链路发送交互，却仍慢 24%，因为其策略块和经验块到达较晚。在拐点处，15% 的策略块和 12% 的经验块错过了消耗它们的循环事件，而错过截止时间的交互项仅占 0.5%。

论文用“按策略漂移定价”来解释这一拐点。排队项的等待代价是学习器损失的可用样本：策略自样本生成以来漂移得越远，样本越不可用；可用度取自学习器的裁剪策略梯度重要性比，费用在该项必须赶上的“循环事件”处结算（交互项为动作缓冲耗尽之时，经验块为学习器下一批次，策略块为下一个回合边界）。论文报告，延迟一秒的价格在不同流和智能体类型之间相差最高 5.8 倍，且在训练过程中顺序会变化。仅用单独运行和注入延迟实验中测得的价格，模型对每单位注入延迟造成的学习速度损失的预测，秩相关为 0.998，在 25 种配置上平均误差 8.0%；对组加速比的预测在 22 种配置上平均误差 2.7%（最大 5.6%），并把拐点定在实测的 6 个智能体处。命题 5 给出了增加一个终端会提高加权可用样本速率的条件。

Demurrage 是基于该价格的 AP 侧调度器。每个调度时隙分三步：感知（每个排队项的余量及其前方的循环事件，来自经轻量控制信道发送的提示或由流量推断，再加上学习器给出的解码积压和 GPU 显存压力信号）；学习（用学习器报告带遗忘因子和单调投影在线更新可用度曲线，更新事件时间分布，并以对偶次梯度步更新空口时间价格）；决策（服务指数为价格除以该项所需空口时间，类似加权最短处理时间调度，严格优先级仅作为余量低于阈值的交互项的保护，大块被切分，且仅当可恢复的可用样本超过空口时间价格时才推送策略）。论文给出两项保证：在所述空口条件下保护机制能满足交互项的截止时间；当价格在窗口内不变时，按价格/空口时间递减顺序服务可使总付出价格最小。

测试床为一个 802.11ac AP 下的十个终端（五个运行 GUI 智能体的 Android 模拟器，两块带机械臂的 Jetson AGX Orin 和一块 Jetson AGX Thor 运行 VLA 策略，一块 Raspberry Pi 5 与一台 MacBook 运行语音智能体），云端学习器和策略服务器运行在 AMD Instinct MI300X GPU 上。与 12 种基线相比，Demurrage 恢复了链路对十个智能体学习造成损失的 80%，最强基线为 62%，价格离线冻结的 Demurrage 为 64%；它达到离线最优的 98%，测试床内不再出现学习拐点，交互时延第 95 百分位为 32 ms。作者基于无法在 MAC 层调度上行的 802.11ac 实现，因此每个终端上有一个轻量代理把其队列镜像到 AP，并仅上传 AP 授权的字节；他们指出 802.11ax 的触发式上行和 802.11be 的受限目标唤醒时间可在 MAC 层调度上行，届时同一指数可用于选择触发哪些站点。

## Key technical points (EN)
- Measured on one 802.11ac AP with 10 mixed terminals (GUI, on-board and remote VLA, voice agents): learning knee at 6 agents versus interaction deadlines met up to 10; ten agents learn like 6.9 alone; 15% of policy blocks and 12% of experience blocks miss their loop events at the knee, 0.5% of interaction items miss deadlines.
- Delay is priced by policy drift: usability of a sample falls with the age of the policy that generated it, measured from clipped policy-gradient importance ratios; the cost is settled at the loop event the item must meet; prices differ by up to 5.8x across flows and agent types and change over training.
- Price model validation: rank correlation 0.998 and 8.0% mean error on injected-delay learning loss (25 configurations); group speedup within 2.7% mean (5.6% max) over 22 configurations, knee at 6 agents in both channels.
- Scheduler: Perceive / Learn / Decide per slot, one queue sort per slot, price-per-airtime service index, interaction guard by slack threshold, chunked blocks, policy pushes held until worth their airtime; usability curves, event times and airtime price learned online.
- Results against 12 baselines: 80% of the link-induced learning loss recovered (strongest baseline 62%, offline-frozen price 64%), 98% of an offline optimum, 95th-percentile interaction latency 32 ms; implemented at the AP with a light per-terminal agent mirroring the uplink queue, on 802.11ac.

## Key technical points (ZH)
- 在一个 802.11ac AP、10 个混合终端（GUI、板载与远程 VLA、语音智能体）上测量：学习拐点在 6 个智能体，而交互截止时间在 10 个以内都能满足；十个智能体的学习相当于单独运行的 6.9 个；拐点处 15% 的策略块和 12% 的经验块错过循环事件，0.5% 的交互项错过截止时间。
- 按策略漂移给延迟定价：样本可用度随生成它的策略的年龄下降，取自裁剪策略梯度重要性比；代价在该项必须赶上的循环事件处结算；价格在不同流和智能体类型之间相差最高 5.8 倍，并随训练变化。
- 价格模型验证：注入延迟下学习损失的秩相关 0.998、平均误差 8.0%（25 种配置）；组加速比在 22 种配置上平均误差 2.7%（最大 5.6%），两种信道下拐点均在 6 个智能体。
- 调度器：每个时隙执行感知/学习/决策，每时隙一次队列排序，按价格/空口时间的服务指数，以余量阈值作交互保护，大块切分，策略推送在值得其空口时间时才发出；可用度曲线、事件时间和空口价格在线学习。
- 对比 12 种基线的结果：恢复链路造成学习损失的 80%（最强基线 62%，价格离线冻结 64%），达到离线最优的 98%，交互时延第 95 百分位 32 ms；在 802.11ac 上于 AP 实现，每个终端有轻量代理镜像上行队列。

## Why it matters / what's new (EN)
Within the KB's `wifi-for-ai` bin this is a Wi-Fi link-layer scheduling result for AI traffic whose objective is the learner's progress, not latency or throughput, and the main empirical finding (learning saturating at 6 agents while interaction deadlines are still met) is a measurement on a single AP and one device mix. The paper states that none of the compared schedulers prices delay at the learner's loop events, and that its own implementation is at the application layer on 802.11ac; moving the same index into MAC-level scheduling (trigger-based uplink, restricted target wake time) is described as possible but not evaluated. Related KB entries concern AI-service traffic states and AP-hosted agent compute (2026-11-10_ieee-mentor-win-sg-ai-services-traffic-states-multi-flow-dcn-2054, 2026-11-18_extreme-networks-agent-one-coworker-exchange-zones-ap-compute-pooling) rather than a learner-aware scheduler.

## Why it matters / what's new (ZH)
在本知识库的 `wifi-for-ai` 分类中，这是一项面向 AI 流量的 Wi-Fi 链路层调度结果，其目标是学习器的进展，而非时延或吞吐；其主要实测发现（学习在 6 个智能体处饱和而交互截止时间仍可满足）来自单个 AP 和一种设备组合。论文称所比较的调度器都没有按学习器的循环事件给延迟定价，且其自身实现位于 802.11ac 上的应用层；把同一指数放入 MAC 层调度（触发式上行、受限目标唤醒时间）被描述为可行但未评估。知识库中的相关条目涉及 AI 业务流量状态和 AP 承载的智能体算力（2026-11-10_ieee-mentor-win-sg-ai-services-traffic-states-multi-flow-dcn-2054、2026-11-18_extreme-networks-agent-one-coworker-exchange-zones-ap-compute-pooling），而不是感知学习器的调度器。

## Images
![Paper Fig. 3: the learning knee comes before the QoS knee | 论文图 3：学习拐点先于服务质量拐点出现](https://arxiv.org/html/2612.00500v1/fig02.png)
![Paper Fig. 4(a): learning alone versus mixed group under FIFO queuing | 论文图 4(a)：FIFO 排队下单独学习与混合组学习](https://arxiv.org/html/2612.00500v1/fig04a_traj.png)
