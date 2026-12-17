(() => {
  const COMMUNITY_LINKS = { x: "", discord: "" };
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const dict = {
    en: {
      navControlPlane: "Control Plane",
      navInside: "Capabilities",
      navProof: "Autonomy",
      navCli: "CLI & Deploy",
      navChangelog: "Changelog",
      navDownload: "Download",
      heroTitle: 'Orchestrate Everything.<br /><em class="accent-shimmer">Command Anywhere.</em>',
      heroSub: "Unite Antigravity, Codex & Claude Code across your machines — live from desktop to pocket.",
      heroCta: "Download for macOS",
      heroTrust: "Local-first · BYO subscriptions · Zero-VPN E2EE",
      heroScroll: "A look inside",
      heroGithub: "GitHub ↗",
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
      dlChangelog: "Changelog →",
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
    },
    zh: {
      navControlPlane: "控制面",
      navInside: "核心能力",
      navProof: "自主进化",
      navCli: "CLI 与部署",
      navChangelog: "更新日志",
      navDownload: "下载",
      heroTitle: '多机编排。<br /><em class="accent-shimmer">随身掌控。</em>',
      heroSub: "跨机调度 Antigravity、Codex 与 Claude Code，桌面与手机端到端加密同频。",
      heroCta: "下载 macOS 版",
      heroTrust: "本地优先 · 复用已有订阅 · 零 VPN 端到端加密",
      heroScroll: "一探究竟",
      heroGithub: "GitHub ↗",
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
      dlChangelog: "更新日志 →",
      dlFeedback: "问题反馈 ↗",
      dlLinuxLabel: "Linux / 无头服务器节点一键安装",
      dlVerifyToggle: "首次打开命令与 SHA-256 校验值",
      closeEyebrow: "为多机并行研发而生",
      closeTitle: '下一次交付，从 <em class="accent-shimmer">A.ME</em> 开始。',
      footerIssues: "问题反馈 ↗",
      copy: "Copy",
      copied: "已复制",
      clEyebrow: "版本历史",
      clTitle: "每一次发布，<em>每一处进化。</em>",
      clLoading: "正在加载版本列表…",
      clEmpty: "暂未发布版本。",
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
    relay: `$ mesh relay deploy --byo-cloudflare\n✓ Exported locked Cloudflare DO Worker\n✓ X25519 + Ed25519 E2EE tunnel online\n✓ Scan QR in A.ME Desktop to pair mobile`,
    transfer: `$ mesh transfer api-owner --node "Mac mini"\n✓ Context, memory & cron synced\n✓ Running 24/7 on Mac mini (0 interruption)\n✓ Native A2A live · MacBook ⇄ Mac mini`,
    discover: `$ mesh discover\n● Mac mini   online   4/20 slots   Gemini 96%  Codex 85%\n● MacBook    online   1/10 slots   Claude 100%\n● gpu-box    online   0/8  slots   E2EE Relay`,
    linux: `$ curl -fsSL https://amesh.dev/install.sh | sh\n$ mesh join --token join_8f2a...c91d --name "gpu-box"\n✓ Headless node online · 0 ports exposed`,
  };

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
    renderTrace(activeNodeId);
    renderRoam(roamMode);
    renderPhoneApproval();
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

  void hydrateLatest();
  if (document.body.getAttribute("data-page") === "changelog") void hydrateChangelog();
})();
