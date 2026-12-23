---
id: 2026-12-04_arxiv-cu-cp-compromise-e1-f1-c-stride-92-findings-17-attacks-control-user-plane-boundary
date_published: 2026-11-30
date_found: 2026-12-04
type: academic-paper
technology: cellular
title_en: "CU on the Other Side: Breaking the 5G Control/User Plane Boundary"
title_zh: "CU 的另一面：突破 5G 控制面/用户面边界"
url: "https://arxiv.org/abs/2612.00321"
source_quality: full
topics: [NG-RAN, CU-CP, E1, F1-C, STRIDE, user plane, RAN disaggregation, OCUDU, Open5GS]
topic_primary: cellular-security
topics_secondary: [open-ran]
novelty_score: 4
cover: "https://arxiv.org/html/2612.00321v1/ran-threat-overview.png"
cover_kind: figure
---

## Summary (EN)

The paper (Sotiris Michaelides, Jan-Frederik Nieburg, Christopher Zeise and Martin Henze; arXiv cs.NI, submitted 30 Nov 2026) studies what a compromised Central Unit-Control Plane (CU-CP) can do in a disaggregated 5G RAN. The CU-CP is the function most likely to be hosted in a centralised cloud, where weak workload isolation and misconfiguration make compromise a realistic threat, and it holds authority over the E1 interface (to the CU-UP) and the F1-C interface (to the DU). The authors restrict the attacker to specification-conformant messages and apply STRIDE threat modelling to every E1 and F1-C procedure in which the CU-CP takes part, which yields 92 security findings (51 on F1-C, 41 on E1) in the 50 procedures (30 F1-C, 20 E1) that yielded at least one finding.

From these findings they derive 17 attacks and validate them in an isolated open-source testbed: Open5GS v2.7.6 as the core and OCUDU v26.04 (a disaggregated RAN stack aligned with 3GPP Release 18), each component in its own Docker container, with a Samsung Galaxy A14 commercial smartphone on a USRP B210 for single-UE attacks and virtual srsRAN UEs for multi-UE cases. The paper presents five in detail. Three are denial-of-service attacks: a UE Context Release sent without the optional RRC Release (one UE loses service for about 14 s per release), an F1 Reset (all UEs of the DU lose service for about 14.5 s), and repeated Bearer Context Setup requests that drive CU-UP memory up by about 18 MB per request until the process crashes after about 57 requests at a 3.46 GB cap.

The fourth is user-plane seizure. If the control and user planes are not segmented, a compromised CU-CP can redirect the F1-U tunnels through an attacker-controlled data path by sending an F1 UE Context Setup and an E1 Bearer Context Modification, recompute the user-plane keys it supplied, and intercept, decrypt and modify traffic in both directions with NEA2 ciphering and NIA2 integrity protection enabled; in the demonstration the attacker drops the phone's TLS ClientHello so the browser falls back to plain HTTP (the site was not on HSTS preload lists), then redirects the browsing to an attacker-controlled proxy. The fifth attack covers the strictly segmented case: a radio relay on the victim's path can still decrypt and modify traffic using keys disclosed by the compromised CU-CP (validated with emulated UEs only, via ping redirection). The authors also examine whether the assumptions behind the attacks are realistic in operational 5G networks, and publish the attack descriptions and demo videos in a public repository.

## Summary (ZH)

论文（Sotiris Michaelides、Jan-Frederik Nieburg、Christopher Zeise、Martin Henze；arXiv cs.NI，2026 年 11 月 30 日提交）研究在解耦的 5G RAN 中，被攻陷的集中单元控制面（CU-CP）能做什么。CU-CP 是最可能部署在集中式云端的功能，工作负载隔离薄弱和配置错误使其被攻陷成为现实威胁；它对 E1 接口（连接 CU-UP）和 F1-C 接口（连接 DU）拥有控制权。作者把攻击者限制为只能发送符合规范的消息，并对 CU-CP 参与的每一个 E1 和 F1-C 流程应用 STRIDE 威胁建模，在至少产生一项发现的 50 个流程（F1-C 30 个、E1 20 个）中得到 92 项安全发现（F1-C 51 项，E1 41 项）。

作者从中推导出 17 种攻击，并在隔离的开源测试床中验证：核心网用 Open5GS v2.7.6，RAN 用 OCUDU v26.04（与 3GPP Release 18 对齐的解耦 RAN 协议栈），各组件分别运行在独立 Docker 容器中；单 UE 攻击使用经 USRP B210 连接的三星 Galaxy A14 商用手机，多 UE 场景使用虚拟 srsRAN UE。论文详细展示其中五种。三种为拒绝服务：不带可选 RRC Release 的 UE Context Release（单个 UE 每次约中断 14 秒）、F1 Reset（该 DU 下所有 UE 约中断 14.5 秒），以及反复发送 Bearer Context Setup 请求，使 CU-UP 内存每次请求增加约 18 MB，在 3.46 GB 上限下约 57 次请求后进程崩溃。

第四种是夺取用户面。若控制面与用户面未做隔离，被攻陷的 CU-CP 可通过发送 F1 UE Context Setup 和 E1 Bearer Context Modification，把 F1-U 隧道重定向到攻击者控制的数据通路，重新计算其所提供的用户面密钥，并在启用 NEA2 加密和 NIA2 完整性保护的情况下双向截获、解密和修改流量；演示中攻击者丢弃手机的 TLS ClientHello，使浏览器回退到明文 HTTP（该网站不在 HSTS 预加载列表中），再把浏览重定向到攻击者控制的代理。第五种针对严格隔离的情形：位于受害者路径上的无线中继仍可利用被攻陷 CU-CP 泄露的密钥解密并修改流量（仅用仿真 UE 验证，演示为 ping 重定向）。作者还检视了这些攻击所依赖的假设在运营商 5G 网络中是否现实，并在公开仓库中发布了攻击描述和演示视频。

## Key technical points (EN)

- Threat model: a compromised CU-CP that stays within specification-conformant E1AP and F1AP messages; it reads incoming messages in plaintext as an authenticated endpoint and may modify its own outgoing messages before transport protection is applied. 3GPP specifies IPsec and DTLS for these interfaces but leaves their use and network segmentation to operator discretion; the paper notes that interface protection does not stop a compromised component abusing its legitimate signalling privileges.
- Testbed realisation: attacks that rewrite existing messages use an SCTP proxy that terminates the associations, parses E1AP and F1AP, and re-injects modified messages; attacks that inject standalone messages (for example a Reset) are registered as commands in the OCUDU CU-CP console. IPsec and DTLS were disabled on the testbed interfaces to allow packet capture and proxying, while NEA2 and NIA2 were enabled for the user-plane experiment.
- Detectability differs by attack: the targeted UE Context Release looks like a routine lifecycle event in DU logs and leaves the phone showing a connection while no traffic flows; the F1 Reset is conspicuous because a Reset serves failure recovery; the CU-UP exhaustion attack allocates bearers for non-existent UEs that an operator could flag by cross-checking DU contexts, though the CU-CP could instead allocate the extra resources to existing UEs. Attribution needs logs at every component.
- The specification does not bound the number of bearer contexts, so the crash seen with OCUDU (which never releases the allocated contexts) may appear as rejection of new setups in other implementations.
- Attack catalogue (Table 3 in the appendix) and videos for the five detailed attacks are published at github.com/PanterasCy/F1-C-E1-STRIDE.

## Key technical points (ZH)

- 威胁模型：被攻陷的 CU-CP 只发送符合规范的 E1AP 和 F1AP 消息；作为已认证端点，它可明文读取收到的消息，并可在传输保护施加之前修改自己发出的消息。3GPP 为这些接口规定了 IPsec 和 DTLS，但是否使用及网络分段由运营商自行决定；论文指出接口保护无法阻止被攻陷组件滥用其合法的信令权限。
- 测试床实现：改写已有消息的攻击使用 SCTP 代理，终结关联、解析 E1AP 和 F1AP 并重新注入修改后的消息；需要注入独立消息（如 Reset）的攻击则作为命令注册到 OCUDU CU-CP 控制台。为便于抓包和代理，测试床接口上关闭了 IPsec 和 DTLS，而用户面实验启用了 NEA2 和 NIA2。
- 各攻击的可检测性不同：定向 UE Context Release 在 DU 日志中与常规生命周期事件无异，手机仍显示已连接但无流量；F1 Reset 较显眼，因为 Reset 用于故障恢复；CU-UP 资源耗尽攻击会为不存在的 UE 分配承载，运营商可对照 DU 上下文发现，但 CU-CP 也可把多余资源分配给现有 UE。归因需要各组件的日志。
- 规范未限制承载上下文的数量，因此 OCUDU（从不释放已分配的上下文）出现的崩溃，在其他实现中可能表现为拒绝新的建立请求。
- 攻击目录（附录表 3）及五种详细攻击的视频发布在 github.com/PanterasCy/F1-C-E1-STRIDE。

## Why it matters / what's new (EN)

According to the paper, prior security work on cellular networks has concentrated on the air interface, the 5G core and the O-RAN interfaces, leaving the interfaces between disaggregated RAN components underexplored. This work contributes a systematic STRIDE analysis of E1 and F1-C under a compromised CU-CP, hands-on validation of 17 attacks, and a demonstration that plane segmentation alone does not prevent traffic interception when keys are disclosed to a relay. The results come from an isolated open-source testbed (Open5GS and OCUDU, with interface protection disabled) rather than operator networks, and the OCUDU resource-exhaustion behaviour is implementation-specific.

## Why it matters / what's new (ZH)

按论文所述，以往的蜂窝网络安全研究主要集中在空口、5G 核心网和 O-RAN 接口上，解耦 RAN 组件之间的接口研究不足。本文的贡献是在 CU-CP 被攻陷的前提下对 E1 和 F1-C 进行系统的 STRIDE 分析，对 17 种攻击进行实际验证，并表明在密钥被泄露给中继时，仅靠控制面/用户面隔离无法阻止流量被截获。结果来自接口保护已关闭的隔离开源测试床（Open5GS 与 OCUDU），而非运营商网络，且 OCUDU 的资源耗尽行为与具体实现有关。

## Images

None.
