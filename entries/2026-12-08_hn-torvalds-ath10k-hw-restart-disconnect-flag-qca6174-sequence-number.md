---
id: 2026-12-08_hn-torvalds-ath10k-hw-restart-disconnect-flag-qca6174-sequence-number
date_published: 2026-11-17
date_found: 2026-12-08
type: community-signal
technology: wifi
title_en: "Linux ath10k: one-line change enables station disconnect after a firmware restart on QCA6174 hw3.2, avoiding a stale-sequence-number stall"
title_zh: "Linux ath10k：一行改动使 QCA6174 hw3.2 在固件重启后触发站点断开，避免序列号回退导致的流量中断"
url: "https://github.com/torvalds/linux/commit/13781efe819fdb9a5f5b786f7711214566dde6f0"
source_quality: full
topics: [ath10k, Linux mac80211, firmware restart, MAC sequence number, QCA6174, station disconnect, driver reliability]
topic_primary: wifi7-deployment
topics_secondary: []
novelty_score: 1
cover: "https://opengraph.githubassets.com/8e6dce9acf507840965765a2a77f776fa1e60f2937cca3b04d7c5ffa864a38aa/torvalds/linux/commit/13781efe819fdb9a5f5b786f7711214566dde6f0"
cover_kind: share
---

## Summary (EN)

A commit authored by Linus Torvalds, dated 2026-11-17 (author date in the commit header), changes one line in the Linux ath10k driver: it sets the `hw_restart_disconnect` hardware-parameter flag to true for the QCA6174 hw3.2 entry (previously false). The commit message says he had run the change on his old Dell XPS 13 for most of a month and that, for the first time in the years he has had the laptop, the wireless no longer needs a manual restart every once in a while when the firmware fails. It describes the cause as the firmware restart resetting a Wi-Fi MAC sequence number, so that the AP no longer talks to the machine because the sequence number has jumped to the past; everything looks fine after the restart but no traffic goes through. He adds that he is only repeating the explanation in an earlier commit message and does not know how the ath10k restart works.

The flag acts through two earlier ath10k commits that the message cites: 2c3fc50591ff (2022-03-15, "ath10k: Trigger sta disconnect on hardware restart") and 75bd32f5ce94 (2023-05-26, "wifi: ath10k: Trigger STA disconnect after reconfig complete on hardware restart"). Per those commit messages, when the flag is set the driver asks mac80211 to disconnect the station interface after a hardware restart, because on targets where firmware adds the MAC sequence number the AP would otherwise drop frames until a frame arrives with the sequence number it expects; other targets are unaffected because the flag is not set for them. The 2022 commit lists testing on WCN3990 and QCA6174 hw3.2 (PCI and SDIO) and the 2023 commit on WCN3990. Torvalds writes that he suspects all ath10k cases should set the flag (or the test for it in ath10k_reconfig_complete() should be deleted), but that this is the only hardware he can test, and that someone who knows the driver better should decide.

On 2026-12-07 Phoronix reported the change ("Linus Torvalds Uncovers One-Line Ath10k Linux Driver Fix After Years Of Unreliable WiFi"), saying it is merged for the Linux 7.4 kernel; the Phoronix piece also describes the driver as the Qualcomm Atheros QCA988x / 802.11ac driver, while the commit itself names the QCA6174 hw3.2 entry. The Hacker News submission of the Phoronix article had 12 points and 1 comment when read.

## Summary (ZH)

由 Linus Torvalds 撰写、提交头中作者日期为 2026-11-17 的一个提交，修改了 Linux ath10k 驱动中的一行：将 QCA6174 hw3.2 条目的 `hw_restart_disconnect` 硬件参数标志由 false 改为 true。提交说明称，他在自己那台旧 Dell XPS 13 上运行该改动将近一个月，多年来首次不再需要在固件出故障时偶尔手动重启无线。说明将原因描述为：固件重启会重置 Wi-Fi MAC 序列号，序列号回退到过去，导致 AP 不再与该机器通信；重启后一切看起来正常，但实际没有流量通过。他还补充说，自己只是转述了较早一个提交说明中的解释，并不了解 ath10k 的重启机制。

该标志通过提交说明中引用的两个较早的 ath10k 提交起作用：2c3fc50591ff（2022-03-15，“ath10k: Trigger sta disconnect on hardware restart”）和 75bd32f5ce94（2023-05-26，“wifi: ath10k: Trigger STA disconnect after reconfig complete on hardware restart”）。按这两个提交说明，设置该标志后，驱动会在硬件重启后请求 mac80211 断开站点接口；原因是在由固件添加 MAC 序列号的目标上，AP 会丢弃帧，直到收到带有其预期序列号的帧；其他目标因未设置该标志而不受影响。2022 年的提交列出的测试平台为 WCN3990 与 QCA6174 hw3.2（PCI 与 SDIO），2023 年的提交为 WCN3990。Torvalds 写道，他怀疑所有 ath10k 情形都应设置该标志（或应删除 ath10k_reconfig_complete() 中对该标志的判断），但这是他唯一能测试的硬件，应由更了解驱动的人来决定。

2026-12-07，Phoronix 报道了这一改动（“Linus Torvalds Uncovers One-Line Ath10k Linux Driver Fix After Years Of Unreliable WiFi”），称其已合并进 Linux 7.4 内核；Phoronix 文章同时把该驱动描述为 Qualcomm Atheros QCA988x / 802.11ac 驱动，而提交本身指明的是 QCA6174 hw3.2 条目。该 Phoronix 文章在 Hacker News 上的提交在阅读时为 12 分、1 条评论。

## Key technical points (EN)

- Change: `.hw_restart_disconnect = false` becomes `true` for the QCA6174 hw3.2 entry in `drivers/net/wireless/ath/ath10k/core.c` (1 file, 1 insertion, 1 deletion).
- Failure described in the commit message: after a firmware restart the Wi-Fi MAC sequence number resets and the AP stops talking to the machine because the number has jumped to the past; everything looks fine after the restart but no actual traffic goes through.
- Mechanism of the flag, per the 2022 and 2023 ath10k commit messages: after a hardware restart the driver has mac80211 disconnect the station interface once reconfiguration completes.
- Evidence level: one user's report from one laptop over roughly a month; the author states he has not tested other ath10k hardware and does not know the driver internals.
- Discrepancy between sources: the Phoronix article says QCA988x, the commit names the QCA6174 hw3.2 entry; this entry follows the commit.

## Key technical points (ZH)

- 改动：`drivers/net/wireless/ath/ath10k/core.c` 中 QCA6174 hw3.2 条目的 `.hw_restart_disconnect = false` 改为 `true`（1 个文件，1 行新增、1 行删除）。
- 提交说明描述的故障：固件重启后 Wi-Fi MAC 序列号被重置，序列号回退到过去，AP 不再与该机器通信；重启后一切看似正常，但实际没有流量通过。
- 该标志的机制（据 2022 与 2023 年的 ath10k 提交说明）：硬件重启后，驱动在重新配置完成时让 mac80211 断开站点接口。
- 证据层级：一位用户在一台笔记本上约一个月的使用报告；作者称未测试其他 ath10k 硬件，也不了解驱动内部实现。
- 来源间差异：Phoronix 文章称 QCA988x，提交指明的是 QCA6174 hw3.2 条目；本条以提交为准。

## Why it matters / what's new (EN)

The commit describes one way a client can be left unable to pass traffic after its firmware restarts: according to the commit message, the restart apparently resets the MAC sequence number, so the AP stops talking to the client. The author says he is repeating an earlier commit's explanation, not a diagnosis of his own. The fix is small and covers one hardware entry; the author himself says the right scope is for the driver maintainers to decide. The merge for Linux 7.4 is reported by Phoronix; GitHub lists the commit on the master branch of the torvalds/linux tree, whose Makefile read 7.4.0-rc6 when checked on 2026-12-08.

## Why it matters / what's new (ZH)

该提交描述了客户端固件重启后无法传输流量的一种情形：据提交说明，重启似乎会重置 MAC 序列号，使 AP 不再与该客户端通信。作者称这是转述较早提交的解释，并非他自己的诊断。修复很小，只覆盖一个硬件条目；作者本人表示合适的适用范围应由驱动维护者决定。合并进 Linux 7.4 的说法来自 Phoronix；GitHub 显示该提交位于 torvalds/linux 的 master 分支，2026-12-08 查看时其 Makefile 版本为 7.4.0-rc6。
