---
id: 2026-12-10_arxiv-fronthaul-free-cell-free-massive-mimo-ap-forwarding-macro-bs
date_published: 2026-12-04
date_found: 2026-12-10
technology: cellular
type: academic-paper
title_en: "Fronthaul-Free Cell-Free Massive MIMO via Cooperation of Access Points and a Base Station"
title_zh: "基于接入点与基站协同的无前传无蜂窝大规模 MIMO"
url: "https://arxiv.org/abs/2612.07198"
source_quality: full
topics: [cell-free-massive-MIMO, fronthaul, SVD-precoding, access-point-cooperation]
topic_primary: cellular-massive-mimo
topics_secondary: []
novelty_score: 3
---

## Summary (EN)

Wei Jiang (DFKI) and Hans D. Schotten (RPTU) propose a cell-free (CF) massive MIMO architecture that needs no dedicated fronthaul network: instead of connecting distributed access points (APs) to a central processor over fiber or dedicated wireless fronthaul radios, each AP decodes the data of "far users" it can serve on its own and forwards that decoded data to a legacy macro base station (BS) over quasi-static wireless links that share the same access-band spectrum used for user traffic. The design uses a two-phase uplink protocol. In Phase I, all users (near users, NUs, and far users, FUs) transmit simultaneously, and both the APs and the BS receive; each AP decodes only the FUs it can serve. In Phase II, APs forward the decoded FU data to the BS via SVD-based precoding over the quasi-static AP-BS channel (recomputed only rarely, because the AP-BS channel is quasi-static), while NUs simultaneously send new data to the BS in the same band; FUs stay silent during this phase. The AP-BS links are modeled as Rician with an LoS term plus a correlated scattered term. An FU's end-to-end rate is set by whichever hop (AP-to-FU access, or AP-to-BS forwarding) is weaker, and user-centric AP clustering for each FU takes the candidate APs in descending order of channel strength and selects the prefix of strongest candidates that maximises that FU's rate, where every AP in the cluster must be able to decode that FU independently.

In the paper's numerical evaluation (M=256 total antennas, K=10 users, a 64-antenna BS, L=24 APs with 8 antennas each placed 300m-1km away, 2 GHz 3GPP urban-macro channel model for the AP-BS links, users within 500m of the BS treated as near users), the fronthaul-free architecture with LoS AP-BS links reaches a median per-user spectral efficiency of 1.85 bit/s/Hz and a sum spectral efficiency of 23.2 bit/s/Hz under MMSE combining, versus 0.22 bit/s/Hz median / 12.2 bit/s/Hz sum for the legacy 64-antenna BS alone — roughly an 8x median-user gain and a 1.9x sum-SE gain, though the sum-SE gain narrows from about 2.0x at K=5 users to 1.5x at K=30. A single forwarding AP suffices for 100% of far users with LoS AP-BS links (96% with NLoS), and the access hop is the binding constraint for 99.9% (LoS) or 83% (NLoS) of far users; NLoS AP-BS links cost only about 7% of sum SE versus LoS. Giving a legacy BS 256 antennas instead of 64 reaches only 88% of the fronthaul-free sum SE, which the paper attributes to spatial AP distribution rather than raw antenna count. Against other benchmarks, the fronthaul-free design reaches about 60% of the sum SE of a wired-small-cell HetNet and about 40% of cell-free with ideal (unconstrained) fronthaul, while beating a simple relaying baseline by about 20% in sum SE. Without the per-AP decodability rule — letting every candidate AP forward every far user regardless of whether it can decode independently — sum SE collapses to 10.0 bit/s/Hz and 43% of far users end up worse off than with the legacy BS alone, underscoring that the decodability-gated clustering rule, not just AP cooperation per se, is what makes the scheme work.

## Summary (ZH)

Wei Jiang（DFKI）与 Hans D. Schotten（RPTU）提出了一种无需专用前传网络的无蜂窝（cell-free，CF）大规模 MIMO 架构：不再通过光纤或专用无线前传射频将分布式接入点（AP）连接到中央处理器，而是让每个 AP 独立解码其能单独服务的"远端用户"数据，并通过与用户业务共用接入频段的准静态无线链路，将解码后的数据转发给一个传统宏基站（BS）。该设计采用两阶段上行协议：第一阶段，近端用户（NU）和远端用户（FU）同时发送，AP 和 BS 同时接收，每个 AP 只解码其能服务的 FU；第二阶段，AP 通过基于 SVD 的预编码，经准静态的 AP-BS 信道（因 AP-BS 信道是准静态的，故极少重新计算）将解码后的 FU 数据转发给 BS，同时 NU 在同一频段向 BS 发送新数据，FU 在此阶段保持静默。AP-BS 链路建模为莱斯信道，包含视距项和相关散射项。FU 的端到端速率由接入跳（AP 到 FU）和转发跳（AP 到 BS）中较弱的一跳决定；针对每个 FU 的以用户为中心的 AP 分簇，将候选 AP 按信道强度降序排列，选取使该 FU 速率最大的最强候选 AP 前缀，且簇内每个 AP 都必须能独立解码该 FU。

在论文的数值评估中（总天线数 M=256，用户数 K=10，64 天线 BS，L=24 个 AP 每个 8 天线、分布在距 BS 300 米至 1 公里处，AP-BS 链路采用 2 GHz 3GPP 城市宏蜂窝信道模型，距 BS 500 米以内的用户视为近端用户），采用视距 AP-BS 链路的无前传架构在 MMSE 合并下达到每用户频谱效率中位数 1.85 bit/s/Hz、总频谱效率 23.2 bit/s/Hz，相比单独使用传统 64 天线 BS 的 0.22 bit/s/Hz 中位数 / 12.2 bit/s/Hz 总和——用户中位数增益约 8 倍，总频谱效率增益约 1.9 倍，但该总增益随用户数从 K=5 时的约 2.0 倍降至 K=30 时的约 1.5 倍。在视距 AP-BS 链路下，单个转发 AP 即可满足 100% 的远端用户需求（非视距下为 96%），接入跳是 99.9%（视距）或 83%（非视距）远端用户的限制瓶颈；非视距 AP-BS 链路相比视距仅损失约 7% 的总频谱效率。将传统 BS 的天线数从 64 增至 256，也仅能达到无前传架构总频谱效率的 88%，论文将此归因于空间分布而非单纯的天线数量。与其他基准相比，无前传设计达到有线小蜂窝异构网络总频谱效率的约 60%，达到理想（无约束）前传无蜂窝架构的约 40%，同时比简单中继基准的总频谱效率高约 20%。若取消按 AP 独立解码能力筛选的规则——让每个候选 AP 不论是否能独立解码都为每个远端用户转发——总频谱效率会骤降至 10.0 bit/s/Hz，且 43% 的远端用户表现反而不如单独使用传统 BS，这说明真正起作用的是"可解码性门控"的分簇规则，而不仅仅是 AP 协同本身。

## Key technical points (EN)

- Two-phase uplink protocol: Phase I multi-access reception at APs and BS; Phase II APs forward decoded far-user data to the BS via SVD precoding over the quasi-static access-band AP-BS link while near users transmit new data in the same slot.
- Decodability-gated user-centric clustering: an AP joins a far user's cluster only if it can decode that user's data independently — removing this gate collapses sum SE from 23.2 to 10.0 bit/s/Hz and leaves 43% of far users worse off than the legacy BS alone.
- Median per-user SE: 0.22→1.85 bit/s/Hz (about 8x) versus the legacy 64-antenna BS; sum SE gain 1.9x at K=10, narrowing from 2.0x (K=5) to 1.5x (K=30).
- A single forwarding AP suffices for 100% of far users (LoS AP-BS) / 96% (NLoS); access hop is the rate-limiting hop for 83-99.9% of far users.
- Reaches ~60% of a wired-small-cell HetNet's sum SE and ~40% of ideal-fronthaul cell-free, while beating simple relaying by ~20%.
- A legacy BS upgraded to 256 antennas reaches only 88% of the fronthaul-free sum SE — the gain is attributed to AP spatial distribution, not antenna count.

## Key technical points (ZH)

- 两阶段上行协议：第一阶段 AP 与 BS 同时多址接收；第二阶段 AP 经准静态接入频段 AP-BS 链路以 SVD 预编码转发已解码的远端用户数据，同时近端用户在同一时隙发送新数据。
- 可解码性门控的以用户为中心分簇：只有能独立解码该远端用户数据的 AP 才会加入其分簇——取消此门控会使总频谱效率从 23.2 骤降至 10.0 bit/s/Hz，且 43% 的远端用户表现不如单独使用传统 BS。
- 每用户频谱效率中位数：相比传统 64 天线 BS 由 0.22 提升至 1.85 bit/s/Hz（约 8 倍）；K=10 时总频谱效率增益 1.9 倍，随用户数从 K=5 的 2.0 倍降至 K=30 的 1.5 倍。
- 视距 AP-BS 链路下单个转发 AP 即可满足 100% 远端用户需求（非视距下为 96%）；接入跳是 83%-99.9% 远端用户的限速瓶颈。
- 总频谱效率达到有线小蜂窝异构网络的约 60%、理想前传无蜂窝架构的约 40%，同时比简单中继基准高约 20%。
- 将传统 BS 升级为 256 天线也仅能达到无前传架构总频谱效率的 88%——增益来自 AP 的空间分布而非天线数量本身。

## Why it matters / what's new (EN)

Fronthaul cost and site-acquisition barriers are a standard objection to deploying cell-free massive MIMO; this paper's answer is to drop the dedicated fronthaul network entirely and reuse the access-band spectrum for AP-to-BS forwarding, framed explicitly as an incremental upgrade of existing macro cells rather than a full cell-free substitute. It adds a concrete analytical/numerical fronthaul-elimination mechanism to this KB's massive-MIMO coverage, distinct from prior wireless-fronthaul or over-the-air forwarding approaches that the paper says still need dedicated transceivers or spectrum.

## Why it matters / what's new (ZH)

前传成本与选址障碍是部署无蜂窝大规模 MIMO 的常见阻碍；本文的应对方式是彻底取消专用前传网络，复用接入频段频谱完成 AP 到 BS 的转发，并明确将其定位为现有宏蜂窝站的渐进式升级，而非完整的无蜂窝替代方案。它为本知识库的大规模 MIMO 条目补充了一种具体的、基于解析与数值评估的前传消除机制，区别于论文所称仍需专用射频或频谱的此前无线前传或空口转发方案。

## Images

![Proposed fronthaul-free cell-free massive MIMO architecture | 所提出的无前传无蜂窝大规模 MIMO 架构](https://arxiv.org/html/2612.07198v1/fig1.png)
