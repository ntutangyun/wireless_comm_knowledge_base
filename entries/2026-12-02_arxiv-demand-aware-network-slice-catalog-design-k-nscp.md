---
id: 2026-12-02_arxiv-demand-aware-network-slice-catalog-design-k-nscp
date_published: 2026-11-29
date_found: 2026-12-02
type: academic-paper
technology: cellular
title_en: "Demand-Aware Network Slice Catalog Design"
title_zh: "需求感知的网络切片目录设计"
url: "https://arxiv.org/abs/2611.39619"
source_quality: full
topics: [5G, network slicing, slice template, SLA, MILP, GSMA GST]
topic_primary: network-slicing
topics_secondary: []
novelty_score: 3
---

## Summary (EN)

In network slicing, a user requests a slice by giving SLA requirements (for example latency and bandwidth) in a slice template and is charged a provisioning cost. Because preparing a slice for new requirements spans radio, transport and core domains and delays provisioning, the slice operator can predesign a finite set of validated templates, a network slice catalog, and serve each request with a catalog template that satisfies all its requirements. The paper (Masaki Kobayashi, Akito Suzuki, Ryoichi Kawahara and Masahiro Kobayashi; NTT Network Service Systems Laboratories and Toyo University; submitted to IEEE, per its own notice) addresses how to choose the k templates so that the expected provisioning cost under user demand is minimised, noting that a catalog ignoring demand either serves requests with a far stricter template (excess resources) or not at all (bespoke design and validation at extra cost).

The authors formalise the k-network slice catalog problem (k-NSCP) and solve it exactly. SLA satisfaction is expressed through a dominance relation between templates, and provisioning cost is assumed monotone under dominance. Under the standardised hierarchical slice-management architecture the operator can query the provisioning cost of a template but cannot see the underlying allocation algorithm, so the method treats costs as black-box queries: an iterative algorithm alternates a master mixed-integer linear program (optimising the catalog under an optimistic cost model that bounds unevaluated costs from below by evaluated ones) with a closed-form subproblem that evaluates true costs of the selected templates. The paper states it terminates after finitely many cost evaluations with a catalog within a prescribed optimality tolerance, even when the template space is infinite.

In experiments on tree and ring networks, held-out provisioning cost was reduced by up to 14.39% and 14.54% respectively relative to the strongest clustering-based baseline (L2+Join+MS); the paper reports smaller gains (0.29% and 0.28%) at k = 3.

## Summary (ZH)

在网络切片中，用户通过在切片模板中给出 SLA 要求（如时延和带宽）来申请切片，并被收取供给成本。由于为新要求准备切片涉及无线、传输和核心多个域并会拖慢供给，切片运营者可以预先设计一组有限的、已验证的模板，即网络切片目录，并用满足请求全部要求的目录模板来服务每个请求。论文（Masaki Kobayashi、Akito Suzuki、Ryoichi Kawahara、Masahiro Kobayashi；NTT 网络服务系统研究所、东洋大学；据其自述已提交 IEEE）研究如何选取 k 个模板，使在用户需求下的期望供给成本最小；论文指出，不考虑需求的目录要么只能用严格得多的模板服务请求（资源冗余），要么根本无法服务（需要额外成本的定制设计与验证）。

作者将其形式化为 k 网络切片目录问题（k-NSCP）并给出精确解法。SLA 满足性通过模板间的支配关系表达，并假设供给成本在支配关系下单调。在标准化的分层切片管理架构下，运营者可以查询某个模板的供给成本，但看不到底层资源分配算法，因此该方法把成本视为黑盒查询：迭代算法在主问题（在乐观成本模型下优化目录，用已评估成本为未评估成本给出下界的混合整数线性规划）与闭式子问题（评估所选模板的真实成本）之间交替。论文称，即使模板空间无限，算法也会在有限次成本评估后终止，所得目录处于规定的最优性容差内。

在树形和环形网络上的实验中，相对最强的基于聚类的基线（L2+Join+MS），留出集供给成本最多分别降低 14.39% 和 14.54%；论文报告 k = 3 时增益较小（分别为 0.29% 和 0.28%）。

## Key technical points (EN)

- Problem formulation: k-NSCP minimises expected provisioning cost over k predesigned templates using past user-specified templates as samples (sample-average approximation); requirements stated by the paper are (R1) every served request is assigned a template satisfying all its requested SLA requirements and (R2) a provisioning-cost objective.
- Why not clustering: the paper argues k-means-style template clustering fails R1 (a centroid of 100 and 200 Mbps requests is 150 Mbps, which does not satisfy the 200 Mbps request) and uses a Euclidean objective rather than provisioning cost.
- Context cited: the GSMA Generic Network Slice Template (cited as version 10.0) and its NEST instantiation, and the 3GPP management specifications (TS 28.530, TS 28.531) that illustrate catalog-based provisioning; the paper says catalog-based provisioning is already supported by commercial software.
- Algorithm: master MILP plus closed-form subproblem, relying on cost monotonicity under template dominance; Theorem 1 in the paper gives finite termination with an optimality tolerance.
- Results: tree and ring network instances; larger gains at k = 5 than k = 3; the paper notes mean relative gaps of 26.94%-32.06% on the large instances.

## Key technical points (ZH)

- 问题形式化：k-NSCP 以过去用户指定的模板为样本（样本平均近似），在 k 个预设计模板上最小化期望供给成本；论文给出的要求是（R1）每个被服务请求都被分配到满足其全部 SLA 要求的模板，以及（R2）以供给成本为目标。
- 为何不用聚类：论文指出 k-means 式的模板聚类不满足 R1（100 与 200 Mbps 请求的质心为 150 Mbps，无法满足 200 Mbps 的请求），且使用欧氏目标而非供给成本。
- 引用的背景：GSMA 通用网络切片模板（引用为 10.0 版）及其 NEST 实例化，以及说明基于目录的供给的 3GPP 管理规范（TS 28.530、TS 28.531）；论文称基于目录的供给已被商用软件支持。
- 算法：主问题混合整数线性规划加闭式子问题，依赖模板支配下成本的单调性；论文中的定理 1 给出带最优性容差的有限步终止。
- 结果：树形和环形网络实例；k = 5 的增益大于 k = 3；论文指出大规模实例上的平均相对间隙为 26.94%-32.06%。

## Why it matters / what's new (EN)

The paper's stated gap is that catalog design for slice provisioning has been treated as clustering, which ignores SLA satisfaction and the cost objective; it contributes an exact, black-box-cost method grounded in the standardised hierarchical slice-management interface. Evidence is simulation on synthetic tree and ring topologies with sampled demand, and the paper itself notes that gains shrink at small k and that optimality gaps on large instances remain sizeable.

## Why it matters / what's new (ZH)

论文指出的空白是：切片供给的目录设计此前被当作聚类问题，忽略了 SLA 满足性和成本目标；其贡献是一种基于标准化分层切片管理接口、将成本视为黑盒的精确方法。证据来自在合成树形和环形拓扑上、带采样需求的仿真，论文自己也指出 k 较小时增益缩小，且大规模实例上的最优性间隙仍然较大。

## Images

None.
