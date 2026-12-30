---
id: 2026-12-30_uwa-hydromag-water-to-air-magnetic
date_published: 2026-12-25
date_found: 2026-12-30
type: academic-paper
technology: underwater
title_en: "HydroMag: Cross-Medium Communication via Piezoelectric Hydrophone's Magnetic Signal"
title_zh: "HydroMag：利用压电水听器磁信号实现跨介质通信"
url: "https://doi.org/10.1109/icpads70961.2026.00154"
source_quality: abstract_only
topics: [cross-medium, water-to-air, magnetic-induction, hydrophone, IoUT, river-trial]
topic_primary: cross-medium-links
topics_secondary: [underwater-nonacoustic]
novelty_score: 4
cover: "assets/2026-12-30_uwa-hydromag-water-to-air-magnetic/cover.png"
cover_kind: screenshot
---

## Summary (EN)
Peichen Zhao, Dan Xia, Hengbin Wang, Liang Liu, Huadong Ma and Xiaolong Zheng (Beijing University of Posts and Telecommunications) present HydroMag at IEEE ICPADS 2026 (Tokyo, 22 to 26 November; added to IEEE Xplore on 25 December). This entry is based on the abstract.

The system reuses one commercial off-the-shelf piezoelectric hydrophone for both underwater acoustic communication and water-to-air magnetic transmission. The authors observe that such hydrophones generate magnetic signals at several resonant frequencies because of high-order vibration modes, and use multiple bands to raise the data rate: multi-band joint chirp encoding with chirp segmentation, a multi-band impedance-matching circuit for a broadband receiving coil, and Top-K adaptive notch filtering against narrowband interference from AM broadcasts.

A prototype evaluated in a real river reached a peak goodput of 149 bps at 5 m and maintained 132 bps at 14 m.

## Summary (ZH)
北京邮电大学 Peichen Zhao、Dan Xia、Hengbin Wang、Liang Liu、Huadong Ma、Xiaolong Zheng 在 IEEE ICPADS 2026（东京，11 月 22–26 日；12 月 25 日收录至 IEEE Xplore）发表 HydroMag。本条目依据摘要撰写。

该系统复用同一个商用压电水听器，既做水下声通信，又做水到空气的磁信号发射。作者观察到，这类水听器因高阶振动模态会在多个谐振频率上产生磁信号，因此采用多频段提升速率：带 chirp 分段的多频段联合 chirp 编码、面向宽带接收线圈的多频段阻抗匹配电路，以及抑制调幅广播窄带干扰的 Top-K 自适应陷波滤波。

原型系统在真实河流环境中测试，5 米处峰值有效吞吐 149 bps，14 米处保持 132 bps。

## Key technical points (EN)
- Link: water-to-air by the hydrophone's magnetic signal, received by a coil; the same transducer also serves underwater acoustic communication.
- Test environment: real river; goodput 149 bps (peak) at 5 m and 132 bps at 14 m.
- Carrier frequencies and depth are not given in the abstract.

## Key technical points (ZH)
- 链路：利用水听器磁信号实现水到空气传输，由线圈接收；同一换能器兼作水下声通信。
- 测试环境：真实河流；5 米处峰值有效吞吐 149 bps，14 米处 132 bps。
- 摘要未给出载波频率与深度。

## Why it matters / what's new (EN)
The authors position it against acoustic reflection loss at the water–air interface, wave-sensitive floating relays, the alignment needs of optical links and the dedicated hardware of conventional magnetic communication: the transmitter is a hydrophone that an underwater node may already carry.

## Why it matters / what's new (ZH)
作者针对的问题是：声信号在水—气界面的反射损耗、浮标中继易受波浪影响、光通信的对准要求，以及传统磁通信需要专用硬件。其发射端是水下节点可能本已搭载的水听器。

## Images
None.
