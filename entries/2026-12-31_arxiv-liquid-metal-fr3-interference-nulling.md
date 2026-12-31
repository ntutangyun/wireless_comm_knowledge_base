---
id: 2026-12-31_arxiv-liquid-metal-fr3-interference-nulling
date_published: 2026-12-28
date_found: 2026-12-31
type: academic-paper
technology: cellular
title_en: "Liquid-Metal Frequency-Agile Arrays for Interference Nulling in Upper Mid-Band (FR3) Small Cells"
title_zh: "用于中高频段（FR3）小基站干扰置零的液态金属频率捷变阵列"
url: "https://arxiv.org/abs/2612.44435"
source_quality: full
topics: [FR3, liquid-metal, small-cells, interference-nulling, TR-38.901, system-level-simulation]
topic_primary: cellular-massive-mimo
topics_secondary: [6g-vision, cellular-spectrum]
novelty_score: 3
cover: "https://arxiv.org/html/2612.44435v1/paper_fig3.png"
cover_kind: figure
---

## Summary (EN)
Spyros Lavdas, George A. Ropokis and Constantinos B. Papadias (The American College of Greece) study a 4×4 antenna array whose elements are tuned by filling short gaps with liquid metal, so that one control selects the channel and, by detuning some elements, also places a null towards a user of a neighbouring cell. There are no phase shifters, switches or bias networks. The array is designed and simulated in full wave in CST, and its fields drive a 3GPP-based system-level simulation of FR3 hotspot small cells. The paper is a preprint that states it has not been peer reviewed.

Without angular spread, with four and two channels, the liquid-metal nulls raise the SINR of the weakest five percent of users by 2.8 and 2.4 dB, and the authors report this is not due to lower transmit power. A five-bit phase-shifter array run under the same rules gains 2.3 and 1.9 dB. With angular spread, a null designed on the statistics of the spread keeps about 80% of the liquid-metal gain (2.3 and 2.0 dB); there the phase-shifter array is 0.3 dB ahead with four channels (2.6 dB).

The metal needs hundreds of milliseconds to move. In a dynamic study with file traffic, a plan computed once and held serves the weakest users almost as well as ideal instant tracking, and re-planning with load helps only if switching takes less than about 0.1 s with four channels. No measurements of the array exist yet.

## Summary (ZH)
Spyros Lavdas、George A. Ropokis 与 Constantinos B. Papadias（希腊美国学院）研究一种 4×4 天线阵列：通过向短缝隙注入液态金属来调谐单元，同一套控制既选择信道，又可通过让部分单元失谐、对邻小区用户形成零陷。阵列不需要移相器、开关或偏置网络。作者在 CST 中做全波设计与仿真，再将场数据用于基于 3GPP 模型的 FR3 热点小基站系统级仿真。论文为预印本，自述未经同行评审。

不考虑角度扩展时，在四信道与两信道下，液态金属零陷将最弱 5% 用户的 SINR 分别提高 2.8 dB 和 2.4 dB，作者称这并非源于发射功率降低。按相同规则运行的 5 位移相器阵列增益为 2.3 和 1.9 dB。考虑角度扩展时，按扩展统计量设计的零陷保留液态金属约 80% 的增益（2.3 和 2.0 dB）；此时移相器阵列在四信道下领先 0.3 dB（2.6 dB）。

液态金属移动需要数百毫秒。在文件业务的动态研究中，一次算好并保持的方案对最弱用户的服务几乎与理想的瞬时跟踪相当；四信道下，只有当切换时间短于约 0.1 s 时随负载重规划才有益。该阵列尚无实测。

## Key technical points (EN)
- Eight states per element on eight 200 MHz channels between 8.25 and 10.32 GHz; 30 dBm per access point.
- Detuning changes pattern and matching; radiation efficiency of the array is given as 94–95%.
- Static 5th-percentile SINR gain against a graph-based channel plan: 2.8 dB (4 channels) and 2.4 dB (2 channels); 2.2 and 1.9 dB with a shallower limit on null depth.
- With 4 channels, 5th-percentile user throughput falls by 37 to 38% at 0.5 s switching time and 64% at 1 s if the network keeps tracking the load.
- Energy of pumping and control electronics was not quantified, and no system-level energy advantage is claimed.

## Key technical points (ZH)
- 每单元八种状态，八个 200 MHz 信道位于 8.25 至 10.32 GHz；每接入点 30 dBm。
- 失谐同时改变方向图与匹配；阵列辐射效率给为 94%–95%。
- 相对基于图的信道规划，静态第 5 百分位 SINR 增益：4 信道 2.8 dB，2 信道 2.4 dB；零陷深度限制更浅时为 2.2 与 1.9 dB。
- 4 信道下若持续跟踪负载，切换时间 0.5 s 时第 5 百分位用户吞吐下降 37%–38%，1 s 时下降 64%。
- 泵送与控制电路能耗未量化，作者不主张系统级能效优势。

## Why it matters / what's new (EN)
The same group's liquid-metal reflecting-surface study (entry 2026-12-29_arxiv-liquid-metal-ris-3gpp-system-level) looked at passive panels for coverage holes. This paper puts the liquid metal in the access-point array itself and asks whether its slow switching matters; for stationary users and the traffic studied, the authors answer that set-and-hold is sufficient.

## Why it matters / what's new (ZH)
同一团队此前的液态金属智能超表面研究（条目 2026-12-29_arxiv-liquid-metal-ris-3gpp-system-level）关注用无源面板覆盖盲区。本文把液态金属用在接入点阵列本身，并追问慢切换是否重要；作者的回答是：对静止用户和所研究的业务，“设定后保持”已足够。

## Images
![Array pattern of one access point, uniform state against a nulling state | 单个接入点的阵列方向图：统一状态与置零状态对比](https://arxiv.org/html/2612.44435v1/paper_fig3.png)
![Realised gain of each state on each channel | 各状态在各信道上的实现增益](https://arxiv.org/html/2612.44435v1/paper_fig2.png)
