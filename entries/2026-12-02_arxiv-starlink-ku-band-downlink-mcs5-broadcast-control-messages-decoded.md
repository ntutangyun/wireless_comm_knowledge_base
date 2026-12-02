---
id: 2026-12-02_arxiv-starlink-ku-band-downlink-mcs5-broadcast-control-messages-decoded
date_published: 2026-11-28
date_found: 2026-12-02
type: academic-paper
technology: satellite
title_en: "Decoding Broadcast Control Information in the Starlink Ku-Band Downlink"
title_zh: "解码 Starlink Ku 波段下行链路中的广播控制信息"
url: "https://arxiv.org/abs/2611.38860"
source_quality: full
topics: [Starlink, Ku-band, downlink, control messages, LDPC, resource allocation, passive measurement]
topic_primary: starlink
topics_secondary: [leo-constellations]
novelty_score: 4
---

## Summary (EN)

Haoyan Liu, Yichuan Ma, Haotong Zhao, Chengguang Li and Min Yang (School of Aerospace Science and Technology, Xidian University) analyse the control messages carried by the Starlink Ku-band downlink allocation that uses modulation and coding scheme (MCS) index 5. The work builds on earlier passive measurements of the downlink's frame timing, OFDM parameters, pilots and equalized frames, and uses 1009 publicly available frames from STARLINK-31848 (a University of Texas at Austin dataset of timing- and phase-corrected soft symbols). In every analysed frame the MCS-5 allocation is BPSK with a rate-1/2 LDPC code (2048-bit codewords); after decoding and descrambling, 4062 codewords yield the byte stream analysed.

The decoded allocation starts with an inner header protected by a 24-bit CRC that gives the length of each following service data unit (SDU) and the trailing padding. All 1009 headers passed the CRC, a header-structure length check and an allocation-capacity check; header lengths ranged from 20 to 60 bytes, and the descriptors delimited 3722 SDUs of seven types. The first SDU (type 0x00) matches the dataset's satellite number and contains fields interpreted as satellite position (binary64), velocity (binary32) and a seconds/nanoseconds timestamp. Types 0x01 and 0x03 carry a resource list; for all 1355 list-bearing SDUs the parsed length agrees with the inner-header length descriptor.

## Summary (ZH)

刘浩岩、马一川、赵浩彤、李成刚和杨敏（西安电子科技大学航空航天学院）分析了 Starlink Ku 波段下行链路中使用调制编码方案（MCS）索引 5 的分配所承载的控制消息。该工作建立在此前对下行链路帧时序、OFDM 参数、导频和均衡后帧的被动测量之上，使用了 STARLINK-31848 的 1009 个公开帧（得克萨斯大学奥斯汀分校提供的、已做时序和相位校正的软符号数据集）。在所有分析帧中，MCS-5 分配均为 BPSK 加码率 1/2 的 LDPC 编码（2048 比特码字）；经译码和解扰，4062 个码字构成待分析的字节流。

解码后的分配以受 24 位 CRC 保护的内层头部开始，给出后续各业务数据单元（SDU）的长度及尾部填充。全部 1009 个头部均通过 CRC、头部结构长度校验和分配容量校验；头部长度为 20 至 60 字节，描述符划分出 3722 个共七种类型的 SDU。第一个 SDU（类型 0x00）与数据集中的卫星编号一致，包含被解释为卫星位置（binary64）、速度（binary32）和秒/纳秒时间戳的字段。类型 0x01 和 0x03 携带资源列表；对全部 1355 个含列表的 SDU，解析出的长度均与内层头部的长度描述符一致。

## Key technical points (EN)

- Kinematic check: of 1008 adjacent frame intervals, 992 had positive timestamp increments; the velocity implied by successive decoded positions agreed with the decoded velocity with a maximum error of 1.39 m/s, whereas shifting the field offsets gave no interval below 2 m/s. A coarse and a fine timing field reproduced timestamp increments with a maximum residual of 0.513 ns over 409 frames (after fitting a constant offset on the first 600 frames).
- The first SDU also holds a fixed ground reference point; decoded as WGS 84 ECEF, it lies in the Austin, Texas area, where the dataset was received. The authors state the operational function of this reference point is unknown.
- Resource descriptors are 60 bits: a 12-bit label (provisionally a service identifier), a 2-bit ordinal within a group, and two start/extent pairs forming a two-dimensional rectangle (a 7-bit first-axis start and extent, a 4-bit second-axis start and extent-minus-one). The 1355 lists held 25,637 records in 9663 groups of one to four records; within every group the second-axis intervals partition 16 units with no gap or overlap.
- The authors read the grouping as consistent with the uplink resource map described in a published SpaceX filing on a MAC scheduler (time start, symbol count, frequency start and frequency-resource count per terminal), reading the first axis as time and the second as frequency. They state this is a candidate interpretation: physical units of the axes and the mapping of labels to terminals remain unresolved and need independent uplink observations. Other fields (a 33-bit block after the satellite label, parts of the descriptors) are uninterpreted.

## Key technical points (ZH)

- 运动学检验：在 1008 个相邻帧间隔中，992 个时间戳增量为正；由相继解码位置推得的速度与解码速度的最大误差为 1.39 m/s，而移动字段偏移后没有任何间隔低于 2 m/s。粗、细两个定时字段在 409 帧上复现时间戳增量，最大残差 0.513 ns（常数偏移由前 600 帧拟合）。
- 第一个 SDU 还包含一个固定的地面参考点；按 WGS 84 ECEF 解码，其位于得克萨斯州奥斯汀地区，即数据集的接收地。作者指出该参考点的实际用途未知。
- 资源描述符为 60 比特：12 位标签（暂解释为业务标识）、组内 2 位序号，以及构成二维矩形的两对起点/长度（7 位的第一轴起点与长度，4 位的第二轴起点与长度减一）。1355 个列表共含 25,637 条记录、9663 个组，每组一至四条记录；每组内第二轴区间无间隙、无重叠地划分 16 个单位。
- 作者认为这种分组与 SpaceX 一份公开的 MAC 调度器文件中描述的上行资源图（每终端的起始时间、符号数、起始频率和频率资源数）一致，并将第一轴读作时间、第二轴读作频率。作者明确这只是候选解释：各轴的物理单位及标签与终端的对应关系尚未确定，需要独立的上行观测。其他字段（卫星标签之后的 33 比特、描述符的部分比特）尚未解释。

## Why it matters / what's new (EN)

The earlier KB entry [2026-10-23_arxiv-starlink-downlink-control-field-quasi-cyclic-code-recovery](2026-10-23_arxiv-starlink-downlink-control-field-quasi-cyclic-code-recovery.md) covers recovery of the code on a downlink control field; this letter instead works at the level of the decoded bytes, recovering message boundaries and field semantics (ephemeris, timing, ground reference, resource lists). It is a passive-measurement result on one satellite's public frames; the paper presents the uplink-grant reading as supported by structure and cross-checks, not as confirmed.

## Why it matters / what's new (ZH)

KB 中此前的条目 [2026-10-23_arxiv-starlink-downlink-control-field-quasi-cyclic-code-recovery](2026-10-23_arxiv-starlink-downlink-control-field-quasi-cyclic-code-recovery.md) 讨论的是下行控制字段的编码恢复；本文则在已解码字节层面工作，恢复消息边界和字段语义（星历、定时、地面参考、资源列表）。这是基于单颗卫星公开帧的被动测量结果；论文将上行授权的解读表述为有结构和交叉检验支持，而非已被证实。

## Images

None.
