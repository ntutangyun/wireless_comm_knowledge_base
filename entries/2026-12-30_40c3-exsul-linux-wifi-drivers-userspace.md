---
id: 2026-12-30_40c3-exsul-linux-wifi-drivers-userspace
date_published: 2026-12-27
date_found: 2026-12-30
type: industry-news
technology: wifi
title_en: "40C3 talk: Exsul runs unmodified Linux Wi-Fi driver modules, including Realtek Wi-Fi 7 USB, as userspace processes for debugging and fuzzing"
title_zh: "40C3 演讲：Exsul 将未经修改的 Linux Wi-Fi 驱动模块（含 Realtek Wi-Fi 7 USB）作为用户态进程运行，用于调试与模糊测试"
url: "https://media.ccc.de/v/40c3-2663-the-kernel-is-optional-running-wi-fi-drivers-in-userspace"
source_quality: full
topics: [Exsul, rtw89, mt76, Realtek, Linux driver, fuzzing, firmware research, open-source]
topic_primary: security-privacy
topics_secondary: []
novelty_score: 3
cover: "https://static.media.ccc.de/media/congress/2026/2663-c441969b-a2cf-5dca-943e-acc8c7b527b6_preview.jpg"
cover_kind: share
---

## Summary (EN)
In a 40C3 talk on 27 December 2026, "The Kernel is Optional: Running Wi-Fi Drivers in Userspace", Edoardo Mantovani presented Exsul, an open-source (BSD 3-Clause) framework that loads Linux kernel modules (`.ko` files) and runs them as ordinary userspace processes. The main target of the talk is the Realtek RTL8922AU, a Wi-Fi 7 USB chipset supported by the `rtw89` driver family; Wi-Fi 6/6E devices are also supported.

Exsul reproduces the kernel's module loading (section layout, x86-64 relocations, symbol resolution, static calls) and reimplements the kernel services the driver calls, such as workqueues, waitqueues, memory management, firmware loading and the cfg80211/mac80211 interfaces, with libusb carrying the USB traffic. The speaker puts the number of reimplemented kernel functions at almost 900. Because Linux has no stable internal ABI, Exsul rewrites structure accesses into runtime look-ups and takes the offsets from each module's DWARF debugging data; for modules without it, it uses a table built from Ubuntu debug packages that the speaker says covers kernels 5.15 to 7.3.0.

The talk shows Wi-Fi scanning and monitor mode (the abstract also lists access-point mode), capture of I/Q samples, merging the loaded modules into a standalone executable, sending C code over a socket to instrument the running driver, and a Windows build. The stated main purpose is fuzzing the driver-to-firmware interface without risking a kernel crash; the fuzzer itself was not presented. The project's README calls the tool experimental and not a drop-in replacement for the Linux kernel.

## Summary (ZH)
2026 年 12 月 27 日，Edoardo Mantovani 在 40C3 作题为 “The Kernel is Optional: Running Wi-Fi Drivers in Userspace” 的演讲，介绍开源（BSD 3-Clause）框架 Exsul：它加载 Linux 内核模块（`.ko` 文件），让其作为普通用户态进程运行。演讲的主要对象是 Realtek RTL8922AU，这是一款由 `rtw89` 驱动系列支持的 Wi-Fi 7 USB 芯片；Wi-Fi 6/6E 设备同样支持。

Exsul 复现内核的模块加载过程（段布局、x86-64 重定位、符号解析、static call），并重新实现驱动调用的内核服务，例如工作队列、等待队列、内存管理、固件加载以及 cfg80211/mac80211 接口，USB 传输由 libusb 承担。演讲者称已重新实现近 900 个内核函数。由于 Linux 没有稳定的内核内部 ABI，Exsul 把对结构体的访问改写为运行时查表，偏移量取自各模块的 DWARF 调试信息；对不含调试信息的模块，则使用从 Ubuntu 调试包生成的对照表，演讲者称其覆盖 5.15 至 7.3.0 内核。

演讲展示了 Wi-Fi 扫描与监听模式（摘要还列出接入点模式）、I/Q 样本采集、把已加载模块合并为独立可执行文件、通过套接字发送 C 代码对运行中的驱动插桩，以及 Windows 版本。其声明的主要用途是在不导致内核崩溃的前提下对驱动与固件间接口做模糊测试；模糊测试器本身未在演讲中展示。项目 README 称该工具仍属实验性质，不能直接替代 Linux 内核。

## Key technical points (EN)
- Both SoftMAC drivers (mac80211) and FullMAC drivers (cfg80211) are handled; `rtw89` is SoftMAC, so layer-2 handling had to be implemented in Exsul.
- The README lists `rtw89` and `mt76` as the tested driver families, and says MediaTek Wi-Fi support is not yet full; USB Bluetooth drivers have been run since version 2.7.0.
- I/Q capture uses a feature the mainline driver does not implement, which the speaker took from Realtek's out-of-tree driver; he says each capture covers only a few milliseconds before it has to be requested again.
- The speaker says spinlocks are left as empty functions and mutexes and workqueues are built on pthreads.
- Planned work: PCIe devices, ARM and MIPS, a browser version (WebUSB and WebAssembly) and runtime firmware modification.

## Key technical points (ZH)
- 同时支持 SoftMAC 驱动（mac80211）和 FullMAC 驱动（cfg80211）；`rtw89` 属于 SoftMAC，因此二层处理需在 Exsul 中实现。
- README 列出的已测试驱动系列为 `rtw89` 和 `mt76`，并说明对联发科 Wi-Fi 的支持尚不完整；自 2.7.0 版起可运行 USB 蓝牙驱动。
- I/Q 采集使用了主线驱动未实现的功能，演讲者取自 Realtek 的树外驱动；他称每次采集只覆盖几毫秒，之后需重新发起。
- 演讲者称自旋锁实现为空函数，互斥锁和工作队列基于 pthread。
- 计划中的工作：PCIe 设备、ARM 与 MIPS、浏览器版本（WebUSB 与 WebAssembly）以及运行时固件修改。

## Why it matters / what's new (EN)
Running a production Wi-Fi driver outside the kernel lets ordinary debuggers, sanitizers and coverage-guided fuzzers be applied to it, which is the use the speaker proposes for security research on the driver and firmware boundary. The talk does not report any vulnerability found with the tool.

## Why it matters / what's new (ZH)
把量产 Wi-Fi 驱动移出内核后，可以直接用常规调试器、内存检测工具和覆盖率引导的模糊测试器对其分析，这正是演讲者提出的驱动与固件边界安全研究用途。演讲未报告用该工具发现的任何漏洞。

## Images
![A slide from the 40C3 recording on the structure-offset database | 40C3 录像中关于结构体偏移数据库的幻灯片](https://static.media.ccc.de/media/congress/2026/2663-c441969b-a2cf-5dca-943e-acc8c7b527b6_preview.jpg)
