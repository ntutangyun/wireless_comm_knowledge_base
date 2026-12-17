---
id: 2026-12-17_arxiv-kavach-subscriber-attributed-threat-detection-private-5g
date_published: 2026-12-15
date_found: 2026-12-17
technology: cellular
type: academic-paper
title_en: "Securing Private 5G: Subscriber-Attributed Threat Detection and Response in Public Network Integrated Non-Public Networks (KAVACH)"
title_zh: "保护专用 5G：公网集成非公网（PNI-NPN）中按订阅者归因的威胁检测与响应（KAVACH）"
url: "https://arxiv.org/abs/2612.24592"
source_quality: full
topics: [private 5G, PNI-NPN, UPF, IMSI attribution, NEF, BSF, intrusion detection, encrypted traffic, LLM agent, Open5GS, srsRAN]
topic_primary: cellular-security
topics_secondary: [cellular-ai, 5g-nr]
novelty_score: 4
---

## Summary (EN)

This paper (arXiv 2612.24592, submitted 15 Dec 2026, Indian Institute of Technology Bombay; Rahul, Kant, Mishra, Hanawal) addresses security monitoring in private 5G networks, where the authors say enterprises may lack the tools public operators use. They name three properties of the 5G user plane that blind conventional enterprise tools: user packets travel inside GTP-U tunnels, a UE's IP address identifies a subscriber only for one PDU session because the SMF reuses addresses, and TLS 1.3 / QUIC leave little for signature engines to match, so only metadata (packet sizes, timing, SNI, JA3/JA4 fingerprints) remains.

KAVACH is a plug-and-play component for the 5G core that changes no core code or configuration. A probe sharing the UPF's network namespace meters flows after GTP-U decapsulation with a bounded C flow meter, which is also the enforcement point. Each flow is attributed to an IMSI by an application-function client that queries the operator's NEF and BSF over the standard exposure path (mutual TLS and OAuth2 through the SCP); flows that cannot be attributed are dropped before any model sees them. Four metadata-only detectors (application identification, anomaly detection plus family, a per-subscriber behavioural baseline, and threat labeling / beacon detection mapped to MITRE ATT&CK) are fused by a LightGBM meta-learner and a gated rule layer. A ReAct agent with 16 typed tools proposes throttles and blocks, but budgets, thresholds and protected ranges live in a policy outside the model that must approve every action, after which a verifier checks the result on the UPF.

The evaluation uses an Open5GS-derived laboratory core operated by another team, an srsRAN gNB and two commercial Android handsets with lab SIMs, over 27 days of logged traffic between 8 September and 28 October 2026 (298,751 flows) and a final configuration in service for 10.6 days. The authors report that 96.4% of the probe's 120,248 flows were attributed to an IMSI (in the final 10.6-day window the AF client could not reach the SCP, so attribution came from the SMF-log feed and PFCP listener; an earlier measurement of the NEF/BSF path resolved 9,531 of 9,840 lookups, 96.9%); that the replayed pipeline flagged 96.4% of the 11,619 flows from eight real port scans launched from the handsets, with every sweep alerting within its first 25 probes; and a false-positive rate of 0.92% on 104,257 benign handset flows. They also report where it falls short: injected single-flow scan probes were caught 60.3% of the time and injected C2 beacons 8.1% (stated as a lower bound because the replay could not reproduce the injected spacing), and the per-subscriber fan-out rule that caught the real scans also produced most of the false alerts.

## Summary (ZH)

本文（arXiv 2612.24592，2026 年 12 月 15 日提交，印度理工学院孟买分校；Rahul、Kant、Mishra、Hanawal）讨论专用 5G 网络的安全监测问题，作者指出企业可能缺少公网运营商使用的工具。他们列出使传统企业安全工具“看不见”5G 用户面的三点：用户数据包封装在 GTP-U 隧道内；SMF 会复用 IP 地址，因此 UE 的 IP 仅在单个 PDU 会话内对应某个订阅者；TLS 1.3 / QUIC 使特征匹配引擎几乎无物可匹配，只剩下元数据（包长、时序、SNI、JA3/JA4 指纹）。

KAVACH 是可即插即用于 5G 核心网的组件，不修改核心网的任何代码或配置。探针与 UPF 共用网络命名空间，在 GTP-U 解封装之后用有界的 C 语言流量计对流量计量，该探针同时也是执行点。每条流通过应用功能（AF）客户端经标准开放接口（经 SCP 的双向 TLS 与 OAuth2）向运营商的 NEF 和 BSF 查询，归因到某个 IMSI；无法归因的流在任何模型看到之前即被丢弃。四个仅基于元数据的检测器（应用识别、异常检测及家族判定、按订阅者的行为基线、威胁标注与信标检测并映射到 MITRE ATT&CK）由 LightGBM 元学习器与带门控的规则层融合。一个拥有 16 个类型化工具的 ReAct 智能体负责提出限速和封禁建议，但预算、阈值和受保护地址范围存放在模型之外的策略中，所有动作必须经策略批准，随后由验证器在 UPF 上核查结果。

评估使用由另一团队运营的、基于 Open5GS 的实验室核心网，搭配 srsRAN gNB 和两部装有实验室 SIM 的商用安卓手机，涵盖 2026 年 9 月 8 日至 10 月 28 日共 27 天的日志流量（298,751 条流），其中最终配置在线运行 10.6 天。作者报告：探针的 120,248 条流中 96.4% 被归因到 IMSI（最后 10.6 天窗口内 AF 客户端无法连接 SCP，归因来自 SMF 日志馈送和 PFCP 监听器；此前对 NEF/BSF 路径的测量在 9,840 次查询中解析出 9,531 次，即 96.9%）；回放的流水线标记了手机发起的 8 次真实端口扫描中 11,619 条流的 96.4%，每次扫描都在前 25 个探测包内告警；在 104,257 条正常手机流量上误报率为 0.92%。作者同样报告了不足之处：注入的单流扫描探测只有 60.3% 被检出，注入的 C2 信标为 8.1%（因回放无法复现注入的间隔，作者标注为下界），而捕获真实扫描的按订阅者扇出规则也是误报的主要来源。

## Key technical points (EN)

- Attribution: IP-to-IMSI mapping through standard 3GPP exposure (NEF and the BSF pcfBindings resource) behind an authenticated AF; bindings are re-queried every 15 s because the SMF reuses addresses; IMSIs are replaced by HMAC-SHA256 pseudonyms at ingest.
- Data collection: native flow meter in the UPF namespace on an AF_PACKET ring; flow table bounded at 262,144 flows; 20 flow features per flow.
- Meter benchmark: no packet loss up to 511 kpps of 128-byte UDP, while a tshark-based probe lost 60 to 98% of packets at every rate above 27 kpps (single runs per case, generators saturated first in two cases so figures are lower bounds).
- Detection: XGBoost application classifier trained on 3.0 million flows from six public captures; denoising-autoencoder ensemble and ECOD for anomalies; per-subscriber baseline over the last 288 windows; beacon rule requires a coefficient of variation of gaps of at most 0.40.
- Agent: 888 investigations over seven weeks; the policy limits a run to 8 steps, 60 s and 2 writes; a throttle needs a high-severity alert and confidence of at least 0.80, a block a critical alert and at least 0.90; 61 blocks and 67 throttles applied, 50 of 61 blocks verified (82%).
- Standard policy path: the Npcf_PolicyAuthorization requests were answered 403 "No PCC Rule in DB" in all 13 recorded cases because the lab build serves only provisioned rules, so every enforcement that took effect went through the probe.
- Stated scope: RAN and control-plane attacks, core compromise, adversaries who know the models and baseline poisoning beyond a quarantine rule are out of scope; the lab core had two handsets.

## Key technical points (ZH)

- 归因：通过标准 3GPP 开放接口（NEF 与 BSF 的 pcfBindings 资源）在经认证的 AF 之后完成 IP 到 IMSI 的映射；因 SMF 会复用地址，每 15 秒重新查询绑定；IMSI 在入口处被替换为 HMAC-SHA256 假名。
- 数据采集：UPF 命名空间内基于 AF_PACKET 环形缓冲的原生流量计；流表上限 262,144 条；每条流 20 个流特征。
- 流量计基准：128 字节 UDP 在最高 511 kpps 下无丢包，而基于 tshark 的探针在高于 27 kpps 的每个速率上丢失 60% 至 98% 的数据包（每种情形单次运行，其中两种情形发生器先饱和，故数字为下界）。
- 检测：XGBoost 应用分类器基于六个公开抓包的 300 万条流训练；去噪自编码器集成与 ECOD 用于异常检测；按订阅者的基线使用最近 288 个窗口；信标规则要求间隔变异系数不超过 0.40。
- 智能体：七周内完成 888 次调查；策略限定每次运行最多 8 步、60 秒、2 次写操作；限速需高严重度告警且置信度不低于 0.80，封禁需严重级告警且置信度不低于 0.90；共执行 61 次封禁和 67 次限速，其中 61 次封禁中有 50 次通过验证（82%）。
- 标准策略路径：在记录的 13 次 Npcf_PolicyAuthorization 请求中，全部返回 403 “No PCC Rule in DB”，因为该实验室版本仅提供已配置的规则，所以所有生效的执行都经由探针完成。
- 声明的范围：RAN 与控制面攻击、核心网被攻陷、了解模型的对手以及超出隔离规则的基线投毒不在范围内；实验室核心网仅有两部手机。

## Why it matters / what's new (EN)

The KB already holds several 5G security papers on control-plane and signaling attacks; this one concerns the user plane of a private network and what an enterprise can see there. The authors evaluate on live handset traffic against a core run by another team rather than in a simulator, and they report unflattering numbers alongside the favorable ones (60.3% single-probe scan recall, 8.1% beacon recall, a fan-out rule that dominates false alerts, 11 of 61 blocks not verified, policy-function requests rejected by the lab core). Results come from one lab core with two handsets and 27 days of logs.

## Why it matters / what's new (ZH)

知识库中已有若干关于控制面和信令攻击的 5G 安全论文；本文关注专用网络的用户面以及企业在其中能看到什么。作者在由另一团队运营的核心网上用真实手机流量评估，而非使用仿真器，并在有利数字之外同时给出不太好看的数字（单探测扫描召回率 60.3%、信标召回率 8.1%、扇出规则占据误报的大部分、61 次封禁中有 11 次未通过验证、策略功能请求被实验室核心网拒绝）。结果来自一个实验室核心网、两部手机和 27 天的日志。

## Images

None.
