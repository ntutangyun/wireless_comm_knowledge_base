---
id: 2026-12-25_arxiv-geometry-first-csi-pretraining-cross-env
date_published: 2026-12-24
date_found: 2026-12-25
type: academic-paper
technology: wifi
title_en: "Geometry-First Pretraining: Distilling Environment-Invariant Skeleton Structure into Lightweight Convolutional WiFi CSI Encoders for Cross-Environment Activity Recognition"
title_zh: "几何优先预训练：把跨环境不变的人体骨架结构蒸馏进轻量卷积 Wi-Fi CSI 编码器，用于跨环境动作识别"
url: "https://arxiv.org/abs/2612.41064"
source_quality: full
topics: [WiFi-sensing, CSI, activity-recognition, knowledge-distillation, few-shot, MM-Fi]
topic_primary: sensing-csi
topics_secondary: [ai-for-wifi]
novelty_score: 2
cover: "assets/2026-12-25_arxiv-geometry-first-csi-pretraining-cross-env/cover.png"
cover_kind: screenshot
---

## Summary (EN)

Lei Wang (Dianchi College, arXiv 24 December 2026) studies why Wi-Fi CSI activity recognition fails in an unseen environment, using the public MM-Fi dataset (27 activity categories, four environments, 40 subjects) with leave-one-environment-out testing. The strongest CSI pipeline in the paper scores 0.9386 within-domain and 0.2471 on the held-out environment, while ground-truth skeleton descriptors score 0.9973 and an mmWave radar pipeline 0.5185 under the same folds. The author concludes that the failure sits in the CSI observation layer.

The method pretrains a small convolutional CSI encoder on the source environments to regress a 119-dimensional pelvis-relative skeleton descriptor (joint positions, spread and velocities), using no class labels. The encoder is then frozen, and a logistic-regression head is fitted on K labelled samples per class from the target environment.

At K=10, over five encoder seeds, the pretrained encoder reaches 0.419 against 0.339 for the same architecture trained with class labels, a gain of 8.07 percentage points. That figure applies when the target-room subjects also appear in the pretraining data; with disjoint subjects the accuracies are 0.211 and 0.184. Without any target labels the distilled encoder does not help (0.166 against 0.175).

The gain depends on the encoder family. On a stronger ResNet2D student the same recipe loses 2.26 points, and on a Transformer backbone the result is inconclusive. The author also notes that the supervised control was not tuned separately and may be under-trained, that results come from one benchmark, and that the four environments are layout changes within one laboratory floorplan.

## Summary (ZH)

Lei Wang（滇池学院，arXiv 2026 年 12 月 24 日）利用公开数据集 MM-Fi（27 类动作、4 个环境、40 名受试者），以“留一环境”测试研究 Wi-Fi CSI 动作识别在未见环境中失效的原因。文中最强的 CSI 流水线域内准确率为 0.9386，在留出环境上仅 0.2471；同样划分下，真值骨架描述子为 0.9973，毫米波雷达流水线为 0.5185。作者据此认为失效发生在 CSI 观测层。

方法是在源环境上预训练一个小型卷积 CSI 编码器，使其回归 119 维、以骨盆为参照的骨架描述子（关节位置、离散度和速度），该阶段不使用类别标签。随后冻结编码器，用目标环境中每类 K 个带标签样本拟合一个逻辑回归分类头。

K=10、五个编码器随机种子下，该编码器达到 0.419，同结构的类别标签监督训练为 0.339，提升 8.07 个百分点。该数字的前提是目标房间的受试者也出现在预训练数据中；受试者不相交时两者分别为 0.211 和 0.184。没有任何目标标签时，蒸馏编码器没有帮助（0.166 对 0.175）。

增益取决于编码器类型。在更强的 ResNet2D 学生网络上，同一做法反而低 2.26 个百分点；在 Transformer 主干上结果不确定。作者还指出：监督对照组未单独调参、可能训练不足；结果只来自一个基准数据集；四个环境只是同一实验室平面内的布局变化。

## Key technical points (EN)

- Pretraining target: 51 position, 51 spread and 17 velocity values per segment, relative to the pelvis; MSE regression, head discarded afterwards.
- At K=20 and K=40 the single 256-d distilled encoder exceeds a five-backbone supervised ensemble by 1.99 and 4.36 points; at K=10 it trails by 0.38 points, and the paper does not claim equivalence.
- Five stacked distilled encoders reach 0.4860 at K=10, against 0.4519 for an eleven-member supervised pool.
- Shuffling the skeleton targets across samples lowers K=10 accuracy to 0.2889, below the supervised control.
- The target-room skeleton is not needed at deployment; skeleton annotation is needed for pretraining.
- All evaluation is offline on a released dataset.

## Key technical points (ZH)

- 预训练目标：每个片段相对骨盆的 51 维位置、51 维离散度和 17 维速度；MSE 回归，之后丢弃回归头。
- K=20 和 K=40 时，单个 256 维蒸馏编码器比五主干监督集成高 1.99 和 4.36 个百分点；K=10 时低 0.38 个百分点，论文不声称二者等效。
- 五个蒸馏编码器堆叠在 K=10 达 0.4860，十一成员监督池为 0.4519。
- 把骨架目标在样本间打乱后，K=10 准确率降到 0.2889，低于监督对照。
- 部署时不需要目标房间的骨架；预训练需要骨架标注。
- 全部评估均在公开数据集上离线完成。

## Why it matters / what's new (EN)

The paper reports both where its recipe helps and where it fails: a few-label gain for lightweight convolutional encoders, no zero-label gain, and a reversal on the stronger ResNet2D family, which the author's four-point scan links to encoder family rather than model size. It advises validating the recipe on the intended student architecture first.

## Why it matters / what's new (ZH)

论文同时报告了该做法有效与失效的范围：轻量卷积编码器在少量标签下有增益，零标签下无增益，换成更强的 ResNet2D 系列则反向；作者的四点扫描显示这与编码器类型有关，而非模型大小。作者建议先在拟部署的学生网络结构上验证。

## Images

None.
