---
id: 2026-12-24_arxiv-leo-user-centric-interference-nulling-cox
date_published: 2026-12-20
date_found: 2026-12-24
type: academic-paper
technology: satellite
title_en: "User-Centric Interference Nulling in LEO Satellite Networks: An Orbit-Aware Analysis"
title_zh: "LEO 卫星网络中以用户为中心的干扰置零：考虑轨道结构的分析"
url: "https://arxiv.org/abs/2612.33259"
source_quality: full
topics: [LEO, interference-nulling, Cox-process, stochastic-geometry, Starlink]
topic_primary: leo-constellations
topics_secondary: [starlink]
novelty_score: 3
cover: "https://arxiv.org/html/2612.33259v1/fig1.png"
cover_kind: figure
---

## Summary (EN)

Chang-Sik Choi (KAIST) asks how far a LEO user should send requests asking neighbouring cochannel satellites to place spatial nulls toward it, when each accepted null removes an antenna dimension from that satellite's own transmission and each satellite accepts only a bounded number. Satellites are modelled as a spherical Cox process, that is, random points on random orbits, so users on the same and on other orbits compete for the same null budget.

The paper derives the intra-orbit and inter-orbit request loads, the acceptance probabilities, and approximations for SINR coverage and mean spectral efficiency. With few antennas, nulling lowers spectral efficiency; with more antennas a useful range of request angles opens. At equal mean satellite population, fewer and denser orbits increase the need for protection while reducing the chance of getting it. The paper is submitted to IEEE for possible publication.

## Summary (ZH)

KAIST 的 Chang-Sik Choi 研究：LEO 用户应在多大范围内向邻近同频卫星请求对自己置零。每接受一个置零请求，卫星就少一个用于自身传输的天线自由度，且每颗卫星只接受有限数量的请求。卫星用球面 Cox 过程建模，即随机轨道上的随机点，因此同轨与异轨用户会争用同一置零预算。

论文推导了同轨与异轨请求负载、接受概率，以及 SINR 覆盖和平均频谱效率的近似式。天线少时置零反而降低频谱效率；天线增多后出现有用的请求角范围。在平均卫星总数相同时，轨道更少而更密会同时提高保护需求、降低获得保护的概率。论文已投稿 IEEE。

## Key technical points (EN)

- With a budget of 6 nulls, no nulling is best at 8 antennas; 12, 16 and 32 antennas give gains of about 3%, 7% and 14%.
- At 32 antennas and 16 nulls, mean spectral efficiency rises from 2.69 to 3.25 bit/s/Hz at a cap holding 10 satellites on average, then falls for wider caps.
- When each satellite serves 4 users by zero forcing, nulling toward neighbours no longer helps in the tested cases.
- Cox models fitted to Starlink positions pick a best request angle within one 2 degree grid step of simulations on those positions.
- Assumptions: Rayleigh channels with perfect channel information and users at nadir in the analysis; both are relaxed only in simulation.

## Key technical points (ZH)

- 置零预算为 6 时，8 天线以不置零最优；12、16、32 天线分别获得约 3%、7%、14% 的增益。
- 32 天线、16 个置零时，请求范围平均含 10 颗卫星处的平均频谱效率从 2.69 升至 3.25 bit/s/Hz，范围再大则下降。
- 当每颗卫星以迫零方式服务 4 个用户时，在所测情形中向邻星请求置零不再带来收益。
- 按星链位置拟合的 Cox 模型所选最优请求角，与在实际位置上的仿真相差不超过一个 2° 网格步长。
- 假设：分析中为信道信息完全已知的瑞利信道、用户位于星下点；两者仅在仿真中放宽。

## Why it matters / what's new (EN)

The result says request angle and null budget should follow the antenna count and the number of satellites per orbit, not satellite density alone. A related KB entry treats interference nulling on the uplink side (2026-11-10_arxiv-delay-doppler-sync-distributed-uplink-interference-nulling-leo).

## Why it matters / what's new (ZH)

结论是请求角与置零预算应依据天线数和每轨卫星数确定，而不能只看卫星密度。KB 中另有条目从上行侧处理干扰置零（2026-11-10_arxiv-delay-doppler-sync-distributed-uplink-interference-nulling-leo）。

## Images
![Network geometry and nulling protocol | 网络几何与置零协议](https://arxiv.org/html/2612.33259v1/fig1.png)
![Spectral efficiency for different null budgets with 32 antennas | 32 天线下不同置零预算的频谱效率](https://arxiv.org/html/2612.33259v1/fig5b.png)
