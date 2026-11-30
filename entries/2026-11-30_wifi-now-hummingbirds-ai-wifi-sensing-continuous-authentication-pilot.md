---
id: 2026-11-30_wifi-now-hummingbirds-ai-wifi-sensing-continuous-authentication-pilot
date_published: 2026-11-25
date_found: 2026-11-30
technology: wifi
type: industry-news
title_en: "Hummingbirds AI proposes adding Wi-Fi sensing to its camera-based continuous-authentication software (Wi-Fi NOW Tech Watch)"
title_zh: "Hummingbirds AI 拟在其基于摄像头的持续身份认证软件中加入 Wi-Fi 感知（Wi-Fi NOW Tech Watch）"
url: "https://wifinowglobal.com/resources/continuous-authentication-hummingbirds-ai-combines-wi-fi-sensing-and-computer-vision-to-protect-sensitive-data/"
source_quality: full
topics: [Wi-Fi sensing, continuous authentication, presence detection, computer vision, PC platform]
topic_primary: sensing-csi
topics_secondary: [security-privacy, energy-power-save]
novelty_score: 2
---

## Summary (EN)
This Wi-Fi NOW article (Claus Hetting, 25 November 2026, from an interview with founder and CEO Dr Nima Schei) describes Guacamole, a continuous-authentication product from US-based Hummingbirds AI. Guacamole uses a computer's existing camera and locally executed AI to keep verifying that the person in front of the screen is the authorised user; when that user walks away the screen is obscured, and when the user returns access is restored after facial verification. The delay between departure and obscuring is configurable from three seconds to two minutes, the software can also notify or blur the screen when an unauthorised person looks at it ("shoulder surfing"), and it works with ordinary built-in or external cameras without infrared hardware. Face recognition runs on the device and no photographs or video are retained.

The Wi-Fi part is a proposal, not a shipped feature. Hummingbirds AI, described in the article as an Intel Prestige Partner, has been working with Intel on how Wi-Fi sensing can complement the camera. In the proposed sequence Wi-Fi sensing detects a person approaching the workstation, the camera is activated while the screen content stays protected, local AI verifies identity, and access is restored without manual re-authentication. The article states that Wi-Fi sensing supplies contextual awareness (presence, approach, departure) while the camera remains responsible for identity, and that this could reduce camera-active time and so battery consumption. Schei says the existing software is already lightweight, typically a couple of percentage points of CPU.

Hummingbirds AI has proposed a pilot to quantify the benefit of Wi-Fi assistance. It would compare camera-only and Wi-Fi-assisted authentication on the same PC, measuring camera-active time, false camera activations, the time sensitive information remains visible after the user leaves, and the time to restore verified access. The company is seeking additional PC and chipset partners for the pilot. A standalone version of the software works offline once licensed; a connected enterprise version synchronises facial profiles across workstations and integrates with existing user-management systems. The company is pursuing PC-maker preloads and a subscription model for existing fleets, and Schei expects first OEM products in early 2027.

## Summary (ZH)
这篇 Wi-Fi NOW 文章（Claus Hetting，2026 年 11 月 25 日，基于对创始人兼 CEO Nima Schei 博士的访谈）介绍了美国 Hummingbirds AI 的持续身份认证产品 Guacamole。该软件利用电脑已有的摄像头和本地运行的 AI，持续验证屏幕前的人是否为授权用户；授权用户离开时屏幕被遮蔽，返回后经人脸验证恢复访问。从离开到遮蔽的延迟可在三秒至两分钟之间配置；当未授权者窥视屏幕（“肩窥”）时，软件还可发出通知或模糊屏幕；它可使用普通内置或外接摄像头，无需红外硬件。人脸识别在设备本地运行，不保留照片或视频。

Wi-Fi 部分是一项设想，而非已发布功能。文章称 Hummingbirds AI 是 Intel Prestige Partner，一直与 Intel 探讨 Wi-Fi 感知如何补充摄像头。所设想的流程是：Wi-Fi 感知检测到有人走近工作站，启动摄像头（此时屏幕内容仍受保护），本地 AI 验证身份，随后无需手动重新认证即恢复访问。文章指出，Wi-Fi 感知提供情境感知（在场、靠近、离开），身份仍由摄像头负责，这可能缩短摄像头开启时间并降低电池消耗。Schei 称现有软件已很轻量，通常只占用几个百分点的 CPU。

Hummingbirds AI 提出了一个试点项目来量化 Wi-Fi 辅助的收益：在同一台 PC 上对比仅摄像头与 Wi-Fi 辅助两种认证方式，测量摄像头开启时间、摄像头误激活次数、用户离开后敏感信息仍可见的时间，以及恢复已验证访问所需的时间。公司正在寻找更多 PC 与芯片合作伙伴参与试点。独立版软件在激活授权后可离线运行；联网的企业版可在多台工作站间同步人脸档案，并与现有用户管理系统集成。公司的路径是 PC 厂商预装和面向现有设备群的订阅模式，Schei 预计首批 OEM 产品将于 2027 年初上市。

## Key technical points (EN)
- Product: Guacamole, camera-based continuous authentication with locally executed AI; screen obscured after a configurable 3 s to 2 min after the authorised user leaves; notification or blur on shoulder-surfing; no infrared camera required; no photos or video retained.
- Proposed Wi-Fi-assisted sequence: Wi-Fi sensing detects approach, camera activates, local AI verifies identity, access restored.
- Stated role split: Wi-Fi sensing for presence/approach/departure context, camera for identity.
- Proposed pilot metrics: camera-active time, false camera activations, time information stays visible after departure, time to restore verified access (camera-only versus Wi-Fi-assisted, same PC).
- Deployment: standalone offline version and connected enterprise version with synchronised face profiles; PC OEM preload and subscription routes; first OEM products expected early 2027 per the CEO.

## Key technical points (ZH)
- 产品：Guacamole，基于摄像头、本地执行 AI 的持续身份认证；授权用户离开后在可配置的 3 秒至 2 分钟后遮蔽屏幕；肩窥时通知或模糊；无需红外摄像头；不保留照片或视频。
- 所设想的 Wi-Fi 辅助流程：Wi-Fi 感知检测到靠近，摄像头启动，本地 AI 验证身份，恢复访问。
- 文中所述分工：Wi-Fi 感知提供在场/靠近/离开的情境信息，摄像头负责身份。
- 拟议试点指标：摄像头开启时间、摄像头误激活次数、离开后信息仍可见的时间、恢复已验证访问的时间（同一台 PC 上对比仅摄像头与 Wi-Fi 辅助）。
- 部署：独立离线版与可同步人脸档案的联网企业版；PC OEM 预装与订阅两条路径；CEO 称首批 OEM 产品预计 2027 年初上市。

## Why it matters / what's new (EN)
The article presents continuous authentication as a new use case for Wi-Fi sensing in which presence detection gates a camera-based identity check; Wi-Fi NOW's own assessment is that this is another example of Wi-Fi sensing becoming an embedded feature of everyday computing. No measurements are given: the Wi-Fi-assisted mode is a proposed pilot and the power-saving benefit is stated as a possibility. It is a vendor interview, not a peer-reviewed result.

## Why it matters / what's new (ZH)
文章把持续身份认证作为 Wi-Fi 感知的一种新用例：由在场检测触发基于摄像头的身份核验；Wi-Fi NOW 自己的评价是，这是 Wi-Fi 感知成为日常计算内嵌功能的又一例证。文中没有给出测量数据：Wi-Fi 辅助模式只是拟议的试点，节电收益也仅被表述为一种可能。这是一篇厂商访谈，并非经同行评审的结果。

## Images
![Table graphic from the Wi-Fi NOW article | Wi-Fi NOW 文章中的表格图](https://cdn.wifinowglobal.com/uploads/2026/11/Table-1024x683.png)
