---
id: 2026-12-07_arxiv-energy-fourth-ntn-service-leo-laser-power-beaming-night-side-haps
date_published: 2026-11-29
date_found: 2026-12-07
type: academic-paper
technology: satellite
title_en: "Energy as the Fourth NTN Service: Powering Night-Side HAPS from Orbit"
title_zh: "能量作为第四项 NTN 服务：从轨道为夜间侧 HAPS 供电"
url: "https://arxiv.org/abs/2611.39496"
source_quality: full
topics: [LEO, HAPS, laser power beaming, NTN, handover scheduling, energy service, near-infrared]
topic_primary: leo-constellations
topics_secondary: [leo-constellations]
novelty_score: 3
---

## Summary (EN)

Mukhtiar Ahmad and Mohamed-Slim Alouini (KAUST) note that persistent high-altitude platform stations (HAPS) are limited by the battery needed for a 10-14 hour night. They propose that low Earth orbit (LEO) satellites beam surplus solar energy to night-side HAPS over near-infrared laser links, so that energy becomes a fourth scheduled network service next to communication, navigation and sensing (CNS+E). The paper labels the architecture forward-looking: the link budget and battery-mass saving are first-order calculations, while contact geometry and delivered energy are simulated.

The stated contributions are an orbital power-bank concept, a spot-matched dual-band receiver, and a joint power/data scheduling mechanism. Power banks run in a direct mode when sunlit (live surplus, no storage) and a buffered mode in eclipse; each carries a kWh-class buffer, a kW-class 1070 nm fiber laser and a 30 cm gimbaled telescope. The reference HAPS has about 25 m span and 65 kg airframe at about 20 km, with a 400-500 W load that needs 5-6 kWh over 12 h.

## Summary (ZH)

KAUST 的 Mukhtiar Ahmad 与 Mohamed-Slim Alouini 指出，常驻高空平台（HAPS）受限于度过 10-14 小时夜晚所需的电池。他们提出由低轨（LEO）卫星通过近红外激光链路向夜间侧 HAPS 传送富余太阳能，使能量成为与通信、导航、感知并列的第四项被调度的网络服务（CNS+E）。论文自称该架构具有前瞻性：链路预算与电池质量节省为一阶计算，接触几何与送达能量为仿真。

文中列出的贡献是轨道“能量银行”概念、与光斑匹配的双频段接收机，以及功率/数据联合调度机制。能量银行在受光时采用直接模式（实时富余、不储能），在地影中采用缓冲模式；每个能量银行均配备 kWh 级缓冲、kW 级 1070 nm 光纤激光器和 30 cm 云台望远镜。参考 HAPS 翼展约 25 m、机体约 65 kg、高度约 20 km，400-500 W 负载在 12 小时内需约 5-6 kWh。

## Key technical points (EN)

- **Headline example (delivered energy simulated, battery mass first-order calculated):** one beam drawing 2 kW from the satellite array (about 0.85 kW optical at the wing) delivers 1.9 kWh over a 12 h night, 35% of a 450 W load, at a cost of 21 kWh to the serving satellites; nominal battery-mass saving is 2.7 kg before reserve and 1.8 kg after.
- **Efficiency chain (nominal):** laser 0.45, path 0.95, geometric capture 0.86, pointing and incidence 0.90, PV 0.30; end-to-end night-average efficiency 0.09 (pessimistic 0.05, optimistic 0.18). Delivered energy 0.9 / 1.9 / 4.3 kWh for pessimistic / nominal / optimistic. In the pessimistic case the battery-mass saving is negative (-1.1 kg before reserve).
- **Carrier choice:** at 5.8 GHz over 500 km a 10 m aperture gives a 2.6 km spot; the authors favor 1070 nm lasers, which give a 3-7 m spot from a 30 cm telescope.
- **Simulated contact geometry:** 8,000 satellites in 100 planes of 80, 53 degree inclination, 550 km, 25 degree mask, HAPS at 35 N, 12 h equinox night, 10 s steps; mean 48 candidate satellites (minimum 44), 9,737 candidate passes averaging 3.5 min.
- **Scheduler:** about 610 handovers per night, serving sessions about 1 min, switching only when another candidate offers 30% more power; a per-step re-selection would cause about 1,700 handovers and lose 39% of the night. Nominal handover dead time is 14% (10 s per handover). Each serving satellite spends about 34 Wh per night, under 1% of a 5 kW array's daily output.
- **Coverage and scale:** continuous coverage emerges near 300-400 satellites; one beam gives 27-35% of the night load and two beams 45-70%. The 8,000-satellite shell serves 20 HAPS at 1.6 kWh each and 44 HAPS at 1.2 kWh.
- **Receiver and pointing:** a roughly 12 m2 (3.5 m across) receiver captures 0.92 of the beam at zenith, a 1 m chord 0.44; dual-band cells cost efficiency (about 55% laser-tuned versus about 25% broadband). 1 microrad pointing error costs about 4% of capture and 2 microrad about 18%.
- **Not modeled:** weather, ground uplink, traffic competing with power, priority classes and HAPS-side tracking; satellites are assumed to have 2 kW surplus. The paper lists kW-class optical output through a 30 cm aperture, power-beam handover, safety, certification and techno-economics as open.

## Key technical points (ZH)

- **主要示例（送达能量为仿真，电池质量为一阶计算）：** 一束从卫星阵列取电 2 kW 的光束（到达机翼约 0.85 kW 光功率）在 12 小时夜间送达 1.9 kWh，占 450 W 负载的 35%，服务卫星为此付出 21 kWh；标称电池质量节省为预留前 2.7 kg、预留后 1.8 kg。
- **效率链（标称）：** 激光器 0.45、路径 0.95、几何捕获 0.86、指向与入射 0.90、光伏 0.30；端到端夜间平均效率 0.09（悲观 0.05，乐观 0.18）。悲观/标称/乐观情形下送达能量为 0.9 / 1.9 / 4.3 kWh。悲观情形下电池质量节省为负（预留前 -1.1 kg）。
- **载波选择：** 5.8 GHz 在 500 km 距离上 10 m 口径对应 2.6 km 光斑；作者倾向 1070 nm 激光，30 cm 望远镜可得到 3-7 m 光斑。
- **接触几何仿真：** 8000 颗卫星、100 个轨道面各 80 颗、倾角 53 度、高度 550 km、25 度仰角掩码，HAPS 位于北纬 35 度，春秋分 12 小时夜间，步长 10 s；平均 48 颗候选卫星（最少 44 颗），共 9737 次候选过境，平均 3.5 分钟。
- **调度器：** 每夜约 610 次切换，服务会话平均约 1 分钟，仅当另一候选提供多 30% 功率时才切换；逐步重选将产生约 1700 次切换并损失 39% 的夜间时长。标称切换死区为 14%（每次切换 10 s）。每颗服务卫星每夜消耗约 34 Wh，不到 5 kW 阵列日发电量的 1%。
- **覆盖与规模：** 连续覆盖在约 300-400 颗卫星时出现；一束光可满足 27-35% 夜间负载，两束为 45-70%。8000 颗卫星的壳层可同时服务 20 个 HAPS（各 1.6 kWh）或 44 个 HAPS（各 1.2 kWh）。
- **接收机与指向：** 约 12 平方米（宽 3.5 m）的接收机在天顶捕获 0.92 的光束，1 m 弦宽仅 0.44；双频段电池损失效率（激光调谐约 55%，宽带约 25%）。1 微弧度指向误差损失约 4% 的捕获，2 微弧度约 18%。
- **未建模：** 天气、地面上行、与功率竞争的业务、优先级类别、HAPS 侧跟踪；假设卫星有 2 kW 富余。论文将通过 30 cm 口径输出 kW 级光功率、功率光束切换、安全、认证与技术经济性列为未决问题。

## Why it matters / what's new (EN)

Most NTN entries in the KB treat LEO satellites and HAPS as communication nodes (an exception is 2026-08-27_arxiv-coordinated-satellite-wireless-power-transfer-iot); this paper asks whether the same LEO shell can also deliver energy to a HAPS, and treats that energy as a scheduled network resource. Only energy-delivery scheduling is evaluated; the data share is fixed at 5%. The nominal result is modest (35% of the night load for one beam, about 70% for two) and the battery-mass saving depends heavily on the receiver. The status is a concept study: first-order calculations plus a contact-geometry and scheduler simulation, with no hardware demonstration of orbit-to-HAPS beaming.

## Why it matters / what's new (ZH)

知识库中的 NTN 条目大多把低轨卫星和 HAPS 视为通信节点（例外如 2026-08-27_arxiv-coordinated-satellite-wireless-power-transfer-iot）；本文则问同一低轨壳层能否也向 HAPS 输送能量，并把该能量作为一种被调度的网络资源。论文只评估了能量输送调度，数据份额固定为 5%。标称结果较为有限（一束光约满足夜间负载的 35%，两束约 70%），电池质量节省高度依赖接收机。当前状态为概念研究：一阶计算加上接触几何与调度器仿真，没有轨道到 HAPS 光束传能的硬件演示。

## Images

None.
