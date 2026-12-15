---
id: 2026-12-15_arxiv-glsense-continual-wifi-sensing-activity-domain-changes
date_published: 2026-12-10
date_found: 2026-12-15
type: academic-paper
technology: wifi
title_en: "GLSense: Continual WiFi Sensing under Activity and Domain Changes"
title_zh: "GLSense：面向活动与域变化的持续 WiFi 感知"
url: "https://arxiv.org/abs/2612.17504"
source_quality: full
topics: [WiFi-sensing, CSI, continual-learning, human-activity-recognition, domain-adaptation, catastrophic-forgetting]
topic_primary: sensing-csi
topics_secondary: [ai-for-wifi]
novelty_score: 3
---

## Summary (EN)
GLSense addresses a deployment problem for CSI-based Wi-Fi human activity recognition: a model has to keep learning as new activities and new domains (users or sensing scenes) arrive, and both can change in the same learning stage. The authors (University of Science and Technology of China) say earlier continual-learning work for Wi-Fi sensing handles one dimension at a time, either class-incremental (new activities in a fixed domain) or domain-incremental (new domains with a fixed activity set).

The framework separates domain adaptation from activity expansion. Motivated by the observation that Wi-Fi sensing domains are naturally separable, it gives each domain its own analytic expert, consisting of a projection layer built with a module called Redundancy-Aware Task-Aligned Projection (RTAP) and a recursive-least-squares (RLS) classifier. The RLS classifier updates in closed form as new activities arrive and, according to the authors, gives a solution equivalent to joint training on all observed data. A domain-routing component picks the expert at inference. The paper also reports that on XRF55 the ratio of same-activity cross-domain displacement to inter-class separation is 1.10, versus 0.62 on DomainNet, which the authors take to mean that changing the user displaces the same activity more than changing the activity does.

Evaluation uses two public datasets: XRF55 (a cross-user setting with 30 users and 33,000 samples, and a cross-user-scene setting with 16 domains and 17,600 samples) and Wiar (16 activities, seven users, 3,360 samples), under two incremental settings and several levels of activity-domain pair coverage. The comparison covers eleven baselines (four replay-based: iCaRL, DER, CCS, CAREC; seven replay-free: Finetune, DSAL, KLDA, AnaCP, LoRanPAC, SCL-MGSM, ILSense). The paper reports the highest accuracy in all six XRF55 cross-user configurations. In one example, XRF55 cross-user-scene Setting II with 100 % pair coverage, average incremental accuracy is 84.79 % for GLSense, 84.48 % for ILSense and 81.87 % for LoRanPAC; the corresponding average forgetting is 2.32, 2.67 and 4.93 percentage points. The authors list three limitations: storage and training cost grow with the number of domain experts, domain labels are needed in training, and new activity classes must be specified through supervision.

## Summary (ZH)
GLSense 针对基于 CSI 的 Wi-Fi 人体活动识别在部署中的一个问题：模型需要随新活动和新域（用户或感知场景）的到来持续学习，而两者可能在同一学习阶段同时变化。作者（中国科学技术大学）指出，此前面向 Wi-Fi 感知的持续学习工作一次只处理一个维度，要么是类增量（固定域中出现新活动），要么是域增量（活动集合固定而出现新域）。

该框架将域适应与活动扩展分开处理。其出发点是 Wi-Fi 感知的各个域天然可分，因此为每个域配置一个独立的解析专家，由用「冗余感知的任务对齐投影」（RTAP）模块构建的投影层和一个递归最小二乘（RLS）分类器组成。RLS 分类器在新活动到来时以闭式形式更新，作者称其结果等价于对所有已见数据的联合训练；推理时由域路由组件选择专家。论文还报告，在 XRF55 上，同一活动的跨域位移与类间分离度之比为 1.10，而 DomainNet 上为 0.62，作者据此认为更换用户对同一活动造成的位移大于更换活动本身。

评估使用两个公开数据集：XRF55（跨用户设置含 30 名用户、33,000 个样本；跨用户-场景设置含 16 个域、17,600 个样本）和 Wiar（16 种活动、7 名用户、3,360 个样本），涵盖两种增量设置及多种活动-域配对覆盖率。对比涉及 11 个基线（4 个基于回放：iCaRL、DER、CCS、CAREC；7 个无回放：Finetune、DSAL、KLDA、AnaCP、LoRanPAC、SCL-MGSM、ILSense）。论文报告在 XRF55 的全部六种跨用户配置中取得最高准确率。以 XRF55 跨用户-场景、设置 II、100 % 配对覆盖为例，平均增量准确率 GLSense 为 84.79 %，ILSense 为 84.48 %，LoRanPAC 为 81.87 %；对应的平均遗忘分别为 2.32、2.67 和 4.93 个百分点。作者列出三点局限：存储和训练开销随域专家数量增长，训练需要域标签，新活动类别需通过监督给出。

## Key technical points (EN)
- Setting: intertwined activity and domain changes within one learning stage, rather than class-incremental or domain-incremental in isolation.
- One analytic expert per domain: an RTAP-built projection layer plus an RLS classifier; RTAP selects informative basis nodes while discouraging redundant responses.
- RLS gives closed-form updates for sequentially arriving activities; the authors state the result is equivalent to joint training on all observed data and that no historical samples are stored.
- Inference routes a sample to a domain expert; the paper reports domain-routing accuracy under partial pair coverage (50 %, 75 %, 100 %) and an oracle-routing upper bound.
- Replay baselines keep two samples per observed activity-domain pair, giving final memories of 3,300 (XRF55 cross-user), 1,760 (XRF55 cross-user-scene) and 224 (Wiar) samples at 100 % coverage; replay-free baselines that expand features use a 8,192 projection dimension, while GLSense defaults to 1,024 per domain (2,048 also reported).
- Results are averaged over three seeds for the routing table; train/test split is 7:3.

## Key technical points (ZH)
- 场景：同一学习阶段中活动与域的变化相互交织，而非单独的类增量或域增量。
- 每个域一个解析专家：由 RTAP 构建的投影层加 RLS 分类器；RTAP 选择信息丰富的基节点，同时抑制冗余响应。
- RLS 对依次到来的活动提供闭式更新；作者称其结果等价于对所有已见数据的联合训练，且不存储历史样本。
- 推理时将样本路由到某个域专家；论文报告了部分配对覆盖（50 %、75 %、100 %）下的域路由准确率以及理想路由上界。
- 回放基线对每个已见活动-域配对保留两个样本，100 % 覆盖时最终记忆量为 3,300（XRF55 跨用户）、1,760（XRF55 跨用户-场景）和 224（Wiar）个样本；扩展特征的无回放基线使用 8,192 的投影维度，而 GLSense 默认每域 1,024（也报告了 2,048）。
- 路由表结果在三个随机种子上取平均；训练/测试划分为 7:3。

## Why it matters / what's new (EN)
GLSense treats the sequential arrival of users, scenes and activities as the problem and reports forgetting alongside accuracy. The margins over the strongest baseline in the quoted configuration are small (84.79 % vs. 84.48 %), and the approach assumes domain labels at training time, so the practical value rests on the forgetting and memory comparisons and on how many domains a deployment accumulates. The source is a submitted manuscript (the authors state it has been submitted to IEEE) and is not yet peer reviewed.

## Why it matters / what's new (ZH)
GLSense 把用户、场景和活动的先后到来本身作为问题，并在准确率之外报告遗忘情况。在所引用配置中，其对最强基线的优势较小（84.79 % 对 84.48 %），且方法在训练时需要域标签，因此实际价值取决于遗忘与内存对比，以及部署中会累积多少个域。来源为已提交的稿件（作者称已提交至 IEEE），尚未经同行评审。

## Images
![Comparison of class-incremental and domain-incremental learning with the intertwined setting studied here | 类增量、域增量学习与本文研究的交织设置对比](https://arxiv.org/html/2612.17504v1/figure1_setting.png)
![GLSense pipeline | GLSense 流程](https://arxiv.org/html/2612.17504v1/pipeline.png)
