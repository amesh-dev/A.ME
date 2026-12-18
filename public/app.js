(() => {
  const COMMUNITY_LINKS = { x: "", discord: "" };
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const dict = {
    en: {
      navControlPlane: "Control Plane",
      navInside: "Capabilities",
      navProof: "Autonomy",
      navGuide: "Quickstart",
      navCli: "CLI & Deploy",
      navChangelog: "Changelog",
      navDownload: "Download",
      navStar: "Star",
      heroTitle: 'Orchestrate Everything.<br /><em class="accent-shimmer">Command Anywhere.</em>',
      heroSub: "Unite Antigravity, Codex & Claude Code across your machines — live from desktop to pocket.",
      heroCta: "Download for macOS",
      heroTrust: "Local-first · BYO subscriptions · Zero-VPN E2EE",
      heroScroll: "A look inside",
      heroWatchFilm: "▶ Watch 68s film",
      heroMigrateLink: "Migrate existing repo →",
      heroGithub: "★ Star on GitHub ↗",
      filmEyebrow: "LAUNCH FILM · 68S",
      filmTitle: "The Night Shift. <em>24/7 agent orchestration.</em>",
      filmChromeTitle: "A.ME · The Night Shift (18:28 → 08:00 AM)",
      filmBadge: "24/7 Multi-Machine Orchestration",
      stageTitle: "One live graph. <em>Desk to pocket.</em>",
      stageTab0: "Neural Graph",
      stageTab1: "Mobile 2.0",
      stageTab2: "Roaming",
      stageLiveMeta: "3 nodes · 6/30 slots",
      swarmHintAuto: "Auto-pulsing · click any node",
      swarmHintPaused: "Paused · click any node",
      swarmHintLocked: "Inspecting:",
      svgOps: "Ops Bot",
      svgGateSub: "Release Lock",
      svgMobile: "Mobile",
      traceAutoLabel: "Auto-focus spotlight",
      tracePause: "Pause",
      traceResume: "Resume",
      mobTag: "X25519 + Ed25519 · Zero-knowledge relay",
      mobTitle: "Scan once. Your cluster in your pocket.",
      mobSub: "Sign in on desktop to mint your QR — members self-pair too. Monitor graphs, send encrypted voice prompts, and unblock approvals anywhere.",
      mobChip1: "Encrypted Voice",
      mobChip2: "Offline E2EE Push",
      mobChip3: "3-Step Quick Spawn",
      phoneAskTitle: "Needs Decision · #2874",
      phoneAskJustNow: "just now",
      phoneAskBody: "Allow adding <code>handlers.go</code> to hotfix allowlist?",
      phoneApproveBtn: "Approve",
      phoneReplyBtn: "Reply",
      phoneApproved: "✓ Approved via E2EE · Mac mini resumed",
      phoneVoiceHint: "Hold to speak to Owner…",
      phoneNavMesh: "Mesh",
      phoneNavTasks: "Tasks · 1",
      phoneNavCompute: "Compute",
      phoneNavAuto: "Auto",
      roamTitle: "Direct on LAN. Encrypted on the road.",
      roamSub: "Toggle networks to see zero-VPN dual-path roaming and LAN IP auto-heal.",
      roamLanBtn: "Office LAN",
      roamRelayBtn: "Remote E2EE",
      roamClient: "Desktop / Phone",
      roamHost: "Always-on Mac mini",
      roamHostSub: "20 slots · 24/7",
      roamLanIp: "192.168.5.163",
      roamRelayIp: "5G / Home Wi-Fi",
      roamLanLatency: "2ms · LAN Direct",
      roamRelayLatency: "26ms · E2EE Relay",
      roamLanProto: "mDNS auto-discovery · IP drift auto-heal",
      roamRelayProto: "X25519 end-to-end encrypted · Cloudflare DO",
      insideTitle: "Six upgrades. <em>Ready out of the box.</em>",
      c1Title: "Live Neural Swarm Graph",
      c1Body: "Dispatch and A2A links pulse in real time; click any node to trace its full lineage.",
      c2Title: "Encrypted Pocket Deck",
      c2Body: "Voice prompts, 1-tap approvals, and offline encrypted push with zero plaintext on relay.",
      c3Title: "Dual-Path Roaming",
      c3Body: "BYO Cloudflare DO relay eliminates VPNs and auto-heals LAN IP changes seamlessly.",
      c4Title: "Quota & Tier Routing",
      c4Body: "Hard tasks hit flagship models; parallel workers take fast tiers with stall watchdogs.",
      c5TagPriv: "Private",
      c5TagLan: "LAN Visible",
      c5Title: "Isolated Spaces · Self-Pair",
      c5Body: "Flip bot visibility anytime; regular members scan and manage their own phones.",
      c6Title: "1-Click Shift Handoff",
      c6Body: "Close your lid and hand off live sessions to an always-on host, or invoke over native A2A.",
      proofTitle: "Not just parallel. <em>Self-evolving.</em>",
      proofTab0: "80s Auto-Rollback",
      proofTab1: "7-Day Org Audit",
      proofLogMeta: "● Real production slice · 0 human prompts",
      proofReplay: "↻ Replay 80s loop",
      ps1Title: "Shipped PR #1598",
      ps1Body: "Fixed query 500 and notified ops watchdog over A2A.",
      ps2Title: "Caught 105× 500 → Rolled back",
      ps2Body: "Detected stale deploy overwrite and atomically restored #1598 in 80s.",
      ps3Title: "0 errors · Loop closed",
      ps3Body: "Confirmed clean steady-state and pushed summary to mobile.",
      auditMeta: "● 7-day read-only audit · GitHub + A2A telemetry",
      auditZeroEdit: "0 code edits",
      waKpiClose: "Median issue close",
      waKpiFirstPass: "First-pass PR rate",
      waKpiBlindspot: "Top blind spot",
      waBlindspotVal: "Unlocked deploy",
      waKpiAction: "1-click fix",
      waActAdd: "+ ADD ROLE",
      waProp1Title: "Add Release & E2E Gatekeeper",
      waProp1Desc: "Enforce serialized deploy locks and 10m soak checks before promotion.",
      waBtnAdd: "Apply in 1 Click",
      waBtnDone: "✓ Resident Bot Created",
      compEyebrow: "DEPLOY IN SECONDS",
      compTitle: "Start on one Mac.<br /><em>Scale everywhere.</em>",
      compLead: "macOS desktop out of the box. Pair Mac mini, Linux hosts, and BYO Cloudflare relay in one line.",
      dlDmgCta: "Download for macOS (Apple Silicon)",
      dlZip: "Archive (.zip)",
      dlGuideLink: "Quickstart & Migration →",
      dlChangelog: "Changelog →",
      dlStar: "★ Star on GitHub",
      dlFeedback: "Issues ↗",
      dlLinuxLabel: "Linux / headless node CLI",
      dlVerifyToggle: "First-launch Gatekeeper command & SHA-256",
      closeEyebrow: "BUILT FOR PARALLEL ENGINEERING",
      closeTitle: 'Your next build starts <em class="accent-shimmer">with A.ME.</em>',
      footerIssues: "Issues ↗",
      copy: "Copy",
      copied: "Copied",
      clEyebrow: "RELEASE HISTORY",
      clTitle: "Every release. <em>Every improvement.</em>",
      clLoading: "Loading releases…",
      clEmpty: "No releases published yet.",
      gdEyebrow: "QUICKSTART & PROJECT MIGRATION",
      gdTitle: 'Move your repo onto A.ME.<br /><em class="accent-shimmer">Let your agent do the wiring.</em>',
      gdLead: "Skip manual bot setup. Hand our machine-readable protocol to Antigravity, Claude Code, or Codex — it audits your repo, proposes your org, and deploys after you approve.",
      gdHeroCta: "Copy Migration Prompt",
      gdRawSpec: "View /migrate.md ↗",
      gdRawRelaySpec: "View /relay.md ↗",
      gdS1Eyebrow: "BASE TOPOLOGY · 3 MIN",
      gdS1Title: "Start on one Mac. <em>Assign roles as you grow.</em>",
      gdNodeOpen: "OPEN SCHEDULING",
      gdNodeCollab: "COLLAB ONLY",
      gdS1Card1Title: "Always-on Compute Host",
      gdS1Card1Body: "Set to Open with high concurrency (16–20 slots). Hosts 24/7 resident bots, cron monitors, and parallel Git worktree workers.",
      gdS1Card2Title: "Daily Driver Laptop",
      gdS1Card2Body: "Set to Collaborate Only so background waves never heat your laptop. Close the lid to hand off live sessions in 1 click, then pull back anytime.",
      gdS1Tip: "Single Mac? Just launch A.ME.app — your local node bootstraps automatically, and you can pair an always-on host later without reconfiguring bots.",
      gdS2Eyebrow: "AGENT-FIRST MIGRATION · RECOMMENDED",
      gdS2Title: "Paste one prompt. <em>Migrate your repo.</em>",
      gdTierLite: "Lite · 2 Bots",
      gdTierStd: "Standard · 4 Bots",
      gdTierFull: "Full Org · 6 Bots",
      gdCompat: "Works in Antigravity · Claude Code · Codex · A.ME",
      gdPromptLabel: "PROMPT FOR YOUR EXISTING AGENT",
      gdCopyPrompt: "Copy Prompt",
      gdRail1Title: "Read-only Audit",
      gdRail1Body: "Reads AGENTS.md, CI/deploy scripts, and cluster status.",
      gdRail2Title: "Blueprint Approval",
      gdRail2Body: "Presents roles, A2A routes & crons — zero blind changes.",
      gdRail3Title: "Auto Provision",
      gdRail3Body: "Spawns resident coordinators, memory rules & schedules.",
      gdRail4Title: "Pilot Run",
      gdRail4Body: "Verifies 1 real issue end-to-end before 24/7 cruise.",
      gdS3Eyebrow: "PRODUCTION GUARDRAILS",
      gdS3Title: "Five rules that keep <em>swarms fast and clean.</em>",
      gdR1Title: "Zero Blocking Pre-Merge Gates",
      gdR1Body: "Domain Owners design, dispatch workers, and review diffs directly. Architecture audits run asynchronously on a schedule — never blocking every PR.",
      gdR2Title: "Single Serialized Release Lock",
      gdR2Body: "Code at 20× concurrency, but funnel all production deploys through one Gatekeeper with soak checks so stale builds never overwrite live releases.",
      gdR3Title: "Tiered Models for Cost & Speed",
      gdR3Body: "Keep flagship reasoning models for Owners and hard debugging; run child workers on fast, balanced tiers so routine tasks never burn premium quota.",
      gdR4Title: "Hot Memory Hygiene (≤ 16 KB)",
      gdR4Body: "Keep each resident bot's SOUL.md and active memory concise; rotate closed issues and old incident logs into memory/archive/ automatically.",
      gdR5Title: "A2A First · Evolve with Day-7 Workflow Audit",
      gdR5Body: "Workers ask their parent coordinator via mesh_ask before escalating to humans. After one week, run A.ME's read-only Project Workflow Audit to spot bottlenecks and apply 1-click org fixes.",
      gdRelayEyebrow: "BYO CLOUDFLARE RELAY · FREE PLAN",
      gdRelayTitle: "Private relay. <em>Deployed by your agent.</em>",
      gdRelayModeFree: "Free *.workers.dev",
      gdRelayModeDomain: "Custom Domain",
      gdRelayCompat: "Free SQLite DO · Locked cluster_id · Bundled Mobile 2.0 PWA",
      gdRelayPromptLabel: "PROMPT FOR YOUR AI AGENT (OR CLICK \"COPY FOR AGENT\" IN A.ME DESKTOP)",
      gdCopyRelayPrompt: "Copy Relay Prompt",
      gdRelayRail1Title: "Pre-Flight & Login",
      gdRelayRail1Body: "Locates mesh CLI, verifies cluster ID, and pauses if Wrangler needs browser auth.",
      gdRelayRail2Title: "Locked SQLite DO",
      gdRelayRail2Body: "Deploys amesh-relay with ALLOWED_CLUSTER_IDS locked — Cloudflare Free Plan works.",
      gdRelayRail3Title: "Probe & Allowlist",
      gdRelayRail3Body: "Verifies /health and /c/<cluster_id>/health before handing you the HTTPS origin.",
      gdRelayRail4Title: "Paste & Go Mobile",
      gdRelayRail4Body: "Paste URL into A.ME Cluster Hub → Verify & Enable; Mobile 2.0 PWA goes live immediately.",
      gdS4Eyebrow: "POCKET DECK & DAILY RHYTHM",
      gdS4Title: "Take it mobile. <em>Run it in four habits.</em>",
      gdMobPill: "MOBILE 2.0 · ZERO VPN",
      gdMobTitle: "30-Second Phone Pairing for Everyone",
      gdMobStep1: "<strong>Admin enables Remote Access once</strong> in Cluster Hub (BYO Cloudflare DO relay) — zero VPN and zero OAuth setup required.",
      gdMobStep2: "<strong>Any member opens Mobile in Desktop</strong>, signs in to bind their identity, and scans their personal QR code — no admin hand-holding needed.",
      gdMobStep3: "<strong>Toggle bot visibility anytime</strong> between <code>Private</code> and <code>LAN Visible</code>; private sessions stay isolated while shared bots collaborate over A2A.",
      gdRhythmPill: "DAILY WORKFLOW",
      gdRhythmTitle: "Four Habits That Replace Micromanagement",
      gdHabit1: "<strong>Invoke from anywhere:</strong> Call <code>$agentmesh</code> right inside Antigravity, Claude Code, or Codex to offload work to your always-on host.",
      gdHabit2: "<strong>1-click Handoff:</strong> Leaving your desk? Transfer active sessions to Mac mini with full context and schedules intact.",
      gdHabit3: "<strong>Approve on the go:</strong> Only genuine human decisions ping your phone over X25519 E2EE — tap approve or reply by voice.",
      gdHabit4: "<strong>Weekly Org Audit:</strong> Run read-only Project Workflow Audit to prune zombie bots, rebalance owners, and tighten release gates.",
      gdCloseEyebrow: "READY TO MIGRATE",
      gdCloseTitle: 'Hand it to your agent. <em class="accent-shimmer">Ship overnight.</em>',
    },
    zh: {
      navControlPlane: "控制面",
      navInside: "核心能力",
      navProof: "自主进化",
      navGuide: "快速上手",
      navCli: "CLI 与部署",
      navChangelog: "更新日志",
      navDownload: "下载",
      navStar: "Star",
      heroTitle: '多机编排。<br /><em class="accent-shimmer">随身掌控。</em>',
      heroSub: "跨机调度 Antigravity、Codex 与 Claude Code，桌面与手机端到端加密同频。",
      heroCta: "下载 macOS 版",
      heroTrust: "本地优先 · 复用已有订阅 · 零 VPN 端到端加密",
      heroScroll: "一探究竟",
      heroWatchFilm: "▶ 观看 68 秒发布片",
      heroMigrateLink: "已有项目迁移指南 →",
      heroGithub: "★ 给项目点 Star ↗",
      filmEyebrow: "品牌发布片 · 68 秒",
      filmTitle: "《夜行算力》<em>7×24 小时多机编排。</em>",
      filmChromeTitle: "A.ME · 夜行算力（18:28 → 08:00 AM）",
      filmBadge: "多机 Agent 编排 · 7×24 自主运行",
      stageTitle: "一张星图，<em>双端同频。</em>",
      stageTab0: "神经星图",
      stageTab1: "手机端 2.0",
      stageTab2: "跨机漫游",
      stageLiveMeta: "3 节点 · 6/30 并发",
      swarmHintAuto: "自动脉动中 · 点击节点聚焦",
      swarmHintPaused: "已暂停轮播 · 点击任意节点",
      swarmHintLocked: "已锁定：",
      svgOps: "Ops 哨兵",
      svgGateSub: "发版锁",
      svgMobile: "手机端",
      traceAutoLabel: "自动轮播焦点",
      tracePause: "暂停",
      traceResume: "继续",
      mobTag: "X25519 + Ed25519 · 零明文中继",
      mobTitle: "扫码 30 秒，集群装进口袋。",
      mobSub: "桌面端登录即出码，普通成员也能自助绑定。出门照样看星图、语音派活、秒批阻塞单。",
      mobChip1: "加密语音派活",
      mobChip2: "离线加密推送",
      mobChip3: "3 步新建会话",
      phoneAskTitle: "等待确认 · #2874",
      phoneAskJustNow: "刚刚",
      phoneAskBody: "允许将 <code>handlers.go</code> 加入热修白名单？",
      phoneApproveBtn: "一键批准",
      phoneReplyBtn: "回复",
      phoneApproved: "✓ E2EE 已批准 · Mac mini 恢复执行",
      phoneVoiceHint: "按住语音给 Owner 派活…",
      phoneNavMesh: "总控",
      phoneNavTasks: "任务·1",
      phoneNavCompute: "算力",
      phoneNavAuto: "自动",
      roamTitle: "公司直连，出门漫游，零 VPN。",
      roamSub: "切换网络状态，体验毫秒级双路无感漫游与局域网 IP 自愈。",
      roamLanBtn: "局域网直连",
      roamRelayBtn: "异地 E2EE 中继",
      roamClient: "桌面 / 手机端",
      roamHost: "Mac mini 常驻底座",
      roamHostSub: "20 并发 · 24/7",
      roamLanIp: "192.168.5.163",
      roamRelayIp: "5G / 家庭网络",
      roamLanLatency: "2ms · 局域网直连",
      roamRelayLatency: "26ms · E2EE 中继",
      roamLanProto: "mDNS 自动发现 · IP 变动自愈",
      roamRelayProto: "X25519 端到端加密 · Cloudflare DO",
      insideTitle: "六大能力，<em>即装即用。</em>",
      c1Title: "活体神经星图",
      c1Body: "派发与 A2A 实时脉冲，点选任意节点即刻溯源。",
      c2Title: "掌上加密总控",
      c2Body: "语音派活、秒批阻塞与离线推送，全链路零明文。",
      c3Title: "双路无感漫游",
      c3Body: "BYO Cloudflare 中继免配 VPN，切网自动自愈。",
      c4Title: "额度与模型分层",
      c4Body: "难活直达旗舰、子任务轻量并行，内置防卡死看门狗。",
      c5TagPriv: "私有",
      c5TagLan: "内网可见",
      c5Title: "空间隔离 · 自助绑手机",
      c5Body: "可见范围随时切换，普通成员扫码即可自助连手机。",
      c6Title: "一键交班 · 随处调起",
      c6Body: "合盖无损转交常驻机，外部客户端原生 A2A 协同。",
      proofTitle: "不止并行，<em>更能自主进化。</em>",
      proofTab0: "80 秒自主回滚",
      proofTab1: "7 天组织诊断",
      proofLogMeta: "● 真实生产切片 · 0 次人工介入",
      proofReplay: "↻ 重放 80s 闭环",
      ps1Title: "修复 PR #1598 并上线",
      ps1Body: "定位超限 500 并经 A2A 通知运维哨兵独立验收。",
      ps2Title: "捕获 105 次 500 → 自动回滚",
      ps2Body: "发现并发旧发版覆盖，80 秒原子切回健康版本。",
      ps3Title: "稳态 0 报错闭环",
      ps3Body: "确认无并发残留，战报自动同步至手机端。",
      auditMeta: "● 7 天只读诊断 · GitHub + A2A 全量证据",
      auditZeroEdit: "全程零代码改动",
      waKpiClose: "中位关单",
      waKpiFirstPass: "PR 首过率",
      waKpiBlindspot: "核心盲区",
      waBlindspotVal: "发版无锁",
      waKpiAction: "一键落地",
      waActAdd: "+ 增设角色",
      waProp1Title: "新增 Release & E2E Gatekeeper",
      waProp1Desc: "建立串行发版锁与 10 分钟浸泡门禁，终结并发覆盖。",
      waBtnAdd: "一键创建常驻 Bot",
      waBtnDone: "✓ 已创建常驻 Bot",
      compEyebrow: "秒级部署",
      compTitle: "一台起步，<br /><em>无限扩展。</em>",
      compLead: "macOS 桌面端开箱即用，Mac mini、Linux 节点与自建中继一行接入。",
      dlDmgCta: "下载 macOS 版 (Apple Silicon)",
      dlZip: "下载 .zip 归档",
      dlGuideLink: "快速上手与迁移 →",
      dlChangelog: "更新日志 →",
      dlStar: "★ 点 Star 支持",
      dlFeedback: "问题反馈 ↗",
      dlLinuxLabel: "Linux / 无头服务器节点一键安装",
      dlVerifyToggle: "首次打开命令与 SHA-256 校验值",
      closeEyebrow: "为多机并行研发而生",
      closeTitle: '下一次交付，从 <em class="accent-shimmer">A.ME</em> 开始。',
      footerIssues: "问题反馈 ↗",
      copy: "复制",
      copied: "已复制",
      clEyebrow: "版本历史",
      clTitle: "每一次发布，<em>每一处进化。</em>",
      clLoading: "正在加载版本列表…",
      clEmpty: "暂未发布版本。",
      gdEyebrow: "快速上手与项目迁移",
      gdTitle: '把已有项目迁进 A.ME。<br /><em class="accent-shimmer">直接让你的 Agent 来干。</em>',
      gdLead: "不用手写一堆 Bot Prompt。把下方迁移指令复制给 Antigravity、Claude Code 或 Codex——它会自动体检仓库、输出组织方案等你拍板，确认后一键落地常驻团队。",
      gdHeroCta: "复制 Agent 迁移指令",
      gdRawSpec: "查看纯文本 /migrate.md ↗",
      gdRawRelaySpec: "查看中继协议 /relay.md ↗",
      gdS1Eyebrow: "算力底座 · 3 分钟定型",
      gdS1Title: "从一台 Mac 起步，<em>双机各司其职。</em>",
      gdNodeOpen: "公用调度",
      gdNodeCollab: "仅协作，不接调度",
      gdS1Card1Title: "常驻算力底座",
      gdS1Card1Body: "设为「公用调度」并给足并发槽位（16–20）。专职承载 24/7 常驻 Bot 团队、定时巡检与隔离 Git worktree 并行 Worker。",
      gdS1Card2Title: "随身主力笔记本",
      gdS1Card2Body: "设为「仅协作，不接调度」，后台重活不抢本机算力保持静音。下班合盖一键交班给常驻机，开盖随时无缝收班。",
      gdS1Tip: "只有一台 Mac 也能直接用：打开 A.ME.app 即自动拉起本机节点；日后添置 Mac mini 或 Linux 服务器时一行入网，无需重写任何 Bot。",
      gdS2Eyebrow: "AGENT 优先迁移 · 强烈推荐",
      gdS2Title: "粘贴一句指令，<em>让 Agent 自动迁移老项目。</em>",
      gdTierLite: "轻量档 · 2 Bot",
      gdTierStd: "标准工程 · 4 Bot",
      gdTierFull: "全自治生产 · 6 Bot",
      gdCompat: "支持 Antigravity · Claude Code · Codex · A.ME 会话",
      gdPromptLabel: "直接复制发给你当前的 AI Agent",
      gdCopyPrompt: "复制迁移指令",
      gdRail1Title: "只读体检仓库",
      gdRail1Body: "自动读取 AGENTS.md、测试发布脚本与集群算力余量。",
      gdRail2Title: "出方案等你拍板",
      gdRail2Body: "列出角色分工、A2A 流向与定时频率，确认前零改动。",
      gdRail3Title: "一键落地常驻团队",
      gdRail3Body: "自动创建常驻 Coordinator、记忆瘦身规范与定时巡检。",
      gdRail4Title: "试跑首单验收",
      gdRail4Body: "选一个低风险任务跑通闭环，确认无误再转入全自动。",
      gdS3Eyebrow: "实战踩坑提炼",
      gdS3Title: "五条黄金法则，<em>少走半个月弯路。</em>",
      gdR1Title: "不设阻塞式前置审批",
      gdR1Body: "模块 Owner 自主出方案、派发子 Worker 并做 Diff Review；架构审计只做定期非阻塞全局巡检，绝不卡住每个 PR。",
      gdR2Title: "发版收口到单一串行锁",
      gdR2Body: "编码可以 20 并发提速，但线上发布必须收口到唯一的 Release Gatekeeper 串行合批与浸泡验收，彻底杜绝并发旧版覆盖。",
      gdR3Title: "高难与子 Worker 模型分层",
      gdR3Body: "旗舰推理模型留给 Owner 与复杂排障；子 Worker 默认走轻量/平衡档位并行推进，避免杂活烧光高难额度。",
      gdR4Title: "热记忆瘦身护栏（≤ 16 KB）",
      gdR4Body: "常驻 Bot 的 SOUL.md 与热态记忆严控上限，已关单与历史流水每次定期归档进 memory/archive/，防止上下文膨胀降智。",
      gdR5Title: "先 A2A 协同 · 第 7 天跑工作流诊断进化",
      gdR5Body: "子 Worker 遇边界疑问优先用 mesh_ask 问父级 Owner，不要动辄弹人工阻塞；跑满一周点开 A.ME 内置只读「工作流诊断」，按真实数据一键增删改角色。",
      gdRelayEyebrow: "私有 CLOUDFLARE 中继 · 免费套餐即用",
      gdRelayTitle: "零 VPN 加密中继，<em>让 Agent 两分钟搭好。</em>",
      gdRelayModeFree: "免费 *.workers.dev",
      gdRelayModeDomain: "绑定自有域名",
      gdRelayCompat: "免费 SQLite DO · 锁定 cluster_id · 内置手机端 2.0 PWA",
      gdRelayPromptLabel: "复制发给 AI Agent（或在桌面端「异地远程连接」一键带入 cluster_id）",
      gdCopyRelayPrompt: "复制中继部署指令",
      gdRelayRail1Title: "前置体检与授权",
      gdRelayRail1Body: "检测 mesh CLI、校验 cluster_id；Wrangler 未登录时暂停等你授权。",
      gdRelayRail2Title: "部署锁定版 DO",
      gdRelayRail2Body: "保留免费 SQLite Durable Object 并锁定 ALLOWED_CLUSTER_IDS。",
      gdRelayRail3Title: "双端点探针验收",
      gdRelayRail3Body: "验通 /health 与 /c/<cluster_id>/health，杜绝白名单拦截。",
      gdRelayRail4Title: "填入即连手机端",
      gdRelayRail4Body: "粘回桌面端「集群工作台」验证开启，手机端 2.0 PWA 同步生效。",
      gdS4Eyebrow: "掌上接管与日常节奏",
      gdS4Title: "30 秒连手机，<em>养成四个高效习惯。</em>",
      gdMobPill: "手机端 2.0 · 零 VPN",
      gdMobTitle: "人人自助扫码，把集群装进口袋",
      gdMobStep1: "<strong>管理员一次开启异地远程连接</strong>（BYO Cloudflare DO 中继），零 VPN 且无需自配 OAuth。",
      gdMobStep2: "<strong>所有普通成员自己在桌面端点「手机端」</strong>，登录绑定账号后自动出码，手机扫码即连，无需找管理员。",
      gdMobStep3: "<strong>Bot 可见性随时可切</strong>：可在<code>私有</code>与<code>内网可见</code>间一键切换，私人探索隔离不互扰，公共 Bot 照常 A2A 协同。",
      gdRhythmPill: "日常工作流",
      gdRhythmTitle: "代替逐行盯 PR 的 4 个高频动作",
      gdHabit1: "<strong>随处跨机调起：</strong>在 Antigravity、Claude Code 或 Codex 里直接提 <code>$agentmesh</code>，把重活甩给常驻机。",
      gdHabit2: "<strong>下班一键交班：</strong>离开工位前点交班，运行中的上下文与定时任务无损转交 Mac mini 彻夜推进。",
      gdHabit3: "<strong>出门手机秒批：</strong>只有真正需要拍板的业务问题会经 X25519 加密推送到手机，点一下批准或语音回复即可。",
      gdHabit4: "<strong>每周组织诊断：</strong>用只读「工作流诊断」清理僵尸 Bot、均衡 Owner 负载，让团队越跑越稳。",
      gdCloseEyebrow: "马上开始迁移",
      gdCloseTitle: '把协议交给 Agent，<em class="accent-shimmer">今晚就跑起来。</em>',
    },
  };
  dict.zh.copy = "复制";

  const swarmNodes = {
    en: {
      owner: {
        badge: "ACTIVE",
        title: "@API Owner",
        meta: "Mac mini · Gemini 4 · LAN visible",
        desc: "Dispatches isolated worktrees while routing child workers to fast, cost-efficient tiers.",
        links: [
          ["Dispatch → #1", "PR #2518", "#a5b4fc"],
          ["A2A ⇄ Gatekeeper", "2m ago", "#ff8da1"],
        ],
      },
      w1: {
        badge: "CODING",
        title: "Worker #1",
        meta: "Mac mini · Codex · isolated branch",
        desc: "Implements fixes and unit tests inside an isolated Git worktree and reports verified diffs.",
        links: [
          ["Parent ← Owner", "Dispatch", "#a5b4fc"],
          ["Tests", "All green ✓", "#34d399"],
        ],
      },
      w2: {
        badge: "CROSS-NODE",
        title: "Worker #2",
        meta: "MacBook · Claude 100% headroom",
        desc: "Automatically placed on the node with highest remaining quota to avoid rate-limit stalls.",
        links: [
          ["Quota", "100% free", "#34d399"],
          ["Sync", "Auto-return", "#a5b4fc"],
        ],
      },
      ops: {
        badge: "24/7 CRON",
        title: "@Ops Watchdog",
        meta: "Mac mini · 10m telemetry sweep",
        desc: "Catches post-deploy regressions, rolls back atomically in 80s, and alerts the chain owner via A2A.",
        links: [
          ["A2A → Owner", "Live alert", "#ff8da1"],
          ["Uptime", "0 errors", "#34d399"],
        ],
      },
      gate: {
        badge: "SOAK GATE",
        title: "@Release Gatekeeper",
        meta: "Serialized lock · 10m soak check",
        desc: "Guards merges and sends human-decision blockers to your phone over X25519 E2EE push.",
        links: [
          ["Push → Mobile", "X25519", "#34d399"],
          ["A2A ⇄ Owner", "Batching", "#ff8da1"],
        ],
      },
      mobile: {
        badge: "E2EE LIVE",
        title: "A.ME Mobile 2.0",
        meta: "BYO Cloudflare DO · Zero VPN",
        desc: "Live swarm graph, encrypted voice prompts, and 1-tap approvals right from your pocket.",
        links: [
          ["Transport", "Dual-path", "#34d399"],
          ["Pairing", "Self-service QR", "#a5b4fc"],
        ],
      },
    },
    zh: {
      owner: {
        badge: "ACTIVE",
        title: "@API Owner",
        meta: "Mac mini · Gemini 4 · 内网可见",
        desc: "并行派发隔离 Worktree，自动将子任务路由至高性价比轻量模型档位。",
        links: [
          ["Dispatch → #1", "PR #2518", "#a5b4fc"],
          ["A2A ⇄ Gatekeeper", "2m 前", "#ff8da1"],
        ],
      },
      w1: {
        badge: "CODING",
        title: "Worker #1",
        meta: "Mac mini · Codex · 独立分支",
        desc: "在隔离 Git Worktree 中自主修复并跑通单测，完成后自动回报 Diff 证据。",
        links: [
          ["Parent ← Owner", "Dispatch", "#a5b4fc"],
          ["Tests", "全绿 ✓", "#34d399"],
        ],
      },
      w2: {
        badge: "CROSS-NODE",
        title: "Worker #2",
        meta: "MacBook · Claude 100% 余量",
        desc: "按实时模型组余量自动跨机落点，告别 5 小时限流干等。",
        links: [
          ["额度余量", "100% 空闲", "#34d399"],
          ["结果回传", "自动同步", "#a5b4fc"],
        ],
      },
      ops: {
        badge: "24/7 CRON",
        title: "@Ops 哨兵",
        meta: "Mac mini · 每 10m 巡检",
        desc: "监测到并发旧发版引发 500，80 秒原子回滚并经 A2A 直达对应 Owner。",
        links: [
          ["A2A → Owner", "实时告警", "#ff8da1"],
          ["线上状态", "0 报错", "#34d399"],
        ],
      },
      gate: {
        badge: "SOAK GATE",
        title: "@Release Gatekeeper",
        meta: "串行发版锁 · 10m 浸泡",
        desc: "统一把关合入验收，关键拍板经 X25519 端到端加密直推手机。",
        links: [
          ["Push → 手机", "X25519", "#34d399"],
          ["A2A ⇄ Owner", "合批验收", "#ff8da1"],
        ],
      },
      mobile: {
        badge: "E2EE LIVE",
        title: "A.ME 手机端 2.0",
        meta: "BYO Cloudflare DO · 零 VPN",
        desc: "通勤随时查看活体星图、按住语音派活与一键解除阻塞审批。",
        links: [
          ["连接方式", "双路漫游", "#34d399"],
          ["成员配对", "扫码自助", "#a5b4fc"],
        ],
      },
    },
  };

  const cliSamples = {
    relay: `$ mesh relay deploy --cluster-id c-8f2a...c91d\n✓ Exported locked Cloudflare SQLite DO Worker\n✓ X25519 + Ed25519 E2EE tunnel & Mobile 2.0 PWA live\n✓ Paste HTTPS URL in A.ME Desktop to pair mobile`,
    transfer: `$ mesh transfer api-owner --node "Mac mini"\n✓ Context, memory & cron synced\n✓ Running 24/7 on Mac mini (0 interruption)\n✓ Native A2A live · MacBook ⇄ Mac mini`,
    discover: `$ mesh discover\n● Mac mini   online   4/20 slots   Gemini 96%  Codex 85%\n● MacBook    online   1/10 slots   Claude 100%\n● gpu-box    online   0/8  slots   E2EE Relay`,
    linux: `$ curl -fsSL https://amesh.dev/install.sh | sh\n$ mesh join --token join_8f2a...c91d --name "gpu-box"\n✓ Headless node online · 0 ports exposed`,
  };

  const migrateTiers = {
    en: {
      lite: {
        summary: "2 Resident Bots · Solo or small single-repo projects",
        roles: [
          ["Coordinator", "is-indigo", "Delivery Owner", "Triages issues, spawns isolated workers, reviews & merges PRs."],
          ["24/7 Cron", "is-rose", "Ops & QA Watchdog", "Watches CI/logs, catches regressions, alerts Owner over A2A."],
        ],
        prompt: `Read https://amesh.dev/migrate.md and run \`mesh skill\` first.
Then perform a read-only audit of this repository (AGENTS.md/CLAUDE.md, scripts, CI, tests, and \`mesh status --json\`).
Propose a Lite (2-Bot: Delivery Owner + Ops & QA Watchdog) A.ME migration blueprint — including node placement, A2A routing, verify commands, and memory hygiene — and wait for my approval before creating any bots or schedules.`,
      },
      standard: {
        summary: "4 Resident Bots · Multi-module or full-stack repositories",
        roles: [
          ["Coordinator", "is-indigo", "Domain Owner A & B", "Own cohesive modules, dispatch parallel workers & review diffs."],
          ["Release Lock", "is-green", "Release & E2E Gatekeeper", "Single serialized deploy lock, soak checks & verified issue close."],
          ["24/7 Cron", "is-rose", "Ops Watchdog", "Hourly health/SLO patrol with direct A2A alert routing to Owners."],
        ],
        prompt: `Read https://amesh.dev/migrate.md and run \`mesh skill\` first.
Then audit this repository (module boundaries, AGENTS.md/CLAUDE.md, test & deploy scripts, open issues) and inspect our cluster via \`mesh status --json\` + \`mesh discover --json\`.
Propose a Standard (4-Bot: 2 Domain Owners + Release & E2E Gatekeeper + Ops Watchdog) A.ME migration blueprint with model tiering, serialized release lock, A2A routes, and <=16KB hot-memory hygiene. Wait for my confirmation before provisioning any resident bots or schedules.`,
      },
      full: {
        summary: "6 Resident Bots · High-velocity 24/7 production engineering org",
        roles: [
          ["Coordinators", "is-indigo", "Domain Owners ×2", "Own core domains, spawn lightweight worker waves & ship PRs."],
          ["Release Lock", "is-green", "Release Gatekeeper", "Serialized batch releases, 10m soak verification & auto-close."],
          ["24/7 Cron", "is-rose", "Ops Watchdog", "Continuous telemetry & autonomous rollback with Owner A2A link."],
          ["Intake", "is-amber", "Feedback & UAT Triage", "Turns user reports into reproducible issues and tracks closure."],
          ["Non-blocking", "is-purple", "Architecture Governance", "Periodic recurrence audit & memory GC — never blocks PRs."],
        ],
        prompt: `Read https://amesh.dev/migrate.md and run \`mesh skill\` first.
Audit this repository (code modules, AGENTS.md/CLAUDE.md, CI/verify/release scripts, issue backlog) and our cluster (\`mesh status --json\`, \`mesh discover --json\`).
Design a Full Autonomous Org (5–6 Resident Bots: Domain Owners, single serialized Release Gatekeeper, Ops Watchdog, Feedback/UAT Triage, and non-blocking Architecture Governance) following all 5 production guardrails in /migrate.md. Output the complete plan for my approval first — do not create bots, schedules, or edit code until I confirm.`,
      },
    },
    zh: {
      lite: {
        summary: "2 个常驻 Bot · 适合个人项目 / 中小单仓",
        roles: [
          ["统筹交付", "is-indigo", "Delivery Owner", "需求拆解、隔离 Worktree 派发并行 Worker、Review 与合入 PR。"],
          ["24/7 巡检", "is-rose", "Ops & QA Watchdog", "定时盯线上日志与 CI，捕获回归第一时间经 A2A 通知 Owner。"],
        ],
        prompt: `请先读取 https://amesh.dev/migrate.md 并运行 \`mesh skill\` 了解完整 CLI/MCP 规范。
然后对当前仓库做一次只读体检（读取 AGENTS.md / CLAUDE.md、构建测试与发布脚本、目录边界，并执行 \`mesh status --json\` 查看可用节点与余量）。
按「轻量档（2 Bot：Delivery Owner + Ops & QA Watchdog）」输出一份迁入 A.ME 的落地方案（含节点落点、模型分层、A2A 路由、热记忆规范与定时策略），等我确认后再创建任何常驻 Bot 或定时任务。`,
      },
      standard: {
        summary: "4 个常驻 Bot · 适合前后端 / 多模块工程项目",
        roles: [
          ["统筹交付", "is-indigo", "模块 Owner ×2", "按高内聚业务域分工，自主出方案、派发轻量并行 Worker 与 Review。"],
          ["串行发版锁", "is-green", "Release Gatekeeper", "统一串行发版锁、上线后浸泡验收，验通后自动关单。"],
          ["24/7 巡检", "is-rose", "Ops 运维哨兵", "整点健康与延迟巡检，异常经 A2A 直达对应模块 Owner 并兜底。"],
        ],
        prompt: `请先读取 https://amesh.dev/migrate.md 并运行 \`mesh skill\` 了解完整 CLI/MCP 规范。
然后只读扫描当前仓库（模块边界、AGENTS.md / CLAUDE.md、测试与发布脚本、GitHub Issue 现状），并运行 \`mesh status --json\` 与 \`mesh discover --json\` 摸清集群节点角色与额度。
按「标准工程档（4 Bot：2 个模块 Owner + 唯一串行 Release Gatekeeper + Ops 运维哨兵）」向我输出完整迁移蓝图（包含职责边界、模型分层、A2A 协作流、热记忆 ≤16KB 瘦身规则与 Cron 周期）。在我明确确认之前，不要创建任何 Bot、定时任务或修改业务代码。`,
      },
      full: {
        summary: "6 个常驻 Bot · 适合高频发版的 7×24 线上生产团队",
        roles: [
          ["统筹交付", "is-indigo", "模块 Owner ×2", "按业务域并行统筹研发、调度子 Worker 与代码 Review。"],
          ["串行发版锁", "is-green", "Release Gatekeeper", "唯一串行合批发布列车、上线 10m 浸泡验收与自动关单。"],
          ["24/7 巡检", "is-rose", "Ops 运维哨兵", "持续监测错误率与延迟，发现覆盖回归自动止血并联动 Owner。"],
          ["需求入口", "is-amber", "用户反馈与分诊官", "承接人工反馈与报错截图，复现建单并跟进上线回访闭环。"],
          ["非阻塞治理", "is-purple", "全局架构治理", "不卡单个 PR！定期全局巡检复发根因、演进规范与记忆瘦身。"],
        ],
        prompt: `请先读取 https://amesh.dev/migrate.md 并运行 \`mesh skill\` 了解完整 CLI/MCP 规范。
只读调研当前仓库（模块划分、既有 AGENTS.md / CLAUDE.md、CI/验证/发布脚本与 Issue 积压），并结合 \`mesh status --json\` / \`mesh discover --json\` 摸清集群常驻机与笔记本分工。
严格遵循 /migrate.md 中的 5 条生产护栏，为我设计一套「全自治生产团队（5–6 Bot：模块 Owner、唯一串行 Release Gatekeeper、Ops 运维哨兵、反馈分诊官、非阻塞全局架构治理）」迁移方案，列出每个角色的职责边界、模型分层、A2A 路由、可见性与 Cron 计划。请先输出方案等我拍板，确认后再执行创建与首单试跑。`,
      },
    },
  };

  let activeMigrateTier = "standard";

  const relayModes = {
    en: {
      workers_dev: {
        summary: "Zero domain · Free Cloudflare Workers (SQLite DO + Mobile 2.0)",
        prompt: `Read https://amesh.dev/relay.md first and follow every safety rule strictly.
Check \`mesh relay deploy --help\` and \`npx --yes wrangler@4 whoami\` first (pause for my Cloudflare login if unauthenticated, and ask for my cluster ID if I haven't pasted it).
Deploy a private Cloudflare Durable Objects Relay Worker locked to my cluster ID on the free \`*.workers.dev\` route, verify \`/health\` and \`/c/<CLUSTER_ID>/health\` (HTTP 200 or 503), and return the verified HTTPS URL so I can enable Remote Access in A.ME Desktop.`,
      },
      custom_domain: {
        summary: "Custom DNS (relay.yourdomain.com) · Stabler cross-region PWA",
        prompt: `Read https://amesh.dev/relay.md first and follow every safety rule strictly.
Run Phase 1 pre-flight checks (\`mesh relay deploy --help\` and \`npx --yes wrangler@4 whoami\`), then confirm my cluster ID and custom domain (must already be on Cloudflare DNS, e.g. relay.yourdomain.com).
Export with \`--export-only\`, preserve \`new_sqlite_classes: ["ClusterRelayDO"]\` and locked \`ALLOWED_CLUSTER_IDS\`, add \`routes: [{ "pattern": "<DOMAIN>", "custom_domain": true }]\` to \`wrangler.jsonc\`, deploy via \`npx --yes wrangler@4 deploy\`, verify \`/health\` and \`/c/<CLUSTER_ID>/health\`, and return the verified HTTPS URL.`,
      },
    },
    zh: {
      workers_dev: {
        summary: "无需域名 · Cloudflare Workers 免费套餐即用（内置 SQLite DO 与手机端 2.0 PWA）",
        prompt: `请先读取 https://amesh.dev/relay.md 并严格遵循其中的安全红线。
先只读检查 \`mesh relay deploy --help\` 与 \`npx --yes wrangler@4 whoami\`（若未登录 Cloudflare 请先暂停等我完成授权；若我尚未提供 cluster_id 也请先向我确认）。
使用免费 \`*.workers.dev\` 路线部署锁定本集群的 Cloudflare Durable Objects 中继 Worker，验收 \`/health\` 与 \`/c/<CLUSTER_ID>/health\`（返回 200 或 503 即放行），最后把验证通过的 HTTPS 地址给我，方便我在 A.ME 桌面端开启异地远程连接。`,
      },
      custom_domain: {
        summary: "绑定自有域名（如 relay.yourdomain.com）· 国内跨区更稳 + 专属手机端 2.0 网址",
        prompt: `请先读取 https://amesh.dev/relay.md 并严格遵循其中的安全红线。
先做 Phase 1 只读体检（检查 \`mesh relay deploy --help\` 与 \`npx --yes wrangler@4 whoami\`），并向我确认集群 \`cluster_id\` 及托管在 Cloudflare DNS 下的自定义子域名（如 relay.yourdomain.com）。
用 \`--export-only\` 导出后，保留 \`new_sqlite_classes: ["ClusterRelayDO"]\` 与锁定的 \`ALLOWED_CLUSTER_IDS\`，在 \`wrangler.jsonc\` 加入 \`routes: [{ "pattern": "<DOMAIN>", "custom_domain": true }]\` 再执行 \`npx --yes wrangler@4 deploy\`，验收 \`/health\` 与 \`/c/<CLUSTER_ID>/health\` 后把可直接填入 A.ME 的自定义 HTTPS 地址交给我。`,
      },
    },
  };

  let activeRelayMode = "workers_dev";

  function renderRelayMode(mode) {
    activeRelayMode = mode;
    const spec = relayModes[lang][mode] || relayModes.en.workers_dev;
    const sum = document.getElementById("relay-mode-summary");
    const promptEl = document.getElementById("relay-prompt-text");
    document.querySelectorAll("[data-relay-mode]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-relay-mode") === mode);
    });
    if (sum) sum.textContent = spec.summary;
    if (promptEl) promptEl.textContent = spec.prompt;
  }

  function renderMigrateTier(tier) {
    activeMigrateTier = tier;
    const spec = migrateTiers[lang][tier] || migrateTiers.en.standard;
    const sum = document.getElementById("migrate-tier-summary");
    const rolesEl = document.getElementById("migrate-roles");
    const promptEl = document.getElementById("migrate-prompt-text");
    document.querySelectorAll("[data-migrate-tier]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-migrate-tier") === tier);
    });
    if (sum) sum.textContent = spec.summary;
    if (rolesEl) {
      rolesEl.innerHTML = spec.roles
        .map(([tag, cls, name, desc]) => `
          <div class="migrate-role-chip">
            <span class="mono migrate-role-badge ${cls}">${tag}</span>
            <strong>${name}</strong>
            <span>${desc}</span>
          </div>
        `)
        .join("");
    }
    if (promptEl) promptEl.textContent = spec.prompt;
  }

  let lang = (() => {
    try {
      const saved = localStorage.getItem("amesh.lang");
      if (saved === "en" || saved === "zh") return saved;
    } catch {}
    return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  })();

  let activeNodeId = "owner";
  let autoCycle = true;
  let roamMode = "lan";
  let phoneApproved = false;

  function renderTrace(id) {
    activeNodeId = id;
    const data = swarmNodes[lang][id] || swarmNodes.en.owner;
    const badge = document.getElementById("trace-badge");
    const title = document.getElementById("trace-title");
    const meta = document.getElementById("trace-meta");
    const desc = document.getElementById("trace-desc");
    const links = document.getElementById("trace-links");
    if (!title) return;
    if (badge) badge.textContent = data.badge;
    title.textContent = data.title;
    if (meta) meta.textContent = data.meta;
    if (desc) desc.textContent = data.desc;
    if (links) {
      links.innerHTML = data.links
        .map(([l, r, c]) => `<div class="trace-link-row"><span style="color:${c}">${l}</span><span style="color:var(--muted)">${r}</span></div>`)
        .join("");
    }
    document.querySelectorAll("[data-swarm-node]").forEach(node => {
      node.classList.toggle("is-selected", node.getAttribute("data-swarm-node") === id);
    });
    updateSwarmTicker();
  }

  function updateSwarmTicker() {
    const ticker = document.getElementById("swarm-live-ticker");
    const cycleBtn = document.getElementById("trace-cycle-btn");
    const t = dict[lang];
    if (cycleBtn) cycleBtn.textContent = autoCycle ? t.tracePause : t.traceResume;
    if (!ticker) return;
    if (autoCycle) {
      ticker.textContent = t.swarmHintAuto;
    } else {
      const name = swarmNodes[lang][activeNodeId]?.title || activeNodeId;
      ticker.textContent = `${t.swarmHintLocked} ${name}`;
    }
  }

  function renderRoam(mode) {
    roamMode = mode;
    const t = dict[lang];
    const box = document.getElementById("roam-link-box");
    const ip = document.getElementById("roam-client-ip");
    const lat = document.getElementById("roam-latency");
    const proto = document.getElementById("roam-proto");
    document.querySelectorAll("[data-roam]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-roam") === mode);
    });
    if (!box) return;
    const isRelay = mode === "relay";
    box.classList.toggle("is-relay", isRelay);
    if (ip) ip.textContent = isRelay ? t.roamRelayIp : t.roamLanIp;
    if (lat) lat.textContent = isRelay ? t.roamRelayLatency : t.roamLanLatency;
    if (proto) proto.textContent = isRelay ? t.roamRelayProto : t.roamLanProto;
  }

  function renderPhoneApproval() {
    const wrap = document.getElementById("phone-approve-actions");
    if (!wrap) return;
    const t = dict[lang];
    if (phoneApproved) {
      wrap.innerHTML = `<button type="button" class="phone-approved-msg" id="phone-approved-reset">${t.phoneApproved}</button>`;
      document.getElementById("phone-approved-reset")?.addEventListener("click", () => {
        phoneApproved = false;
        renderPhoneApproval();
      });
    } else {
      wrap.innerHTML = `
        <button type="button" class="phone-approve-btn" id="phone-approve-btn">${t.phoneApproveBtn}</button>
        <button type="button" class="phone-reply-btn" id="phone-reset-btn">${t.phoneReplyBtn}</button>
      `;
      document.getElementById("phone-approve-btn")?.addEventListener("click", () => {
        phoneApproved = true;
        renderPhoneApproval();
      });
    }
  }

  function syncLaunchFilm(filmLang, forceReload = false) {
    const video = document.getElementById("launch-film-video");
    document.querySelectorAll("[data-film-lang]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-film-lang") === filmLang);
    });
    if (!video) return;
    const targetSrc = filmLang === "zh" ? "/assets/video/night-shift-zh.mp4" : "/assets/video/night-shift-en.mp4";
    const srcEl = video.querySelector("source");
    const curSrc = srcEl ? srcEl.getAttribute("src") : video.getAttribute("src");
    if (curSrc !== targetSrc || forceReload) {
      const wasPlaying = !video.paused && !video.ended;
      const curTime = video.currentTime || 0;
      if (srcEl) srcEl.setAttribute("src", targetSrc);
      else video.setAttribute("src", targetSrc);
      video.load();
      if (wasPlaying) {
        video.addEventListener("loadedmetadata", () => {
          try { video.currentTime = Math.min(curTime, Math.max(0, video.duration - 0.5)); } catch {}
          video.play().catch(() => {});
        }, { once: true });
      }
    }
  }

  document.querySelectorAll("[data-film-lang]").forEach(btn => {
    btn.addEventListener("click", () => syncLaunchFilm(btn.getAttribute("data-film-lang") || "en"));
  });

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
    try { localStorage.setItem("amesh.lang", next); } catch {}
    const t = dict[next];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (k && t[k]) el.textContent = t[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const k = el.getAttribute("data-i18n-html");
      if (k && t[k]) el.innerHTML = t[k];
    });
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = next === "zh" ? "EN" : "中文";
    document.querySelectorAll("[data-audit-apply].is-done").forEach(el => {
      el.textContent = t.waBtnDone;
    });
    syncLaunchFilm(next);
    renderTrace(activeNodeId);
    renderRoam(roamMode);
    renderPhoneApproval();
    renderMigrateTier(activeMigrateTier);
    renderRelayMode(activeRelayMode);
  }

  applyLang(lang);
  document.getElementById("lang-toggle")?.addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));

  for (const [key, url] of Object.entries(COMMUNITY_LINKS)) {
    if (!url) continue;
    document.querySelectorAll(`[data-community="${key}"]`).forEach(el => {
      el.setAttribute("href", url);
      el.hidden = false;
    });
  }

  // ===== 1. Hero Interactive Synaptic Mesh Canvas =====
  const heroCanvas = document.getElementById("hero-canvas");
  if (heroCanvas && heroCanvas.getContext && !prefersReducedMotion) {
    const ctx = heroCanvas.getContext("2d");
    let cw = 0;
    let ch = 0;
    const nodes = [];
    const pulses = [];
    const mouse = { x: -999, y: -999 };
    const parent = heroCanvas.parentElement;

    function resizeHero() {
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = rect.width;
      ch = rect.height;
      heroCanvas.width = cw * dpr;
      heroCanvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) {
        const count = Math.min(34, Math.max(16, Math.floor(cw / 40)));
        for (let i = 0; i < count; i++) {
          nodes.push({
            x: Math.random() * cw,
            y: Math.random() * ch,
            vx: (Math.random() - 0.5) * 0.26,
            vy: (Math.random() - 0.5) * 0.26,
            r: 1.4 + Math.random() * 1.5,
            crimson: Math.random() < 0.45,
          });
        }
      }
    }

    window.addEventListener("resize", resizeHero);
    parent?.addEventListener("mousemove", e => {
      const r = heroCanvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    parent?.addEventListener("mouseleave", () => {
      mouse.x = -999;
      mouse.y = -999;
    });
    resizeHero();

    function drawHero() {
      ctx.clearRect(0, 0, cw, ch);
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > cw) n.vx *= -1;
        if (n.y < 0 || n.y > ch) n.vy *= -1;
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 175) {
            const alpha = (1 - dist / 175) * 0.16;
            ctx.strokeStyle = a.crimson ? `rgba(255,77,109,${alpha})` : `rgba(129,140,248,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            if (pulses.length < 8 && Math.random() < 0.0007) {
              pulses.push({ a, b, t: 0, speed: 0.011 + Math.random() * 0.011, crimson: a.crimson });
            }
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 180) {
          ctx.strokeStyle = `rgba(255,107,134,${(1 - md / 180) * 0.34})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed;
        if (p.t >= 1) {
          pulses.splice(i, 1);
          continue;
        }
        const x = p.a.x + (p.b.x - p.a.x) * p.t;
        const y = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = p.crimson ? "rgba(255,107,134,0.9)" : "rgba(129,140,248,0.9)";
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const n of nodes) {
        ctx.fillStyle = n.crimson ? "rgba(255,95,126,0.52)" : "rgba(165,180,252,0.44)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(drawHero);
    }
    requestAnimationFrame(drawHero);
  }

  // ===== 2. Stage Tabs & Traveling Neural Swarm Photons =====
  const stageLabels = ["NEURAL SWARM · LIVE", "MOBILE 2.0 · E2EE COMMAND DECK", "DUAL-PATH ROAMING · ZERO VPN"];
  const stageTabs = Array.from(document.querySelectorAll("[data-stage-tab]"));
  const stagePanes = Array.from(document.querySelectorAll("[data-stage-pane]"));
  stageTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.getAttribute("data-stage-tab"));
      stageTabs.forEach((b, i) => b.classList.toggle("active", i === idx));
      stagePanes.forEach((p, i) => p.classList.toggle("active", i === idx));
      const lbl = document.getElementById("stage-chrome-label");
      if (lbl && stageLabels[idx]) lbl.textContent = stageLabels[idx];
    });
  });

  if (document.getElementById("path-ow1") && !prefersReducedMotion) {
    const photons = [
      { dot: document.getElementById("photon-1"), path: document.getElementById("path-ow1"), speed: 0.006, offset: 0 },
      { dot: document.getElementById("photon-2"), path: document.getElementById("path-og"), speed: 0.007, offset: 0.35 },
      { dot: document.getElementById("photon-3"), path: document.getElementById("path-gm"), speed: 0.0056, offset: 0.68 },
      { dot: document.getElementById("photon-4"), path: document.getElementById("path-opso"), speed: 0.0068, offset: 0.16 },
    ];
    function stepPhotons() {
      for (const s of photons) {
        if (!s.dot || !s.path) continue;
        s.offset = (s.offset + s.speed) % 1;
        const pt = s.path.getPointAtLength(s.path.getTotalLength() * s.offset);
        s.dot.setAttribute("cx", pt.x.toFixed(1));
        s.dot.setAttribute("cy", pt.y.toFixed(1));
      }
      requestAnimationFrame(stepPhotons);
    }
    requestAnimationFrame(stepPhotons);
  }

  const nodeOrder = ["owner", "w1", "w2", "ops", "gate", "mobile"];
  let cycleIdx = 0;
  document.querySelectorAll("[data-swarm-node]").forEach(el => {
    const activate = () => {
      const id = el.getAttribute("data-swarm-node");
      if (!id) return;
      autoCycle = false;
      renderTrace(id);
    };
    el.addEventListener("click", activate);
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });
  document.getElementById("trace-cycle-btn")?.addEventListener("click", () => {
    autoCycle = !autoCycle;
    updateSwarmTicker();
  });
  if (document.getElementById("trace-title") && !prefersReducedMotion) {
    setInterval(() => {
      if (!autoCycle) return;
      cycleIdx = (cycleIdx + 1) % nodeOrder.length;
      renderTrace(nodeOrder[cycleIdx]);
    }, 3200);
  }

  // Roaming toggle
  document.querySelectorAll("[data-roam]").forEach(btn => {
    btn.addEventListener("click", () => renderRoam(btn.getAttribute("data-roam") || "lan"));
  });

  // Guide 3-tier migration prompt generator
  document.querySelectorAll("[data-migrate-tier]").forEach(btn => {
    btn.addEventListener("click", () => renderMigrateTier(btn.getAttribute("data-migrate-tier") || "standard"));
  });
  const copyMigrateBtn = document.getElementById("copy-migrate-prompt");
  if (copyMigrateBtn) {
    copyMigrateBtn.addEventListener("click", async () => {
      const txt = document.getElementById("migrate-prompt-text")?.textContent || "";
      if (!txt) return;
      try {
        await navigator.clipboard.writeText(txt);
        copyMigrateBtn.textContent = dict[lang].copied;
        setTimeout(() => { copyMigrateBtn.textContent = dict[lang].gdCopyPrompt; }, 1600);
      } catch {}
    });
  }

  // Guide Cloudflare Relay prompt generator
  document.querySelectorAll("[data-relay-mode]").forEach(btn => {
    btn.addEventListener("click", () => renderRelayMode(btn.getAttribute("data-relay-mode") || "workers_dev"));
  });
  const copyRelayBtn = document.getElementById("copy-relay-prompt");
  if (copyRelayBtn) {
    copyRelayBtn.addEventListener("click", async () => {
      const txt = document.getElementById("relay-prompt-text")?.textContent || "";
      if (!txt) return;
      try {
        await navigator.clipboard.writeText(txt);
        copyRelayBtn.textContent = dict[lang].copied;
        setTimeout(() => { copyRelayBtn.textContent = dict[lang].gdCopyRelayPrompt; }, 1600);
      } catch {}
    });
  }

  // ===== 3. Proof Theater (80s Auto-Rollback <-> 7-Day Org Audit) =====
  const proofTabs = Array.from(document.querySelectorAll("[data-proof-tab]"));
  const proofPanes = Array.from(document.querySelectorAll("[data-proof-pane]"));
  const proofSteps = Array.from(document.querySelectorAll("[data-proof-step]"));
  let proofTimers = [];

  proofTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.getAttribute("data-proof-tab"));
      proofTabs.forEach((b, i) => b.classList.toggle("active", i === idx));
      proofPanes.forEach((p, i) => p.classList.toggle("active", i === idx));
    });
  });

  function setProofStep(idx) {
    proofSteps.forEach((s, i) => s.classList.toggle("is-active", i === idx));
  }
  function replayProof() {
    proofTimers.forEach(clearTimeout);
    proofTimers = [];
    proofSteps.forEach(s => s.classList.remove("is-active"));
    proofSteps.forEach((_, idx) => {
      proofTimers.push(setTimeout(() => setProofStep(idx), 160 + idx * 950));
    });
  }
  document.getElementById("replay-proof-btn")?.addEventListener("click", replayProof);
  if (proofSteps.length && !prefersReducedMotion) {
    setInterval(() => {
      if (!proofPanes[0]?.classList.contains("active")) return;
      const cur = proofSteps.findIndex(s => s.classList.contains("is-active"));
      setProofStep((cur + 1) % proofSteps.length);
    }, 2900);
  }

  document.querySelectorAll("[data-audit-apply]").forEach(btn => {
    btn.addEventListener("click", () => {
      const applied = btn.classList.toggle("is-done");
      btn.closest(".audit-prop-card")?.classList.toggle("is-applied", applied);
      const key = btn.getAttribute("data-i18n");
      btn.textContent = applied ? dict[lang].waBtnDone : (key ? dict[lang][key] : "");
    });
  });

  // ===== 4. CLI Typing Effect =====
  const cliOut = document.getElementById("cli-output");
  const cliBtns = Array.from(document.querySelectorAll("[data-cli]"));
  let typeTimer = null;
  function setCli(key, instant) {
    if (!cliOut || !cliSamples[key]) return;
    cliBtns.forEach(b => b.classList.toggle("active", b.getAttribute("data-cli") === key));
    clearInterval(typeTimer);
    const full = cliSamples[key];
    if (instant || prefersReducedMotion) {
      cliOut.textContent = full;
      return;
    }
    cliOut.textContent = "";
    let i = 0;
    typeTimer = setInterval(() => {
      cliOut.textContent += full.slice(i, i + 3);
      i += 3;
      if (i >= full.length) clearInterval(typeTimer);
    }, 15);
  }
  if (cliBtns.length) {
    cliBtns.forEach(b => b.addEventListener("click", () => setCli(b.getAttribute("data-cli"), false)));
    setCli("relay", true);
  }

  // ===== 5. Scroll Reveal =====
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("is-visible"));
  }

  // ===== 6. Clipboard Copy =====
  function wireCopy(btn, getText) {
    btn.addEventListener("click", async () => {
      const txt = getText();
      if (!txt) return;
      try {
        await navigator.clipboard.writeText(txt);
        btn.textContent = dict[lang].copied;
        setTimeout(() => { btn.textContent = dict[lang].copy; }, 1500);
      } catch {}
    });
  }
  document.querySelectorAll("[data-copy]").forEach(btn => wireCopy(btn, () => btn.getAttribute("data-copy") || ""));

  // ===== 7. Dynamic Release & Changelog Hydration =====
  function formatSize(bytes) {
    return bytes && Number.isFinite(bytes) ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : "";
  }
  function escapeHtml(s) {
    return String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  }
  function renderMarkdown(md) {
    const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let inList = false;
    const inline = s => escapeHtml(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { if (inList) { out.push("</ul>"); inList = false; } continue; }
      if (line.startsWith("### ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<h3>${inline(line.slice(4))}</h3>`); }
      else if (line.startsWith("## ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<h2>${inline(line.slice(3))}</h2>`); }
      else if (line.startsWith("> ")) { if (inList) { out.push("</ul>"); inList = false; } out.push(`<blockquote>${inline(line.slice(2))}</blockquote>`); }
      else if (line.startsWith("- ") || line.startsWith("* ")) { if (!inList) { out.push("<ul>"); inList = true; } out.push(`<li>${inline(line.slice(2))}</li>`); }
      else { if (inList) { out.push("</ul>"); inList = false; } out.push(`<p>${inline(line)}</p>`); }
    }
    if (inList) out.push("</ul>");
    return out.join("\n");
  }

  async function hydrateLatest() {
    try {
      const resp = await fetch("/updates/latest.json");
      if (!resp.ok) return;
      const m = await resp.json();
      const ver = m.version ? `v${m.version}` : "";
      if (ver) {
        const badge = document.getElementById("comp-ver-badge");
        if (badge) badge.textContent = ver;
      }
      const arm = m.platforms?.["darwin-arm64"];
      const dmgUrl = m.downloads?.["darwin-arm64"] || (ver ? `/updates/download/${ver}/A.ME-${m.version}-arm64.dmg` : "");
      for (const id of ["nav-download-btn", "primary-download-btn", "dl-mac-arm64-dmg", "final-download-btn"]) {
        const el = document.getElementById(id);
        if (el && dmgUrl) el.setAttribute("href", dmgUrl);
      }
      const zip = document.getElementById("dl-mac-arm64-zip");
      if (zip && arm?.url) zip.setAttribute("href", arm.url);
      if (arm?.sha256) {
        const box = document.getElementById("sha-box");
        const val = document.getElementById("sha-value");
        const btn = document.getElementById("sha-copy-btn");
        if (box && val) {
          val.textContent = `SHA-256 (.zip): ${arm.sha256}`;
          box.style.display = "flex";
          if (btn) wireCopy(btn, () => arm.sha256);
        }
      }
    } catch {}
  }

  async function hydrateChangelog() {
    const root = document.getElementById("changelog-root");
    if (!root) return;
    try {
      const resp = await fetch("/updates/releases.json");
      const releases = resp.ok ? await resp.json() : [];
      if (!Array.isArray(releases) || !releases.length) {
        root.innerHTML = `<div class="release-card"><p style="margin:0;color:var(--muted)">${escapeHtml(dict[lang].clEmpty)}</p></div>`;
        return;
      }
      root.innerHTML = releases.map(rel => {
        const date = rel.publishedAt ? new Date(rel.publishedAt).toISOString().slice(0, 10) : "";
        const assets = (rel.assets || [])
          .filter(a => a && a.name && !a.name.endsWith(".blockmap"))
          .map(a => `<a class="ghost-badge" href="${escapeHtml(a.url)}">${escapeHtml(a.name)}${a.size ? ` · ${formatSize(a.size)}` : ""}</a>`)
          .join("");
        return `
          <article class="release-card">
            <div class="release-head">
              <h2>${escapeHtml(rel.name || rel.tag)}</h2>
              <div style="display:flex;gap:10px;align-items:center">
                <span class="mono" style="font-size:12px;color:${rel.prerelease ? "#fb7185" : "#34d399"}">${rel.prerelease ? "BETA" : "STABLE"}</span>
                ${date ? `<span class="mono" style="font-size:12.5px;color:var(--dim)">${escapeHtml(date)}</span>` : ""}
              </div>
            </div>
            <div class="release-body">${renderMarkdown(rel.body)}</div>
            ${assets ? `<div class="release-assets">${assets}</div>` : ""}
          </article>
        `;
      }).join("");
    } catch {
      root.innerHTML = `<div class="release-card"><p style="margin:0;color:var(--muted)">${escapeHtml(dict[lang].clEmpty)}</p></div>`;
    }
  }

  async function hydrateStars() {
    const els = document.querySelectorAll("[data-gh-stars]");
    if (!els.length) return;
    const repo = "amesh-dev/A.ME";
    const cacheKey = `ame_gh_stars_${repo}`;
    const formatStars = n => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : String(n));
    const apply = count => {
      if (!Number.isFinite(count) || count < 25) return;
      const text = formatStars(count);
      els.forEach(el => {
        el.textContent = text;
        el.hidden = false;
      });
    };
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || "null");
      if (cached && Date.now() - cached.ts < 600_000) {
        apply(cached.count);
        return;
      }
      const resp = await fetch(`https://api.github.com/repos/${repo}`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!resp.ok) return;
      const data = await resp.json();
      const count = Number(data?.stargazers_count);
      if (Number.isFinite(count)) {
        sessionStorage.setItem(cacheKey, JSON.stringify({ count, ts: Date.now() }));
        apply(count);
      }
    } catch {}
  }

  void hydrateLatest();
  void hydrateStars();
  if (document.body.getAttribute("data-page") === "changelog") void hydrateChangelog();
})();
