---
id: 2026-12-15_nearlink-huawei-aug-2025-bulletin-ssap-out-of-bounds-read-cves
date_published: 2025-08-05
date_found: 2026-12-15
type: industry-news
technology: nearlink
title_en: "Two out-of-bounds-read CVEs in the SSAP module of the NearLink protocol stack (Huawei August 2025 security bulletin, HarmonyOS 5.1.0)"
title_zh: "星闪协议栈 SSAP 模块的两个越界读取漏洞（华为 2025 年 8 月安全公告，HarmonyOS 5.1.0）"
url: "https://consumer.huawei.com/en/support/bulletin/2025/8/"
source_quality: full
topics: [NearLink, SparkLink, security, CVE, SSAP, HarmonyOS, vulnerability]
topic_primary: nearlink-sle
topics_secondary: [security-privacy]
novelty_score: 2
---

## Summary (EN)
Huawei's "Security Bulletins for HUAWEI Phones/Tablets, August 2025" lists two vulnerabilities in the NearLink protocol stack, CVE-2025-54647 and CVE-2025-54648. Both rows carry the same description, "Out-of-bounds read vulnerability in the SSAP module of the NearLink protocol stack", the same impact statement ("Successful exploitation of this vulnerability may affect availability"), a severity of Medium, and an affected-version entry of HarmonyOS 5.1.0. No other NearLink or SparkLink rows appear in Huawei's phone/tablet bulletins for September 2025 through December 2026, checked month by month.

The US National Vulnerability Database records both CVEs as published on 2025-08-06 with status "Analyzed". Huawei's PSIRT, as secondary source, scores each at CVSS 3.1 base 5.4 (vector AV:A/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:L, with the weakness tagged CWE-125). NVD's own primary score for each is 6.5 (AV:A/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H). The NVD configuration data lists only HarmonyOS 5.1.0 as affected, and the only reference is the Huawei bulletin, tagged as a vendor advisory.

The bulletin lists both CVEs among the HUAWEI patches included in the August 2025 security update (its own page is stamped "Updated on: 2025-08-05"); it does not describe how the flaw is triggered or which devices or accessories are involved, and it states only the module, the weakness class and the availability impact. An English-language TechTimes article of 2026-11-22 on Huawei NearLink earbuds re-cited CVE-2025-54648 from these databases, which is how the item resurfaced.

## Summary (ZH)
华为《HUAWEI 手机/平板安全公告（2025 年 8 月）》列出星闪（NearLink）协议栈的两个漏洞：CVE-2025-54647 与 CVE-2025-54648。两条记录的描述相同——"NearLink 协议栈 SSAP 模块存在越界读取漏洞"（原文为英文），影响说明同为"成功利用该漏洞可能影响可用性"，严重程度为 Medium（中危），受影响版本为 HarmonyOS 5.1.0。经逐月核对，华为手机/平板安全公告 2025 年 9 月至 2026 年 12 月各期，未发现其他涉及 NearLink 或 SparkLink 的条目。

美国国家漏洞数据库（NVD）记录这两个 CVE 均于 2025-08-06 发布，状态为"Analyzed"。华为 PSIRT 作为次要来源给出的 CVSS 3.1 基础分均为 5.4（向量 AV:A/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:L，弱点类型标注为 CWE-125）；NVD 自己的主要评分均为 6.5（AV:A/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H）。NVD 配置数据仅列出 HarmonyOS 5.1.0 受影响，唯一参考链接为华为公告（标记为厂商公告）。

公告将两个 CVE 列入 2025 年 8 月安全更新所含的华为补丁（公告页标注"Updated on: 2025-08-05"）；未说明触发方式及涉及的设备或配件，只给出了模块、弱点类型和可用性影响。2026-11-22 TechTimes 一篇关于华为星闪耳机的英文文章再次引用了 CVE-2025-54648 的数据库记录，该条目由此重新出现。

## Key technical points (EN)
- Two CVEs, CVE-2025-54647 and CVE-2025-54648, with identical descriptions in the Huawei bulletin: out-of-bounds read in the SSAP module of the NearLink protocol stack.
- Impact as stated: "may affect availability". Severity in the bulletin: Medium. Affected version in the bulletin: HarmonyOS 5.1.0.
- NVD: both published 2025-08-06, status Analyzed. Huawei PSIRT (secondary) CVSS 3.1 = 5.4, with C:L/I:N/A:L; NVD (primary) CVSS 3.1 = 6.5, with C:N/I:N/A:H. Both vectors use attack vector Adjacent (AV:A), low complexity, no privileges, no user interaction.
- Weakness class: CWE-125 (Huawei PSIRT entry).
- Month-by-month check of Huawei's phone/tablet bulletins September 2025 to December 2026: no further NearLink or SparkLink rows.

## Key technical points (ZH)
- 两个 CVE：CVE-2025-54647 与 CVE-2025-54648，华为公告中的描述相同：NearLink 协议栈 SSAP 模块的越界读取。
- 公告所述影响："可能影响可用性"；公告中严重程度：Medium；公告中受影响版本：HarmonyOS 5.1.0。
- NVD：两者均发布于 2025-08-06，状态 Analyzed。华为 PSIRT（次要）CVSS 3.1 为 5.4（C:L/I:N/A:L）；NVD（主要）CVSS 3.1 为 6.5（C:N/I:N/A:H）。两个向量均为相邻网络攻击向量（AV:A）、低复杂度、无需权限、无需用户交互。
- 弱点类型：CWE-125（华为 PSIRT 条目）。
- 逐月核对华为手机/平板安全公告 2025 年 9 月至 2026 年 12 月：无其他 NearLink 或 SparkLink 条目。

## Why it matters / what's new (EN)
This is a deliberate backfill (the bulletin is about 16 months old at the date of writing): the KB's NearLink entries contain no vulnerability or CVE coverage (a grep for "vulnerab" and "CVE" across the NearLink entries returned nothing), so this is the first security-advisory record for the stack in the KB. It is a vendor advisory with a database cross-check, not a research paper; it carries no technical detail beyond the module name and weakness class.

## Why it matters / what's new (ZH)
本条为有意的回溯收录（撰写时公告已过约 16 个月）：知识库现有 NearLink 条目中没有漏洞或 CVE 相关内容（对 NearLink 条目检索 "vulnerab" 与 "CVE" 均无结果），因此这是知识库中首条针对该协议栈的安全公告记录（仅就本知识库覆盖范围而言）。它是附带数据库交叉核对的厂商公告，而非研究论文；除模块名称和弱点类型外不含更多技术细节。

## Images
None.
