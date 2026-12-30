---
id: 2026-12-30_arxiv-tesseract-ngap-5g-core-fuzzing
date_published: 2026-12-28
date_found: 2026-12-30
type: academic-paper
technology: cellular
title_en: "Well-Formed Enough to Reach, Malformed Enough to Break: Implementation-Aware, Black-Box Fuzzing of 5G Core NGAP Implementations"
title_zh: "TESSERACT：面向 5G 核心网 NGAP 实现的实现感知型黑盒模糊测试"
url: "https://arxiv.org/abs/2612.45682"
source_quality: full
topics: [5G, 5G-Core, NGAP, AMF, fuzzing, CVE]
topic_primary: cellular-security
topics_secondary: []
novelty_score: 4
cover: "https://arxiv.org/html/2612.45682v1/NGAPFuzz.png"
cover_kind: figure
---

## Summary (EN)
G M Tasnim Alam and Omar Chowdhury (Stony Brook University) study how to test the NGAP handling of the 5G core's Access and Mobility Management Function (AMF), the control-plane entry point that base stations talk to over the N2 interface. Their threat model is a base station that has been compromised (or an attacker with equivalent access to the RAN side): because it holds an authorized transport connection, a bug triggered by its messages can affect users served through other base stations too.

The authors argue that a black-box fuzzer has to split its effort between two kinds of input: messages that break the syntax (which a lenient decoder may wrongly accept and pass on) and well-formed messages with contextually wrong field values (which exercise the protocol logic). Their study of five open-source implementations finds that the most productive balance differs from target to target. TESSERACT therefore allocates the test budget across "mutation profiles" and updates the allocation at run time (Thompson sampling), using crashes, violations of assertions derived from the specification, and differences from a reference decoder as feedback.

On Open5GS, OpenAirInterface, Magma, free5GC and SD-Core, the authors report 45 previously unknown bugs: 22 crashes, 9 decoder bugs and 14 protocol violations. They state that all were reported to the developers, 42 have been confirmed, 14 fixed and 26 assigned CVEs. These are the authors' figures; developer confirmations and CVE assignments are reported by the paper and were not checked separately for this entry. The targets are open-source cores; the paper notes that production AMFs are closed-source, and it reports no test of a commercial AMF.

## Summary (ZH)
G M Tasnim Alam 与 Omar Chowdhury（石溪大学）研究如何测试 5G 核心网接入与移动性管理功能（AMF）对 NGAP 的处理。AMF 是控制面入口，基站经 N2 接口与其通信。论文的威胁模型是被攻陷的基站（或在 RAN 侧具有同等权限的攻击者）：由于它持有经授权的传输连接，其消息触发的漏洞也可能影响经由其他基站接入的用户。

作者认为黑盒模糊测试器必须在两类输入之间分配资源：一类是破坏语法的消息（宽松的解码器可能错误地接受并继续传递），另一类是格式正确但字段值与上下文不符的消息（用于测试协议逻辑）。对五个开源实现的研究表明，最有效的配比因目标而异。为此 TESSERACT 把测试预算分配给若干“变异配置”，并在运行中用 Thompson 采样调整分配，反馈信号来自崩溃、由规范推导的断言违例，以及与参考解码器的行为差异。

在 Open5GS、OpenAirInterface、Magma、free5GC 和 SD-Core 上，作者报告发现 45 个此前未知的漏洞：22 个崩溃、9 个解码器缺陷、14 个协议违例。作者称全部已报告给开发者，其中 42 个获确认、14 个已修复、26 个获分配 CVE。以上均为作者给出的数字，开发者确认与 CVE 分配情况以论文所述为准，本条目未另行核实。测试对象为开源核心网；论文指出生产环境的 AMF 是闭源的，未报告对商用 AMF 的测试。

## Key technical points (EN)
- Targets: the AMFs of five open-source 5G cores (Open5GS, OpenAirInterface, Magma, free5GC, SD-Core); UERANSIM is extended as the test executor.
- Mutation profiles combine value, structure and encoding mutations; a custom APER encoder produces encoding-level mutations.
- Across five trials of 32,000 inputs per configuration and target, message mutations found 34 distinct bugs against 25 for the best fixed profile selected separately per target; TESSERACT found more on three targets and matched it on the other two.
- A further 11 bugs came from changing which message was sent and when.
- Per-target totals: SD-Core 17, free5GC 9, OpenAirInterface 9, Magma 7, Open5GS 3.
- Stated scope limits: downlink handling is not tested, seed sequences cover NG Setup, UE registration and PDU session establishment, and only the last message of each input is mutated.

## Key technical points (ZH)
- 测试目标：五个开源 5G 核心网（Open5GS、OpenAirInterface、Magma、free5GC、SD-Core）的 AMF；以扩展的 UERANSIM 作为测试执行器。
- 变异配置由取值、结构、编码三类变异组合而成；作者自研 APER 编码器以实现编码层变异。
- 每个配置与目标各做 5 次、每次 32,000 个输入的试验：消息变异发现 34 个不同漏洞，而按目标分别选取的最优固定配置为 25 个；TESSERACT 在三个目标上更多，另两个持平。
- 另有 11 个漏洞来自改变所发送消息的种类与时机。
- 按实现统计：SD-Core 17、free5GC 9、OpenAirInterface 9、Magma 7、Open5GS 3。
- 作者说明的范围限制：不测试下行处理；种子序列覆盖 NG Setup、UE 注册和 PDU 会话建立；每个输入只变异最后一条消息。

## Why it matters / what's new (EN)
The KB already covers auditing of open-source 5G core code (2026-09-08_arxiv-drishti-5g-core-vulnerability-auditing). This paper approaches the same kind of software from outside, through the N2 interface, without source instrumentation, and argues that the split between malformed and well-formed test input should be chosen per implementation. Operators running these open-source cores can check the upstream projects for fixes.

## Why it matters / what's new (ZH)
本库此前收录过对开源 5G 核心网代码的审计工作（2026-09-08_arxiv-drishti-5g-core-vulnerability-auditing）。本文则从外部经 N2 接口测试同类软件，无需源码插桩，并指出畸形输入与合法输入的配比应按实现分别确定。运行这些开源核心网的部署方可查看上游项目的修复情况。

## Images
![TESSERACT overview (from the paper) | TESSERACT 总体框架（取自论文）](https://arxiv.org/html/2612.45682v1/NGAPFuzz.png)
