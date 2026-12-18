<h1 align="center">
  <a href="https://amesh.dev"><img src="public/assets/logo.png" alt="A.ME" width="56" valign="middle" /></a>&nbsp; A.ME (AgentMesh)
</h1>

<p align="center">
  <a href="https://github.com/amesh-dev/A.ME/stargazers"><img src="https://img.shields.io/github/stars/amesh-dev/A.ME?style=flat&amp;label=%E2%98%85%20Stars&amp;color=F43F5E" alt="GitHub stars" /></a>
  <a href="https://github.com/amesh-dev/A.ME/releases"><img src="https://img.shields.io/github/v/release/amesh-dev/A.ME?style=flat&amp;color=6366F1" alt="Latest release" /></a>
  <a href="https://amesh.dev"><img src="https://img.shields.io/badge/website-amesh.dev-111827?style=flat" alt="Website: amesh.dev" /></a>
  <img src="https://img.shields.io/badge/%E6%9C%AC%E5%9C%B0%E4%BC%98%E5%85%88-%E5%85%8D%E8%B4%B9%20%C2%B7%20%E9%9B%B6API%E5%8A%A0%E4%BB%B7-10B981?style=flat" alt="本地优先、免费、零 API 加价" />
  <img src="https://img.shields.io/badge/%E6%89%8B%E6%9C%BA%E7%AB%AF%202.0-X25519%20E2EE-818CF8?style=flat" alt="手机端 2.0 X25519 端到端加密" />
</p>

<p align="center">
  <sub><a href="README.md">English</a> · <strong>简体中文</strong> · <a href="SECURITY.md">安全与隐私说明</a> · <a href="FAQ.md">常见问题 FAQ</a> · <a href="https://github.com/amesh-dev/A.ME/discussions">讨论区 Discussions</a></sub>
</p>

<h2 align="center">多机编排。随身掌控。</h2>

<p align="center">
  本地优先的<strong>跨机 AI 编程 Agent 控制面</strong>——把 MacBook、常驻 Mac mini、Linux 服务器上的 <strong>Claude Code</strong>、<strong>OpenAI Codex</strong> 与 <strong>Antigravity</strong> 织成一张算力网，搭配<strong>零 VPN 端到端加密手机端 2.0</strong>，复用已有订阅，<strong>零 API 加价</strong>。
</p>

<h3 align="center">
  <a href="https://amesh.dev"><ins>下载 A.ME</ins></a>
  &nbsp;·&nbsp;
  <a href="https://amesh.dev/guide"><ins>快速上手与迁移指南 →</ins></a>
  &nbsp;·&nbsp;
  <a href="https://amesh.dev/changelog"><ins>更新日志</ins></a>
  &nbsp;·&nbsp;
  <a href="FAQ.md"><ins>常见问题</ins></a>
</h3>

<p align="center">
  <a href="https://amesh.dev/#film">
    <img src="public/assets/art/ame-night-shift.gif" alt="A.ME 品牌发布片《夜行算力》：多机 Agent 编排 7×24 小时干活、合盖一键交班、地铁 5G 零 VPN 语音指挥、凌晨 2:14 突发事故 80 秒自动回滚" width="840" />
  </a>
  <br />
  <sub><a href="https://amesh.dev/#film"><strong>▶ 点击前往 amesh.dev/#film 观看完整 68 秒有声发布片（中文 / EN）→</strong></a></sub>
</p>

> [!TIP]
> **告别单机 5 小时限流、旁边 Mac mini 却在吃灰。**
> A.ME 把你手头所有机器织成一张**多机 Agent 编排网，让 Agent 团队 7×24 小时替你干活**——下班合盖一键无损交班、地铁 5G 零 VPN 加密语音派活（本地免费转写）、凌晨 2:14 线上突发事故 80 秒自主回滚，醒来只看一条全绿战报。

---

## 与现有工具的核心差异

单机 Worktree / Tmux 工具解决了“在一台电脑上多开标签页”的问题；A.ME 解决的是重度多 Agent 工程的下一步瓶颈：**跨机算力池化、7×24 常驻 Bot 团队与零 VPN 手机端操控**。

| 能力维度 | 单机多开工具<br/><sub>(tmux / worktree 壳)</sub> | 云端托管 Agent 平台<br/><sub>(云端沙箱)</sub> | **A.ME (AgentMesh)** |
| :--- | :---: | :---: | :---: |
| **多机联合作战**（MacBook + Mac mini + Linux） | ❌ 仅限单机 | ⚠️ 仅云端 | ✅ **原生多机控制面 + 自动发现** |
| **复用已有 CLI 订阅**（`0%` API 加价） | ✅ | ❌ Token / 席位加价 | ✅ **Claude Code + Codex + Antigravity 统一纳管** |
| **跨机实时额度感知 + 任务难度模型分层** | ❌ | ❌ | ✅ **实时监测余量 + fast/standard/hard 动态路由** |
| **零 VPN 手机端 2.0**（星图 / 语音 / 一键审批） | ❌ | ⚠️ 云端明文 | ✅ **自有 Cloudflare 免费 DO 中继 + X25519 E2EE** |
| **7×24 常驻 Bot 与脱离式底座** | ❌ 关窗口即中断 | ⚠️ 按量计费 | ✅ **Cron + `SOUL.md` 热记忆 + 下班一键交班** |
| **Agent 优先零手配上手** | ❌ 手写配置 | ⚠️ 网页表单 | ✅ **把 `/migrate.md` 或 `/relay.md` 直接丢给 Agent** |
| **本地优先代码隐私**（代码不出内网） | ✅ | ❌ 上传源码 | ✅ **100% 本地仓库 · 异地全程 E2EE 密文** |

---

## 系统架构一览

```mermaid
flowchart LR
  subgraph LAN["本地局域网（毫秒直连 · mDNS IP 自愈）"]
    D["A.ME 桌面端 (macOS)<br/>活体神经星图 · 旁路聊天 · 组织审计"] <--> CP["Control Plane (Rust / Axum / SQLite)<br/>额度调度器 · A2A 总线 · Cron 引擎"]
    CP <--> N1["Mac mini（7×24 常驻节点）<br/>Antigravity · Codex · 常驻 Bot 团队"]
    CP <--> N2["MacBook Pro（脱离式本机节点）<br/>隔离 Git Worktree · 一键交班"]
    CP <--> N3["Linux 算力机（无头节点）<br/>Claude Code · cua-driver · Playwright 验收"]
  end

  CP <== "X25519 + Ed25519 端到端加密" ==> CF["自有 Cloudflare Durable Objects<br/>（你的免费套餐 · 中继仅见密文）"]
  CF <== "零 VPN · 5G / 家庭 Wi-Fi" ==> M["手机端 2.0 PWA<br/>实时星图 · 加密语音派活 · 一键审批"]
```

<p align="center">
  <img src="public/assets/art/showcase-swarm.webp" alt="A.ME 活体神经星图，在 Mac mini、MacBook 与 Linux 隔离 Git worktree 中并行编排 AI 编程 Agent" width="920" />
</p>

---

## 核心能力

<table>
<tr>
<td width="48%" valign="middle">

### 活体神经星图 · 隔离并行 Worktree

把复杂需求交给模块 Owner，自动拆分并派发多路子 Worker 在独立 Git Worktree 中并行开发，实时追踪 A2A 协同脉络、审阅 Diff，再统一收口到唯一的串行 Release Gatekeeper 浸泡验收发版——彻底告别分支打架与并发覆盖。

[查看快速上手 →](https://amesh.dev/guide)

</td>
<td width="52%">
  <img src="public/assets/art/showcase-workspace.webp" alt="A.ME 工作台，支持内联 Mermaid 架构图、单测验收徽章与内置 mesh CLI 终端" width="100%" />
</td>
</tr>
<tr>
<td width="48%" valign="middle">

### 实时额度感知 · 高难与子任务模型分层

不再死等单机 5 小时限流。A.ME 实时监测全集群各模型组余量并跨机动态落点：旗舰推理模型留给 Owner 与复杂排障，常规子 Worker 自动走高性价比平衡档并行推进，内置防卡死与限流自动切换看门狗。

[了解五条生产法则 →](https://amesh.dev/guide#rules)

</td>
<td width="52%">
  <img src="public/assets/art/showcase-quota.webp" alt="A.ME 集群工作台实时展示 Mac mini、MacBook Pro 与 Linux 节点的 Antigravity、Codex 与 Claude Code 额度余量" width="100%" />
</td>
</tr>
<tr>
<td width="48%" valign="middle">

### 7×24 常驻 Bot 团队 · 脱离式无损底座

在常驻 Mac mini 或 Linux 主机上运行领域 Owner、发版把关官与运维哨兵，支持 Cron 定时巡检与纯 Markdown 热记忆（`SOUL.md` 与 `memory/`）。更新或关闭桌面端 `A.ME.app` 时，后台脱离式节点保持所有运行中 Agent 零中断。

[查看 Agent 自动迁移协议 →](https://amesh.dev/migrate.md)

</td>
<td width="52%">
  <img src="public/assets/art/card-sidecar.webp" alt="7x24 常驻 Bot 定时巡检与桌面端更新期间零中断的脱离式节点守护" width="100%" />
</td>
</tr>
<tr>
<td width="48%" valign="middle">

### 下班一键交班 · 外部客户端随处调起

离开工位？一键把运行中的上下文、记忆与定时任务无损转交给 Mac mini 彻夜推进，开盖随时无缝收班。也可以在 Antigravity、Claude Code 或 Codex 里直接呼出 `$agentmesh` 经原生 A2A 跨机派活。

[日常高效节奏 →](https://amesh.dev/guide#daily)

</td>
<td width="52%">
  <img src="public/assets/art/card-handoff.webp" alt="MacBook 与 Mac mini 一键无损交班，以及从 Antigravity、Claude Code、Codex 直接发起原生 A2A 协作" width="100%" />
</td>
</tr>
<tr>
<td width="48%" valign="middle">

### 双路无感漫游 · 零 VPN 手机端 2.0（E2EE）

公司局域网走毫秒级直连并支持 mDNS IP 变动自愈；出门切 5G / 家庭网络无缝漫游至你自己的 **Cloudflare Durable Objects 私有中继**（免费套餐即可），全程 **X25519 + Ed25519 端到端加密**。**零 VPN、零 OAuth 配置**——管理员与普通成员均可在桌面端扫码自助绑手机，通勤随时看星图、语音派活、一键批准阻塞单。

[查看私有中继部署协议 →](https://amesh.dev/relay.md)

</td>
<td width="52%">
  <img src="public/assets/art/card-automesh.webp" alt="零配置局域网 mDNS 自动发现、Tailscale 组网与端到端加密双路无感漫游" width="100%" />
</td>
</tr>
</table>

---

## Agent 优先上手（无需手敲配置）

不用翻十几页文档手写 Bot Prompt 或折腾 Cloudflare 配置。直接把下面任意机器可读协议交给 **Claude Code**、**Codex** 或 **Antigravity** 即可：

| 目标 | 发给你的 AI Agent | 自动完成的事 |
| :--- | :--- | :--- |
| **把已有项目迁入 A.ME** | **[`https://amesh.dev/migrate.md`](https://amesh.dev/migrate.md)** | 先只读体检仓库（`AGENTS.md`、测试发布脚本、Issue），输出轻量 / 标准 / 全自治团队方案等你拍板，确认后一键创建常驻 Bot、A2A 路由与 Cron。 |
| **2 分钟搭好私有 Cloudflare 中继** | **[`https://amesh.dev/relay.md`](https://amesh.dev/relay.md)** | 体检 `wrangler`、在你的 Cloudflare 免费套餐部署锁定 `cluster_id` 的 SQLite DO 中继（支持免费 `*.workers.dev` 或自有域名）、双端点探针验收，**零 OAuth 配置**直接连手机端 2.0。 |
| **全站协议索引** | **[`https://amesh.dev/llms.txt`](https://amesh.dev/llms.txt)** | 面向 Agent 的标准能力、安装脚本与发布源目录。 |

---

## 更多开箱即用能力

- **内置免费本地语音转文字（`v1.1.0`）**：桌面端一键启用本地 **SenseVoice / Whisper** 语音识别引擎，手机端 2.0 录制的 16kHz WAV 加密语音在你的主机上离线转写，**零云端语音 API 费用**。
- **7 天只读工作流与组织诊断**：基于真实 GitHub 交付、返工率、A2A 瓶颈与提示词膨胀做减法式诊断——团队健康时不硬凑建议，发现真实瓶颈时支持一键落地修复。
- **成员空间隔离 · Bot 可见性随时可切**：随时在「私有」与「内网可见」之间切换单个 Bot；成员空间彼此隔离并支持独立 Git/`gh` 身份绑定，公共 Bot 照常跨机 A2A 协作。
- **原生电脑操控 &amp; 无头网页验收浏览器**：内置 `cua-driver` MCP（后台操控桌面应用与隔离 Chromium，不抢鼠标焦点）+ 可选无头 **Playwright `browser` MCP**（`--browser`），在 macOS 与无头 Linux 上均支持 DOM/悬停实测、捕获 Console 报错、抓包与截屏验收。
- **旁路只读聊天（Side Chat）**：Agent 正在跑重任务时随时只读询问进度或查记忆文件，不打断当前轮次。
- **普通成员自助绑手机**：不再需要管理员逐个发码——任意成员在桌面端点「手机端」登录后即可自助生成 5 分钟一次性 E2EE 配对二维码。
- **热记忆瘦身护栏**：每个常驻 Bot 维护精简的 `SOUL.md` + `memory/`（严控 ≤ 16 KB），已关单记录定期自动归档，防止上下文膨胀降智。

---

## 支持引擎

直接复用本机已有 CLI 订阅——无需中转 Key，零 Token 加价。

<p>
  <kbd>Claude Code</kbd> &nbsp;
  <kbd>OpenAI Codex CLI</kbd> &nbsp;
  <kbd>Antigravity（Gemini / Claude / GPT）</kbd>
</p>

---

## 安装与平台支持

| 平台 | 目标架构 | 当前状态 | 安装方式 |
| :--- | :--- | :---: | :--- |
| **macOS 桌面端** | Apple Silicon (`arm64`) | ✅ 已发布 | `brew install --cask --no-quarantine amesh-dev/tap/ame` 或 [`.dmg`](https://amesh.dev) |
| **Linux 桌面端** | `x86_64` (`.AppImage` / `.deb`) | ✅ 已发布 | [GitHub Releases (`v1.1.0`)](https://github.com/amesh-dev/A.ME/releases/latest) |
| **无头算力节点 CLI** | macOS (`arm64`)、Linux (`x64` &amp; `arm64`) | ✅ 已发布 | `curl -fsSL https://amesh.dev/install.sh \| sh` |
| **手机端 2.0** | iOS &amp; Android (E2EE PWA) | ✅ 已发布 | 桌面端扫码直连（零 VPN） |
| **Intel Mac / Windows** | `darwin-x64`, `win32-x64` | 🚧 路线图 | 前往 [Roadmap Issue #2](https://github.com/amesh-dev/A.ME/issues/2) 点 👍 催更 |

### 1. 桌面端 — macOS（Apple Silicon）

**方式 A — Homebrew 一行安装（免 Gatekeeper 弹窗）：**

```bash
brew install --cask --no-quarantine amesh-dev/tap/ame
```

**方式 B — 直接下载 DMG 安装包：**

1. 从 **[amesh.dev](https://amesh.dev)** 或 **[GitHub Releases](https://github.com/amesh-dev/A.ME/releases/latest)** 下载 `A.ME-*-arm64.dmg`。
2. 拖入 `/Applications`。
3. 如首次打开遇到 macOS Gatekeeper 提示（Apple 公证流程接入前），在终端执行：
   ```bash
   xattr -dr com.apple.quarantine /Applications/A.ME.app
   ```
4. 首次启动自动拉起本机脱离式节点、同步 `mesh` CLI 并自动安装 `$agentmesh` Skill。

### 2. 无头算力节点

一行安装（自动下载 `mesh` 并做 SHA-256 校验安装 `cua-driver`）：

```bash
curl -fsSL https://amesh.dev/install.sh | sh
```

启动常驻节点（按需启用电脑操控与无头 Playwright 网页验收）：

```bash
mesh node \
  --control ws://<host>:7878/ws/node \
  --token <join-token> \
  --name "worker-01" \
  --computer-use \
  --browser
```

### 3. 私有零 VPN 中继（Cloudflare 免费套餐即可）

```bash
mesh relay deploy --cluster-id <c-32hex>
```

或在 **A.ME 桌面端 → 集群工作台 → 连接与权限 → 异地远程连接** 点击 **「复制给 Agent 部署」**，一键让 Agent 按 [`/relay.md`](https://amesh.dev/relay.md) 自动部署并验通。

---

## 安全与隐私承诺

- **100% 本地代码与订阅**：源码永远留在你的设备；A.ME 直接调用你本机已登录的 `claude`、`codex`、`antigravity` CLI，无云端代理、无 Token 加价。
- **端到端加密异地漫游**：手机端 2.0 流量采用 **X25519 + Ed25519 E2EE**，中继部署在你自己的 Cloudflare 账号下（部署前可通过 `mesh relay export` 完整审查 Worker 源码）。
- **产物可校验**：每个版本在 [`latest.json`](https://amesh.dev/updates/latest.json) 公布 SHA-256 校验值。

完整安全模型与常见问题请查看 **[`SECURITY.md`](SECURITY.md)** 与 **[`FAQ.md`](FAQ.md)**。

---

## 社区、官网与更新源

- 官网与快速上手：**[https://amesh.dev](https://amesh.dev)** · **[https://amesh.dev/guide](https://amesh.dev/guide)**
- 更新清单：[`latest.json`](https://amesh.dev/updates/latest.json) · [`releases.json`](https://amesh.dev/updates/releases.json)
- 配置交流与展示：**[GitHub Discussions](https://github.com/amesh-dev/A.ME/discussions)**
- 问题反馈与建议：**[GitHub Issues](https://github.com/amesh-dev/A.ME/issues)**

如果 A.ME 帮你摆脱了单机限流和 VPN 折腾，欢迎给本仓库点一颗 **⭐ Star** —— 你的支持会直接加速 Linux / Windows 产物、Apple 公证与更多引擎适配！

<p align="center">
  <a href="https://star-history.com/#amesh-dev/A.ME&Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=amesh-dev/A.ME&type=Date&theme=dark" />
      <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=amesh-dev/A.ME&type=Date" />
      <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=amesh-dev/A.ME&type=Date" width="680" />
    </picture>
  </a>
</p>
