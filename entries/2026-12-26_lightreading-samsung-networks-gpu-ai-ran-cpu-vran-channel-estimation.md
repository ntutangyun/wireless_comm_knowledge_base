---
id: 2026-12-26_lightreading-samsung-networks-gpu-ai-ran-cpu-vran-channel-estimation
date_published: 2026-12-09
date_found: 2026-12-26
type: industry-news
technology: cellular
title_en: "Samsung Networks keeps CPUs at the centre of its virtual RAN, with room to add a GPU for heavier channel estimation and prediction"
title_zh: "三星网络业务的虚拟化 RAN 仍以 CPU 为核心，并为更重的信道估计与预测预留 GPU 扩展"
url: "https://www.lightreading.com/5g/samsung-has-found-ai-ran-use-for-nvidia-but-not-like-nokia-s"
source_quality: full
topics: [AI-RAN, vRAN, Samsung, GPU, CPU, channel estimation, FEC, Intel]
topic_primary: cellular-ai
topics_secondary: [open-ran, 5g-nr]
novelty_score: 3
cover: "https://eu-images.contentstack.com/v3/assets/blt23eb5bbc4124baa6/blt13ca5472ee4b9573/679d38c1111c8e773964a104/Samsung_Galaxy_Experience_space.jpg?disable=upscale&width=1200&height=630&fit=crop"
cover_kind: share
---

## Summary (EN)

A Light Reading report by Iain Morris, dated 9 December 2026, describes how Samsung Networks views Nvidia GPUs in the RAN. Alok Shah, its vice president of global marketing and strategy, said that over the next few months there are perhaps cases where an operator will want channel estimation or channel prediction that goes beyond what a CPU can handle. Samsung's architecture can insert a GPU for acceleration then, but he does not expect that to be the majority of use cases.

Samsung's platform is based largely on Intel x86 CPUs. In research it often runs an algorithm on a GPU and then, moving into development, migrates it to a CPU platform through optimisation. The article notes that Samsung's RAN software for Intel chips could not be deployed on Nvidia's without a rewrite for CUDA.

On forward error correction (FEC), a compute-intensive Layer 1 task, Intel's Sapphire Rapids and Granite Rapids CPUs include an integrated accelerator (vRAN Boost). Samsung also claims to have developed a software-based FEC for potential rollout with an AMD product that has more cores; Shah said the higher core count allows comparable performance without the accelerator.

## Summary (ZH)

Light Reading 记者 Iain Morris 2026 年 12 月 9 日的报道介绍了三星网络业务对 RAN 中使用英伟达 GPU 的看法。其全球营销与战略副总裁 Alok Shah 表示，未来几个月里，可能会有运营商希望做超出 CPU 处理能力的信道估计或信道预测。届时三星的架构可插入 GPU 做加速，但他预计这不会是多数场景。

三星的平台主要基于英特尔 x86 CPU。研究阶段它常先在 GPU 上运行算法，进入开发阶段后再经优化迁移到 CPU 平台。文章指出，三星为英特尔芯片编写的 RAN 软件若要部署到英伟达芯片上，需针对 CUDA 重写。

在计算量大的一层任务前向纠错（FEC）方面，英特尔 Sapphire Rapids 和 Granite Rapids CPU 带有集成加速器（vRAN Boost）。三星还称已开发出软件 FEC，可能与一款核数更多的 AMD 产品配合部署；Shah 表示更高的核数可在不用该加速器的情况下达到相当的性能。

## Key technical points (EN)

- GPU role as Samsung describes it: an optional accelerator for some channel estimation and prediction cases.
- Development flow: algorithm on GPU in research, then optimised onto CPU.
- FEC options mentioned: Intel's integrated vRAN Boost, or software FEC on a higher-core-count AMD CPU (Samsung's claim).
- The article reports that Samsung and Ericsson say the same essential software can run on AMD and Arm CPUs, with minor changes for AMD.
- No performance or power measurements are given.

## Key technical points (ZH)

- 三星描述的 GPU 角色：部分信道估计与预测场景的可选加速器。
- 开发流程：研究阶段在 GPU 上跑算法，再优化到 CPU 上。
- 提到的 FEC 选项：英特尔集成的 vRAN Boost，或在更多核的 AMD CPU 上运行软件 FEC（三星的说法）。
- 文章称三星和爱立信表示同一套核心软件可运行在 AMD 和 Arm CPU 上，AMD 只需少量修改。
- 未给出性能或功耗实测数据。

## Why it matters / what's new (EN)

It states Samsung's position on the GPU question in AI-RAN: CPU first, GPU where a model exceeds CPU capability. The article contrasts this with Nokia's GPU-based product design with Nvidia; the comparison and the market judgement are the reporter's.

## Why it matters / what's new (ZH)

文章给出了三星在 AI-RAN 是否用 GPU 问题上的立场：以 CPU 为先，模型超出 CPU 能力处再用 GPU。文章将其与诺基亚和英伟达基于 GPU 的产品路线作对比；该对比及市场判断出自记者本人。

## Images

None.
