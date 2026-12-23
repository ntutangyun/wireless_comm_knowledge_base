---
id: 2026-12-08_arxiv-aquacsi-water-conductivity-phone-commodity-wifi-ap-csi
date_published: 2026-12-04
date_found: 2026-12-08
technology: wifi
type: academic-paper
title_en: "AquaCSI: Water Conductivity from a Phone and a Commodity Wi-Fi Access Point"
title_zh: "AquaCSI：用手机和商用 Wi-Fi 接入点测量水的电导率"
url: "https://arxiv.org/abs/2612.06978"
source_quality: full
topics: [Wi-Fi sensing, CSI, near-field absorption, water quality, TDS, smartphone sensing, ACK CSI, AP-side CSI]
topic_primary: sensing-csi
topics_secondary: []
novelty_score: 4
cover: "https://arxiv.org/html/2612.06978v1/nearfield.png"
cover_kind: figure
---

## Summary (EN)
The paper (Ishtiaque Ahmed Showmik and Kannan Srinivasan, The Ohio State University; arXiv 2612.06978, submitted 4 December 2026, cs.ET) presents AquaCSI, an early-warning screen for ionic contamination of water that estimates total dissolved solids (TDS) from the channel state information (CSI) that a commodity Wi-Fi access point measures on a phone's link. A container of water sits on the phone, in the reactive near field of its antennas, where dissolved ions raise the water's absorption; the authors report that received power in both Wi-Fi bands falls linearly with ionic concentration, as a near-field model with one coupling coefficient per band predicts, and that a full-wave simulation reproduces the measured 2.4 GHz coupling for one placement and water depth. The AP measures the CSI of the phone's link-layer acknowledgements (the host sends the phone 100 small UDP datagrams per second to a closed port), so the phone needs no CSI support.

The paper's central finding is an identifiability limit: one reading cannot determine TDS, because the water also perturbs the phone's radiation pattern and, across placements, this changes the CSI by more than the whole TDS range of interest does (one g/L of TDS changes the received level by 0.3 to 1 dB depending on placement). The authors confirm this with nine placements for every CSI observable and learned regressor they evaluated. Their remedy is reference calibration: a sample and a reference of known TDS are poured in equal volumes into identical containers and placed on the same mark on the phone (reference, sample, reference), and a second reference measures the coupling in place, so that the step converts to TDS in closed form without per-room training, phone calibration or a fixture. Seating checks reject a substituted container or most harmful misplacements, and an error budget requests a repeat reading when a sample lies near a limit.

The prototype uses two enterprise tri-band APs (HPE Aruba Networking AP-755) running experimental firmware, provided by HPE Aruba Networking, that exports per-frame CSI at up to 1 kHz with four receive chains per radio; the reading app runs on a rooted Pixel 5, plus three unmodified phones. Ground truth is a handheld TDS/conductivity/temperature meter (stated as 0-9.99 g/L, +/-2%). The evaluation data (beyond the development data) total 417 captures and 6.9 hours of CSI recorded in a lab, a home, an office and a meeting room; the mean absolute error is 0.33 g/L (0.69 mS/cm) for samples of 1.0 to 7.5 g/L across three rooms (a meeting room, an office and a living room) and repeated sessions (maximum error 1.44 g/L; per-room 0.50, 0.11 and 0.11 g/L; only the meeting room covered the full range, the office samples were 1.5 to 3.0 g/L and the living-room samples 3.5 to 4.2 g/L), with no incorrect screening decision at the 1, 3, 5, 7 and 10 g/L class limits; 73% of sample-limit pairs are decided from one reading, all correctly, and the rest request repeats. With the design frozen on development data the error is 0.40 g/L. The paper's ablation gives 1.83 g/L for one reference with sensitivity frozen from other placements, 3.64 g/L for one reference with transferred sensitivity, 1.99 g/L for a random forest trained at the other two rooms and 2.07 g/L for always predicting the mean TDS. Natural brackish water and seawater are flagged above the 1 g/L freshwater limit (estimate errors +0.04 and -3.7 g/L, stated as 1% and 12% of the meter value); freshwater samples within 0.50 g/L of the low reference need further cycles.

Across four phones at their own transmit power on the AP's home channel (channel 11), the mean absolute error is 0.34 g/L (Pixel 5 0.25, Pixel 7 Pro 0.42, iPhone 13 Pro Max 0.23, iPhone 14 0.45 g/L). Under channel hopping the phones' power control responds to the water: the Pixel 5 at its own power errs by 1.47 g/L against 0.56 g/L with power held, and the iPhone 13 Pro Max reading is refused by the coupling test. The paper states these limitations: the CSI export relies on unreleased vendor firmware; report mode and untrained users remain to be evaluated; natural waters were read indoors and the samples are seawater-based, so inland waters with different composition would change the conductivity-to-TDS factor; a 5 mm lateral container shift passes both seating checks; fill errors of 3 to 19 ml also pass; and a handheld meter is more accurate, the method costing two references, matched containers and a common temperature. The authors state they will release the per-packet CSI and RSSI, ground truth and code, without the AP firmware.

## Summary (ZH)
论文（Ishtiaque Ahmed Showmik 与 Kannan Srinivasan，俄亥俄州立大学；arXiv 2612.06978，2026 年 12 月 4 日提交，cs.ET）提出 AquaCSI，这是一种水体离子污染的早期预警筛查方法：利用商用 Wi-Fi 接入点在手机链路上测得的信道状态信息（CSI）来估计总溶解固体（TDS）。盛水容器放在手机上，处于其天线的电抗近场内，溶解的离子会增大水的吸收；作者报告，两个 Wi-Fi 频段上的接收功率随离子浓度线性下降，与每频段一个耦合系数的近场模型预测一致，且全波仿真复现了某一放置位置和水深下实测的 2.4 GHz 耦合。AP 测量的是手机链路层确认帧（ACK）的 CSI（主机每秒向手机的一个关闭端口发送 100 个小 UDP 数据报），因此手机无需支持 CSI。

论文的核心发现是一个可辨识性极限：单次读数无法确定 TDS，因为水同时扰动手机的辐射方向图，而在不同放置位置之间，这种扰动导致的 CSI 变化超过整个关注的 TDS 范围所引起的变化（1 g/L 的 TDS 使接收电平变化 0.3 至 1 dB，取决于放置位置）。作者用九个放置位置，对其评估的每个 CSI 观测量和学习回归器都验证了这一点。其对策是参考校准：把样品和已知 TDS 的参考液等体积倒入相同容器，并依次放在手机上同一标记处（参考、样品、参考），再用第二种参考液就地测量耦合，使得台阶可以闭式换算为 TDS，无需逐房间训练、手机校准或夹具。就位检查会拒绝被替换的容器或大多数有害的错位，误差预算在样品接近限值时请求重复读数。

原型使用两台企业级三频 AP（HPE Aruba Networking AP-755），运行由 HPE Aruba Networking 提供的实验固件，该固件以最高 1 kHz 导出每帧 CSI，每个无线电有四条接收链；读数应用运行在已 root 的 Pixel 5 上，另有三部未改动的手机。真值来自手持 TDS/电导率/温度计（标称 0–9.99 g/L，±2%）。评估数据（开发数据之外）共 417 次采集、6.9 小时 CSI，记录于实验室、住宅、办公室和会议室；在三个房间（会议室、办公室和客厅）和多次重复会话中，对 1.0 至 7.5 g/L 的样品，平均绝对误差为 0.33 g/L（0.69 mS/cm）（最大误差 1.44 g/L；各房间分别为 0.50、0.11、0.11 g/L；只有会议室覆盖整个范围，办公室样品为 1.5 至 3.0 g/L，客厅样品为 3.5 至 4.2 g/L），在 1、3、5、7、10 g/L 的用水类别限值上无一次错误判定；73% 的样品-限值对由一次读数判定且全部正确，其余请求重复。设计仅按开发数据冻结时误差为 0.40 g/L。论文的消融结果为：仅一份参考液且灵敏度取自其他放置位置时 1.83 g/L，一份参考液且转移灵敏度时 3.64 g/L，在另外两个房间训练的随机森林 1.99 g/L，始终预测平均 TDS 为 2.07 g/L。天然的微咸水和海水被标记为高于 1 g/L 的淡水限值（估计误差分别为 +0.04 和 -3.7 g/L，文中称为计量仪读数的 1% 和 12%）；与低参考液相差在 0.50 g/L 以内的淡水样品需要更多周期。

在 AP 的主信道（11 信道）上，四部手机以各自发射功率运行时，平均绝对误差为 0.34 g/L（Pixel 5 为 0.25，Pixel 7 Pro 为 0.42，iPhone 13 Pro Max 为 0.23，iPhone 14 为 0.45 g/L）。在信道跳变下，手机的功率控制会对水作出响应：Pixel 5 以自身功率运行时误差为 1.47 g/L，功率锁定时为 0.56 g/L，iPhone 13 Pro Max 的读数被耦合检验拒绝。论文自述的局限包括：CSI 导出依赖未发布的厂商固件；报告模式和未经培训的用户尚待评估；天然水在室内读取，样品以海水为基础，成分不同的内陆水会改变电导率到 TDS 的换算系数；容器横向偏移 5 mm 能通过两项就位检查；3 至 19 ml 的装液误差同样能通过；手持计量仪更精确，而本方法需要两份参考液、匹配的容器和相同的温度。作者表示将发布逐包 CSI 与 RSSI、真值和代码，但不含 AP 固件。

## Key technical points (EN)
- Sensing mechanism: a water container on the phone sits in the antennas' reactive near field; ions raise absorption; received power in both bands falls linearly with ionic concentration (near-field model, one coupling coefficient per band). The authors describe this as, to their knowledge, the first measurement of water conductivity through a COTS AP and a commodity smartphone.
- Acquisition without phone CSI: the AP measures the CSI and RSSI of the phone's acknowledgements, elicited by 100 UDP datagrams per second to a closed port; the level per chain is set from RSSI and the CSI serves the seating checks.
- Identifiability limit: no single reading determines TDS at an unseen placement (nine placements, every observable and learned regressor tested); reference calibration (reference, sample, reference on one mark, plus a second reference for the coupling) removes the placement-dependent terms.
- Hardware: two HPE Aruba Networking AP-755 tri-band APs with experimental CSI-export firmware (up to 1 kHz, four receive chains per radio); 20 MHz frames at 2.4 GHz and 80 MHz frames at 5 GHz from a rooted Pixel 5; readings on 2.4 GHz channel 11.
- Accuracy: MAE 0.33 g/L (0.69 mS/cm) over 1.0-7.5 g/L in three rooms (full range in the meeting room only); no incorrect screening decision at class limits of 1, 3, 5, 7 and 10 g/L; 73% of pairs decided from one reading; 0.40 g/L with the design frozen on development data.
- Baselines in the ablation: 1.83 g/L (one reference, frozen sensitivity), 3.64 g/L (one reference, transferred sensitivity), 1.99 g/L (random forest), 2.07 g/L (mean TDS).
- Phones: four models at own transmit power on the home channel, MAE 0.34 g/L; under channel hopping, Pixel 5 own power 1.47 g/L vs 0.56 g/L held; iPhone 13 Pro Max reading refused.
- Robustness as reported: consecutive-capture s.d. is 0.32 dB with a person moving in the room against 0.24 dB without, so movement adds at most 0.22 dB in quadrature; 10 Mb/s background traffic from a second client changes the level no more than successive captures do; near-saturating traffic adds at most 0.37 dB; the common-temperature requirement is explained by a 20 to 60 degC test (+2.3 dB for the 0.25 g/L reference, -2.2 dB for the 9.0 g/L reference).
- Limitations stated: unreleased vendor firmware, indoor tests with seawater-based samples, two references and matched containers needed, small container shifts and fill errors can pass the checks, report mode and untrained users not evaluated.

## Key technical points (ZH)
- 感知机理：手机上的盛水容器位于天线的电抗近场内；离子增大吸收；两个频段上的接收功率随离子浓度线性下降（近场模型，每频段一个耦合系数）。作者称，据其所知这是首次通过商用现成（COTS）AP 和普通智能手机测量水的电导率。
- 无需手机侧 CSI 的采集：AP 测量手机确认帧的 CSI 和 RSSI，这些确认帧由每秒发往关闭端口的 100 个 UDP 数据报触发；每条链的电平由 RSSI 确定，CSI 用于就位检查。
- 可辨识性极限：在未见过的放置位置上，单次读数无法确定 TDS（九个放置位置，测试了每个观测量和学习回归器）；参考校准（同一标记处依次放参考、样品、参考，另加第二种参考液测耦合）可消除与放置相关的项。
- 硬件：两台 HPE Aruba Networking AP-755 三频 AP，运行实验性 CSI 导出固件（最高 1 kHz，每个无线电四条接收链）；已 root 的 Pixel 5 在 2.4 GHz 发送 20 MHz 帧、在 5 GHz 发送 80 MHz 帧；读数使用 2.4 GHz 的 11 信道。
- 精度：三个房间中 1.0–7.5 g/L 的 MAE 为 0.33 g/L（0.69 mS/cm；仅会议室覆盖整个范围）；在 1、3、5、7、10 g/L 的类别限值上无错误判定；73% 的样品-限值对由一次读数判定；设计仅按开发数据冻结时为 0.40 g/L。
- 消融中的基线：1.83 g/L（一份参考液、冻结灵敏度）、3.64 g/L（一份参考液、转移灵敏度）、1.99 g/L（随机森林）、2.07 g/L（平均 TDS）。
- 手机：四种机型在主信道上以自身发射功率运行，MAE 为 0.34 g/L；在信道跳变下，Pixel 5 自身功率为 1.47 g/L，功率锁定为 0.56 g/L；iPhone 13 Pro Max 的读数被拒绝。
- 所报告的鲁棒性：相继采集的标准差在房间内有人走动时为 0.32 dB、无走动时为 0.24 dB，即走动最多以正交方式增加 0.22 dB；第二个客户端 10 Mb/s 的背景流量对电平的改变不超过相继采集之间的变化；近饱和流量最多增加 0.37 dB；相同温度要求由 20 至 60 摄氏度的测试说明（0.25 g/L 参考液 +2.3 dB，9.0 g/L 参考液 -2.2 dB）。
- 自述局限：未发布的厂商固件、以海水为基础样品的室内测试、需要两份参考液和匹配容器、小幅容器偏移和装液误差可通过检查、报告模式和未经培训的用户未评估。

## Why it matters / what's new (EN)
This is a single-group result on a prototype that depends on experimental AP firmware, and the authors present it as an early-warning screen, not a replacement for a meter. For this KB it extends the Wi-Fi sensing bin in a direction the existing entries do not cover: a material-property measurement (liquid conductivity) taken from the AP-side RSSI and CSI of a phone's acknowledgements (the main results use a rooted phone with its transmit power held), with the design driven by an explicitly stated identifiability limit rather than by a learned model. The paper notes that its per-chain CSI and RSSI inputs are what open CSI tools report and what IEEE 802.11bf standardises, but it does not describe an 802.11bf-based implementation; its prototype uses experimental vendor firmware.

## Why it matters / what's new (ZH)
这是单一团队在依赖实验性 AP 固件的原型上取得的结果，作者把它定位为早期预警筛查，而不是计量仪的替代品。对本知识库而言，它把 Wi-Fi 感知主题扩展到现有条目未覆盖的方向：利用 AP 侧对手机确认帧测得的 RSSI 和 CSI 来测量材料属性（液体电导率；主要结果使用发射功率锁定的已 root 手机），其设计由明确陈述的可辨识性极限驱动，而非由学习模型驱动。论文指出，其逐链 CSI 和 RSSI 输入是开放 CSI 工具所报告、并为 IEEE 802.11bf 所标准化的量，但并未描述基于 802.11bf 的实现；其原型使用的是实验性厂商固件。
