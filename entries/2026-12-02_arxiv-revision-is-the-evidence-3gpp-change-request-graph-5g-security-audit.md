---
id: 2026-12-02_arxiv-revision-is-the-evidence-3gpp-change-request-graph-5g-security-audit
date_published: 2026-11-29
date_found: 2026-12-02
type: academic-paper
technology: cellular
title_en: "The Revision Is the Evidence: Evolution-Aware Retrieval for Auditing 5G Security Standards"
title_zh: "修订即证据：面向 5G 安全标准审计的演进感知检索"
url: "https://arxiv.org/abs/2611.39386"
source_quality: full
topics: [3GPP, change request, security audit, retrieval, knowledge graph, LLM]
topic_primary: cellular-security
topics_secondary: [cellular-ai]
novelty_score: 3
cover: "https://arxiv.org/html/2611.39386v1/fig1_motivation.png"
cover_kind: figure
---

## Summary (EN)

The paper (Guangyuan Dong, Zidong Yu, Guohao Qi, Zhengqi Feng, Han Yang Alexander Lim, Diqing Xu, Bingchen Liu, Jinxu Zhang, Zhen Tian and Bohan Li; arXiv cs.CR, 39 pages including appendices) treats 3GPP specifications as versioned corpora in which every change is a public Change Request (CR) recording what changed, why, and which clauses it touches. An audit question (which clause version holds at a given date, what a revision touched, which text supports a claim) cannot be answered by retrieval over independent documents, which cannot tell a superseded version from its replacement. The authors build 3GPP-EvoCorp, a corpus of 198,553 parsed CRs (26,932 security-relevant, from 212,406 harvested approved CRs dated 2008 to 2025-06-30) organised into an audited bitemporal Protocol Evolutionary Graph with 351K nodes and 1.04M typed edges, together with three expert-checked benchmarks.

On top of it they propose SpecGuard, which retrieves relevant change records (BM25 plus dense retrieval fused by RRF, reranked by graph connectivity), classifies them with a RoBERTa security gate and eight security-category labels, traverses typed edges in revision order under a snapshot frozen at the query date, and writes an audit in which every claim must cite a CR or clause version (uncited claims are dropped and versions cited as current are checked against the version valid at that date).

Across 39 configurations and four backbones under chronological splits, the paper reports that SpecGuard lifts structural exact match from 0.672 to 0.752 and cuts unsupported claims from 9.4% to 6.2% against the strongest baseline, and that most of the gain transfers to other retrievers through the revision-chain organisation. In a retrospective check on the public sets of the earlier CREEK work, it recovers 12 and explains 11 of 14 weaknesses confirmed in commercial networks.

## Summary (ZH)

论文（Guangyuan Dong、Zidong Yu、Guohao Qi、Zhengqi Feng、Han Yang Alexander Lim、Diqing Xu、Bingchen Liu、Jinxu Zhang、Zhen Tian、Bohan Li；arXiv cs.CR，含附录共 39 页）把 3GPP 规范视为带版本的语料库：每一次修改都是一份公开的变更请求（CR），记录改了什么、为何修改以及涉及哪些条款。诸如“某日期生效的是哪个条款版本”“某次修订改动了什么”“哪段文本支持某项结论”这类审计问题，无法通过对独立文档的检索回答，因为检索分不清被取代的版本与其替代版本。作者构建了 3GPP-EvoCorp：从 212,406 份已批准的 CR（2008 年至 2025-06-30）中解析得到 198,553 份 CR（其中 26,932 份与安全相关），组织成一个经审计的双时态协议演进图（351K 节点、1.04M 条带类型的边），并配有三个经专家核对的基准。

在此基础上提出 SpecGuard：先检索相关变更记录（BM25 与稠密检索经 RRF 融合，再按图连通性重排），用 RoBERTa 安全门和八类安全标签分类，在冻结于查询日期的快照下按修订顺序沿带类型的边遍历，最后撰写审计报告，其中每项结论都必须引用某个 CR 或条款版本（无引用的结论被删除，被引为当前有效的版本要对照该日期有效的版本检查）。

在按时间切分的 39 种配置、4 个骨干模型上，论文报告 SpecGuard 将结构精确匹配率由 0.672 提升到 0.752，并将无依据结论比例由 9.4% 降到 6.2%（相对最强基线），且大部分增益可通过修订链组织方式迁移到其他检索器。在对先前 CREEK 工作公开数据集的回溯检验中，它找回了商用网络中已确认的 14 项弱点中的 12 项，并解释了其中 11 项。

## Key technical points (EN)

- Graph construction: nodes are (specification, clause, Release, version) tuples touched by a CR; edge types include affects, supersedes, evolves_to (next-Release successor), references and semantic_link, plus about 9K LTE-to-5G edges (for example TS 33.401 clause 6.5 to TS 33.501 clause 6.4.5) confirmed by an LLM succession check (60 audited at precision 0.950).
- Security filter: a vocabulary of 412 TS 33-series terms plus adjudication confirmed 26,932 of 31,864 preliminary matches; the paper reports filter recall 0.956 on 800 expert-labelled discards and that 93.0% of 1,270 high-confidence CREEK security CRs are in its set.
- Classification corpus of 34,377 CRs split chronologically (train up to 2021-06-30, test after 2022-06-30); LLM-assisted cover-page parsing used Qwen3-VL-30B (98.3% field accuracy reported).
- Evaluation includes blinded expert judgment against graph-RAG, temporal graph-RAG, telecom RAG and long-context readers, and PEG-derived and expert-written query sets; the paper states that the improvement over learned rerankers is retrieval-side and that token overlap is left nearly unchanged.

## Key technical points (ZH)

- 图的构建：节点为被某个 CR 触及的（规范、条款、Release、版本）元组；边类型包括 affects、supersedes、evolves_to（下一 Release 的后继）、references 和 semantic_link，另有约 9K 条 LTE 到 5G 的边（例如 TS 33.401 第 6.5 节到 TS 33.501 第 6.4.5 节），经 LLM 后继关系检查确认（60 条抽检精度 0.950）。
- 安全过滤：用 412 个 TS 33 系列术语的词表加裁定，从 31,864 个初步匹配项中确认 26,932 个；论文报告在 800 个专家标注的被丢弃项上过滤召回率为 0.956，且 CREEK 的 1,270 份高置信安全 CR 中有 93.0% 在其集合内。
- 分类语料为 34,377 份 CR，按时间切分（训练至 2021-06-30，测试在 2022-06-30 之后）；LLM 辅助的封面页解析使用 Qwen3-VL-30B（报告字段准确率 98.3%）。
- 评估包括与图 RAG、时间图 RAG、电信 RAG 和长上下文读取器的盲评专家判断，以及由演进图派生的和专家撰写的查询集；论文称相对学习式重排器的提升来自检索侧，而词元重叠几乎不变。

## Why it matters / what's new (EN)

According to the paper, existing telecom RAG systems and benchmarks target a single specification state, and earlier CR-level work treats CRs as standalone documents; none models version lineage, Release semantics or revision edges. The contribution here is a resource (corpus, graph, benchmarks) and a version-checked citation rule for security audits of 3GPP specifications. The reported gains come from the authors' own benchmarks and a retrospective check against one earlier dataset; the work audits standards text, not deployed networks.

## Why it matters / what's new (ZH)

按论文所述，现有电信 RAG 系统与基准面向单一规范状态，此前 CR 层面的工作把 CR 视为独立文档，没有一项对版本谱系、Release 语义或修订边建模。本文的贡献是一套资源（语料、图、基准）以及用于 3GPP 规范安全审计的版本校验引用规则。所报告的增益来自作者自己的基准以及对一个先前数据集的回溯检验；该工作审计的是标准文本，而不是已部署的网络。

## Images

None.
