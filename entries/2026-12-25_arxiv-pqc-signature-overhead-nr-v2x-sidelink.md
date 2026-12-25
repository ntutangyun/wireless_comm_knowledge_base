---
id: 2026-12-25_arxiv-pqc-signature-overhead-nr-v2x-sidelink
date_published: 2026-12-20
date_found: 2026-12-25
type: academic-paper
technology: cellular
title_en: "On the Impact of Quantum-Safe Authentication for Safety-Critical V2X Communications"
title_zh: "抗量子认证对安全关键 V2X 通信的影响（5G NR 直通链路仿真）"
url: "https://arxiv.org/abs/2612.33376"
source_quality: full
topics: [5G-NR-V2X, sidelink, post-quantum-cryptography, V2X-security]
topic_primary: cellular-security
topics_secondary: [5g-nr]
novelty_score: 2
cover: "https://arxiv.org/html/2612.33376v1/System_Model.png"
cover_kind: figure
---

## Summary (EN)
Shaik, Mollah, Zhang and Lee (University of Houston, arXiv 20 Dec 2026) simulate how post-quantum signature size affects periodic Basic Safety Messages over 5G NR-V2X PC5 sidelink in Mode 2. Using ns-3.42 with 5G-LENA, they compare classical ECDSA P-256 with FN-DSA-512 and ML-DSA-44, giving total signed message sizes of 300, 900 and 2,720 bytes, on a 1 km three-lane highway with 9 to 75 vehicles, a 40 MHz channel and fixed MCS 14.

FN-DSA-512 performs almost the same as ECDSA: at 75 vehicles the packet reception ratio is 49.949% against 49.956%. With ML-DSA-44 it falls to 14.014% at 75 vehicles, and mean packet inter-reception time rises to 943.951 ms against 234.680 ms for ECDSA.

Mean RLC latency of delivered packets stays below 8 ms for all three schemes. The authors state that the study does not directly measure resource usage, retransmissions or the specific causes of packet loss.

## Summary (ZH)
Shaik、Mollah、Zhang 与 Lee（休斯敦大学，arXiv 2026 年 12 月 20 日）仿真研究后量子签名长度对 5G NR-V2X PC5 直通链路 Mode 2 上周期性基本安全消息的影响。他们用 ns-3.42 与 5G-LENA 比较经典的 ECDSA P-256 与 FN-DSA-512、ML-DSA-44，签名后消息总长分别为 300、900 和 2720 字节；场景为 1 km 三车道高速公路、9 至 75 辆车、40 MHz 信道、固定 MCS 14。

FN-DSA-512 的表现与 ECDSA 几乎相同：75 辆车时分组接收率为 49.949%，ECDSA 为 49.956%。使用 ML-DSA-44 时，75 辆车下接收率降到 14.014%，平均分组接收间隔升至 943.951 ms（ECDSA 为 234.680 ms）。

三种方案下已成功投递分组的平均 RLC 时延都低于 8 ms。作者说明本研究没有直接测量资源使用、重传或丢包的具体原因。

## Key technical points (EN)
- Raw signature sizes: ECDSA 64 bytes, FN-DSA-512 666 bytes, ML-DSA-44 2,420 bytes; messages carry a certificate digest, not the full certificate.
- Results are means over five simulation runs; BSMs are sent at 10 Hz.
- At 51 vehicles the reception ratio is 20.387% with ML-DSA-44 against 57.164% with ECDSA.
- The authors attribute the ML-DSA-44 loss to its need for more resource blocks per transport block, which can raise collisions and half-duplex losses.
- Countermeasures they suggest (not evaluated) include periodic signatures that authenticate symmetric group keys, channel-busy-ratio-based rate and MCS adaptation, and hardware acceleration in on-board units.

## Key technical points (ZH)
- 原始签名长度：ECDSA 64 字节，FN-DSA-512 666 字节，ML-DSA-44 2420 字节；消息携带证书摘要而非完整证书。
- 结果为五次仿真的平均值；BSM 以 10 Hz 发送。
- 51 辆车时，ML-DSA-44 的接收率为 20.387%，ECDSA 为 57.164%。
- 作者把 ML-DSA-44 的损失归因于每个传输块需要更多资源块，从而可能增加碰撞和半双工丢失。
- 作者建议（未评估）的对策包括：周期性使用签名认证对称组密钥、基于信道繁忙率调整发送频率与 MCS、在车载单元中使用硬件加速。

## Why it matters / what's new (EN)
The entry records that, in this simulation setup, the choice between two lattice signature schemes decides whether the move to quantum-safe authentication is nearly free or sharply degrades safety-message delivery on NR sidelink.

## Why it matters / what's new (ZH)
本条目记录：在该仿真配置下，选用哪一种格基签名方案，决定了向抗量子认证迁移是几乎没有代价，还是会明显恶化 NR 直通链路上的安全消息投递。

## Images
![Highway scenario with varying vehicle densities | 不同车辆密度的高速公路场景](https://arxiv.org/html/2612.33376v1/System_Model.png)
