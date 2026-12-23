---
id: 2026-12-14_arxiv-protocol-based-xai-5g-intrusion-detection-treeshap-5g-nidd
date_published: 2026-12-09
date_found: 2026-12-14
technology: cellular
type: academic-paper
title_en: "A Protocol-Based XAI Framework for 5G Intrusion Detection"
title_zh: "面向 5G 入侵检测的基于协议的可解释人工智能框架"
url: "https://arxiv.org/abs/2612.15844"
source_quality: full
topics: [XAI, TreeSHAP, intrusion-detection, 5G-NIDD, DoS, port-scan, random-forest, explainability]
topic_primary: cellular-security
topics_secondary: [cellular-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2612.15844v1/fig3_beeswarm.png"
cover_kind: figure
---

## Summary (EN)

The paper (submitted to IEEE Networking Letters, 4 pages) addresses how to explain the decisions of machine-learning intrusion detectors for 5G traffic. Its starting point is that interventional SHAP replaces a feature's value with values from a background set, and when that set mixes protocols it builds flows that cannot occur (for example a UDP flow with TCP handshake times), so part of the explanation is credited to the protocol rather than to the behaviour of the flow. The proposed framework uses interventional TreeSHAP with one background set per protocol (TCP, UDP, ICMP, other; 20 training flows of each class per set), so each flow is explained only against flows of the same protocol.

The framework is applied to the 5G-NIDD dataset, captured on a real non-standalone 5G network with two base stations, each serving benign UEs and one attacker targeting a server in the multi-access edge computing environment (five DoS attacks: UDP, ICMP, SYN and HTTP floods and Slowrate DoS; three port scans: SYN, TCP Connect, UDP). After removing testbed-configuration features (TTL, TCP options and window size, ToS, Argus flags, mean packet size, which would otherwise take 42-46% of the SHAP explanation without improving F1) and adding cumulative per-communication features and 60-second counts (nConns, nDports), 783,757 flows and 30 features remain. Three formulations are trained identically: binary (benign vs malicious), multiclass (benign plus eight attacks) and one-vs-rest. Random forest gave the best mean rank among DT, RF, XGBoost, MLP and LR (F1 0.873 binary, 0.965 multiclass, 0.987 one-vs-rest).

The explanations point to behavioural features, such as connection counts, destination ports and traffic volumes, rather than the protocol. The binary model relies mainly on connection counts and volumes; the multiclass and one-vs-rest models share on average 4.3 of their five most important features per flow (4.1 at the global level), against 3.0 between binary and multiclass. On a quality evaluation of 3,483 explained flows, removing the top-5 features lowers F1 from 0.843 to 0.819 (binary), 0.957 to 0.631 (multiclass) and 0.986 to 0.720 (one-vs-rest), against 0.843, 0.955 and 0.973 when five random features are removed. Sparsity (Gini) is 0.73/0.73/0.75 and stability across three seeds 0.83/0.88/0.83; the five most important features carry about 70% of each attack's explanation. The authors list other 5G datasets and models as future work.

## Summary (ZH)

本文（已投 IEEE Networking Letters，共 4 页）研究如何解释机器学习入侵检测器对 5G 流量的决策。出发点是：干预式 SHAP 会用背景集中的取值替换特征值，若背景集混合了多种协议，就会构造出不可能存在的流（例如带有 TCP 握手时间的 UDP 流），使部分解释被归因于协议而非流的行为。所提框架采用干预式 TreeSHAP，并为每种协议（TCP、UDP、ICMP、其他）各设一个背景集（每类 20 条训练流），使每条流只与同协议的流比较。

框架应用于 5G-NIDD 数据集：采集自真实的非独立组网 5G 网络，两个基站，各自服务正常 UE 和一个攻击者，攻击目标是多接入边缘计算（MEC）环境中的服务器（五种 DoS：UDP、ICMP、SYN、HTTP 洪泛和 Slowrate DoS；三种端口扫描：SYN、TCP Connect、UDP）。移除反映测试床配置的特征（TTL、TCP 选项与窗口、ToS、Argus 标志、平均包长；否则它们会占去 42-46% 的 SHAP 解释而不提升 F1），并加入按通信累计的特征和 60 秒计数（nConns、nDports）后，剩余 783,757 条流、30 个特征。三种问题形式使用相同条件训练：二分类（正常/恶意）、多分类（正常加八种攻击）和一对多。在 DT、RF、XGBoost、MLP 和 LR 中，随机森林的平均排名最优（F1：二分类 0.873，多分类 0.965，一对多 0.987）。

解释结果指向行为特征（连接数、目的端口、流量大小），而非协议本身。二分类模型主要依赖连接数和流量大小；多分类与一对多模型每条流平均共享 5 个最重要特征中的 4.3 个（全局层面 4.1 个），二分类与多分类之间为 3.0 个。在 3,483 条被解释的流上评估：去掉前 5 个特征后 F1 由 0.843 降至 0.819（二分类）、由 0.957 降至 0.631（多分类）、由 0.986 降至 0.720（一对多），而随机去掉 5 个特征时分别为 0.843、0.955、0.973。稀疏度（Gini）为 0.73/0.73/0.75，三个种子间的稳定性为 0.83/0.88/0.83；前 5 个特征约占每种攻击解释的 70%。作者将其他 5G 数据集和模型列为未来工作。

## Key technical points (EN)

- One background set per protocol (TCP, UDP, ICMP, other) in interventional TreeSHAP, so SHAP values measure deviation from typical same-protocol traffic.
- Dataset preparation: 783,757 flows, 30 features, stratified group k-fold split (80/20) grouped by communication; explained sample of 300 flows per attack (183 for ICMP flood) plus 300 benign flows per protocol.
- Three formulations (binary, multiclass, one-vs-rest) compared at the local (per-flow) and global (per-attack) levels by overlap of top-5 features.
- Quality metrics: descriptive accuracy (retrain without top-ranked vs random features), sparsity (Gini), stability (top-5 overlap across three seeds).
- Scope as stated by the authors: one dataset (5G-NIDD), flow-level features, tree-ensemble explanation; other 5G datasets and models are future work.

## Key technical points (ZH)

- 干预式 TreeSHAP 为每种协议（TCP、UDP、ICMP、其他）设置独立背景集，使 SHAP 值衡量的是相对同协议典型流量的偏离。
- 数据准备：783,757 条流、30 个特征，按通信分组的分层 k 折划分（80/20）；被解释样本为每种攻击 300 条流（ICMP 洪泛为 183 条）加每种协议 300 条正常流。
- 在局部（逐流）和全局（逐攻击）两个层面，用前 5 个特征的重合度比较三种问题形式（二分类、多分类、一对多）。
- 质量指标：描述准确性（去掉高排名特征与随机特征后重新训练比较）、稀疏度（Gini）、稳定性（三个种子间前 5 特征重合度）。
- 作者自述的范围：仅一个数据集（5G-NIDD）、流级特征、树集成模型解释；其他 5G 数据集和模型留待未来工作。

## Why it matters / what's new (EN)

The KB already holds several 5G intrusion-detection and anomaly-detection entries focused on detector accuracy or on 5G-specific attack surfaces; this one is about the explanation of a detector's decisions. The specific change it proposes is methodological and small: scoping the SHAP background to the flow's own protocol so that explanations are not diluted by protocol-membership effects. The evaluation covers one dataset and flow-level features, as the authors note.

## Why it matters / what's new (ZH)

知识库中已有若干 5G 入侵/异常检测条目，侧重检测精度或 5G 特有攻击面；本文则关注检测器决策的可解释性。其提出的改动属于方法层面且规模不大：把 SHAP 背景集限定在流自身的协议内，避免解释被协议归属效应稀释。如作者所述，评估仅覆盖一个数据集和流级特征。

## Images

None.
