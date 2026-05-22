import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Brain,
  CalendarCheck,
  Check,
  ChevronRight,
  CircleDotDashed,
  Clock3,
  Mic,
  Settings,
  GitBranch,
  Inbox,
  Layers3,
  Moon,
  Plus,
  Radio,
  RefreshCcw,
  Route,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

const copyByLang = {
  en: {
    controls: {
      language: "Language",
      appearance: "Toggle appearance",
      newUser: "New user",
      experienced: "Experienced",
    },
    hero: {
      aria: "Filo app preview",
      liveTitle: "Live execution",
      liveText: "3 tasks running unattended",
      approvalTitle: "Approval held",
      approvalText: "Investor wording requires review",
    },
    bottomNav: ["Sessions", "Memory", "Agent"],
    settings: {
      title: "Settings",
      rows: [
        "Account",
        "Connections",
        "Triggers",
        "Notifications",
        "Customize Agent",
        "Language",
        "Appearance",
        "About",
      ],
    },
    sessions: [
      {
        title: "Series B Fundraising",
        meta: "14 participants",
        status: "Negotiating",
        tint: "teal",
        messages: [
          {
            from: "user",
            text: "Where are we on the Series B follow-ups?",
          },
          {
            from: "agent",
            text: "I am negotiating meeting slots with Sequoia and Lightspeed, holding valuation language for approval, and keeping investor replies concise.",
          },
          {
            from: "user",
            text: "Prioritize warm leads and keep Maya's reply under review until I approve the ARR wording.",
          },
          {
            from: "agent",
            text: "Understood. Warm leads stay first. Maya's reply remains held, and I will update the fundraising memory after approval.",
          },
        ],
      },
      {
        title: "Hiring Founding Partners",
        meta: "8 candidates",
        status: "Screening",
        tint: "iris",
        messages: [
          {
            from: "user",
            text: "What is still open in the founding partner screen?",
          },
          {
            from: "agent",
            text: "I summarized 8 candidate threads, flagged 3 strong fits, and prepared interview prep for the two candidates with operating experience.",
          },
          {
            from: "user",
            text: "Keep the bar high on product judgment and founder-level ownership.",
          },
          {
            from: "agent",
            text: "Applied. I moved product judgment to the top of the scorecard and drafted sharper follow-ups for the next interview loop.",
          },
        ],
      },
      {
        title: "WWDC Launch Coordination",
        meta: "23 threads",
        status: "Executing",
        tint: "gold",
        messages: [
          {
            from: "user",
            text: "Make sure the WWDC launch work keeps moving without me babysitting it.",
          },
          {
            from: "agent",
            text: "I am executing press follow-ups, checking App Review status, and monitoring vendor risk across 23 launch threads.",
          },
          {
            from: "user",
            text: "Escalate anything that could affect embargo timing.",
          },
          {
            from: "agent",
            text: "Will do. Embargo-sensitive items are now high priority, and vendor delays will surface before I send external updates.",
          },
        ],
      },
    ],
    events: [
      "Drafted responses to 6 investor emails",
      "Meeting times negotiated with Sequoia",
      "Vendor escalation detected in launch thread",
      "Follow-up reminders sent automatically",
    ],
    signals: [
      "Investor emails are usually answered within 42 minutes.",
      "Newsletters from 18 senders have never been opened.",
      "Recurring scheduling conflicts detected on Tuesdays.",
    ],
    memories: [
      "Connie prefers concise external communication.",
      "Board materials are usually finalized Sunday evening.",
      "Japan travel windows avoid red-eyes before investor meetings.",
    ],
    memoryPage: {
      label: "Friday, May 22",
      title: "Memory",
      emptyTitle: "Give Filo context to remember",
      emptyBody: "Upload prior decisions, property notes, inbox exports, or operating preferences so Filo can start building durable memory.",
      emptyAction: "Upload memory",
      emptyHints: ["Past threads", "Deal notes", "Preferences"],
      summaryTitle: "Filo is building durable context",
      summaryBody: "Preferences, relationship cues, approval boundaries, and recurring risks become reusable operating memory.",
      active: "Active",
      learning: "Still learning",
      source: "Source trace",
      activeItems: [
        ["Communication", "Max prefers concise external replies with clear next steps.", "High confidence"],
        ["Board cadence", "Board materials tend to finalize on Sunday evening.", "Observed 4 cycles"],
        ["Travel", "Avoid red-eyes before investor meetings unless explicitly approved.", "Travel pattern"],
      ],
      learningItems: [
        ["Investor priority", "Partner replies from Sequoia and a16z are usually handled inside 45 minutes.", "12 threads"],
        ["Approval boundary", "Hold valuation language, hiring offers, and vendor escalations before sending.", "8 holds"],
      ],
      traces: [
        "Compared 90 days of replies and calendar moves",
        "Linked memories to 7 active Sessions",
        "Waiting for approval before automating investor follow-ups",
      ],
    },
    agentPage: {
      title: "Filo Agent",
      used: "used",
      composer: "Message Filo Agent...",
      emptyTitle: "What items should we catch up on?",
      connect: "Connect to your Apps",
      messages: [
        {
          from: "user",
          text: "Find recent emails about leasing or selling the Mission Street property and draft replies for each.",
        },
        {
          from: "agent",
          text: "I found 4 relevant threads from the last 9 days: two broker follow-ups, one leasing inquiry from Northline, and one buyer question about timing.",
        },
        {
          from: "user",
          text: "Prioritize leasing terms first. Keep the sale response warm but noncommittal.",
        },
        {
          from: "agent",
          text: "Updated. Leasing replies now ask for term length, tenant improvements, and target commencement date. The sale reply acknowledges interest without naming a price.",
        },
        {
          from: "user",
          text: "Also check whether anyone asked about subleasing restrictions.",
        },
        {
          from: "agent",
          text: "Found one question from Dalton Real Estate. I added a short answer referencing the consent requirement and flagged it for legal review before sending.",
        },
      ],
    },
    newUser: {
      label: "Friday, May 22",
      title: "Welcome to Filo Agent, Max",
      formed: "Building your memory",
      body: "Filo is learning communication patterns, approval comfort, and relationship priority.",
      signals: "Signals found today",
      automations: "Suggested triggers",
      archiveTitle: "Archive low-signal newsletters",
      archiveBody: "Filo found 18 senders with no opens across 90 days.",
      enable: "Enable",
      holdTitle: "Hold Tuesday conflict drafts",
      holdBody: "Prepare reschedule options, wait for approval before sending.",
      review: "Review",
    },
    experienced: {
      label: "Friday, May 22",
      title: "Workstreams handled",
      executing: "Filo is executing",
      body: "Drafting launch follow-ups, negotiating 3 meetings, monitoring vendor risk.",
      active: "Active sessions",
      approvals: "4 APPROVALS WAITING",
      risk: "Highest risk: Sequoia revised valuation reply",
      recent: "Recent agent actions",
    },
    approvalsSheet: {
      title: "Approvals",
      status: "Waiting before Filo sends",
      empty: "No approvals waiting",
      approve: "Approve & Send",
      edit: "Edit",
      hold: "Discard",
      countLabel: (count) => `${count} APPROVAL${count === 1 ? "" : "S"} WAITING`,
      summaryLabel: (count) => `${count} waiting before Filo sends`,
      items: [
        {
          id: "sequoia-reply",
          title: "Reply to Maya at Sequoia",
          session: "Series B Fundraising",
          risk: "High context",
          reason: "Valuation language changed from the last approved ARR update.",
          excerpt: "We are tracking ahead of plan on enterprise expansion, with the revised model attached for context.",
          draft: {
            to: "Maya Chen",
            subject: "ARR context and updated model",
          },
        },
        {
          id: "vendor-escalation",
          title: "Vendor escalation response",
          session: "WWDC Launch Coordination",
          risk: "Timing risk",
          reason: "The vendor reply could shift embargo timing if sent without confirmation.",
          excerpt: "We can hold the launch asset window until Tuesday, but need confirmation on final delivery by 4 PM before I update the press calendar and notify the partner teams.",
          draft: {
            to: "Northstar Studio",
            subject: "Launch asset delivery window",
          },
        },
        {
          id: "embargo-confirmation",
          title: "Launch embargo confirmation",
          session: "WWDC Launch Coordination",
          risk: "External commitment",
          reason: "Filo paused before confirming a date that affects press coordination.",
          excerpt: "Confirming the embargo stays at 9 AM Pacific unless App Review timing changes. If that window moves, I will send a revised coordination note before any external follow-up goes out.",
          draft: {
            to: "Press partners",
            subject: "WWDC embargo timing",
          },
        },
        {
          id: "calendar-hold",
          title: "Calendar hold release",
          session: "Hiring Founding Partners",
          risk: "Schedule conflict",
          reason: "Releasing the hold affects two candidate loops and Noah's Tuesday focus block.",
          excerpt: "I can release the 2:30 PM hold and offer Thursday morning as the cleaner option, while preserving the candidate prep window and keeping Max's Tuesday focus block intact.",
          draft: {
            to: "Hiring loop",
            subject: "Thursday interview option",
          },
        },
      ],
    },
    approval: {
      label: "Approval queue",
      title: "Held before sending",
      session: "Series B Fundraising",
      context: "High context",
      reply: "Reply to Maya at Sequoia",
      body: "Filo drafted a concise update, softened the ARR forecast, and held the send because valuation language changed.",
      excerpt: "Draft excerpt",
      quote: "“We are tracking ahead of plan on enterprise expansion, with the revised model attached...”",
      approve: "Approve",
      edit: "Edit",
      queue: [
        ["Move Tokyo dinner to Friday", "2 participants affected"],
        ["Archive vendor thread", "Risk score dropped to low"],
      ],
    },
    session: {
      label: "Session",
      title: "Tokyo Investor Trip",
      stats: "6 days · 11 meetings · 4 holds",
      body: "Filo is coordinating calendars, dietary notes, hotel changes, and investor follow-up packets.",
      memory: "Persistent memory in use",
      workflow: "Calendar negotiation",
      waiting: "Waiting on SoftBank EA",
      events: [
        "Drafted agenda for lunch at Marunouchi",
        "Resolved hotel conflict with finance",
        "Prepared follow-up email for Mizuho",
      ],
    },
    reasoning: {
      title: "Visible reasoning",
      compact: ["Observed 37 replies", "Matched investor domain", "Requires approval"],
      full: ["Compared last 9 investor updates", "Detected valuation-sensitive phrase", "Held send for Connie"],
    },
    variant: {
      new: {
        label: "",
        title: "Trust starts with explainability.",
        body: "Filo begins approval-first. It shows what it noticed, why it believes an automation is safe, and which memories are forming before it acts on your behalf.",
      },
      experienced: {
        label: "",
        title: "A workspace with memory for your work.",
        titleLines: ["A workspace", "with memory", "for your work."],
        body: "Filo learns your preferences, approval boundaries, planning cadence, and hidden state from all email threads.",
      },
      interactions: [
        ["Pull to refresh", "New operations fold into the current Session, not a generic inbox."],
        ["Approval-first execution", "Risky actions stop at a native approval sheet with reasoning attached."],
        ["Ambient execution", "Low-risk tasks continue in background with visible trace continuity."],
      ],
    },
    memorySection: {
      label: "Longitudinal collaboration",
      title: "A workspace with memory for your work.",
      body: "Filo learns your preferences, approval boundaries, planning cadence, and hidden state from all email threads.",
    },
  },
  zh: {
    controls: {
      language: "语言",
      appearance: "切换外观",
      newUser: "新用户",
      experienced: "成熟用户",
    },
    hero: {
      aria: "Filo 应用预览",
      liveTitle: "实时执行",
      liveText: "3 个任务正在后台运行",
      approvalTitle: "等待批准",
      approvalText: "投资人措辞需要确认",
    },
    bottomNav: ["会话", "记忆", "Agent"],
    settings: {
      title: "设置",
      rows: [
        "账户",
        "连接",
        "触发器",
        "通知",
        "自定义代理",
        "语言",
        "外观",
        "关于",
      ],
    },
    sessions: [
      {
        title: "B 轮融资",
        meta: "14 位参与者",
        status: "协商中",
        tint: "teal",
        messages: [
          {
            from: "user",
            text: "B 轮融资跟进现在进展到哪里了？",
          },
          {
            from: "agent",
            text: "我正在与 Sequoia 和 Lightspeed 协调会议时间，暂存估值措辞等待批准，并保持投资人回复简洁。",
          },
          {
            from: "user",
            text: "优先处理热度最高的投资人，Maya 的回复等我确认 ARR 措辞后再发。",
          },
          {
            from: "agent",
            text: "明白。高优先级投资人排在前面，Maya 的回复继续暂存，批准后我会更新融资记忆。",
          },
        ],
      },
      {
        title: "招聘创始合伙人",
        meta: "8 位候选人",
        status: "筛选中",
        tint: "iris",
        messages: [
          {
            from: "user",
            text: "创始合伙人筛选还有哪些未处理？",
          },
          {
            from: "agent",
            text: "我已总结 8 个候选人线程，标记 3 位强匹配，并为两位有运营经验的候选人准备了面试材料。",
          },
          {
            from: "user",
            text: "产品判断和创始人级别的 owner 意识要保持高标准。",
          },
          {
            from: "agent",
            text: "已应用。我把产品判断放到评分卡顶部，并为下一轮面试起草了更直接的追问。",
          },
        ],
      },
      {
        title: "WWDC 发布协调",
        meta: "23 个线程",
        status: "执行中",
        tint: "gold",
        messages: [
          {
            from: "user",
            text: "WWDC 发布事项要持续推进，不要等我盯着。",
          },
          {
            from: "agent",
            text: "我正在执行媒体跟进、检查 App Review 状态，并监控 23 个发布线程中的供应商风险。",
          },
          {
            from: "user",
            text: "任何可能影响 embargo 时间的事情都要升级。",
          },
          {
            from: "agent",
            text: "会的。所有与 embargo 相关的事项已设为高优先级，供应商延迟会在我对外更新前先浮出。",
          },
        ],
      },
    ],
    events: [
      "已起草 6 封投资人邮件回复",
      "已与 Sequoia 协调会议时间",
      "在发布线程中检测到供应商升级风险",
      "已自动发送跟进提醒",
    ],
    signals: [
      "投资人邮件通常会在 42 分钟内回复。",
      "18 个新闻邮件发件人在 90 天内从未被打开。",
      "检测到周二反复出现的日程冲突。",
    ],
    memories: [
      "Connie 偏好简洁的对外沟通。",
      "董事会材料通常在周日晚上定稿。",
      "日本行程会避开投资人会议前的红眼航班。",
    ],
    memoryPage: {
      label: "5 月 22 日，星期五",
      title: "记忆",
      emptyTitle: "给 Filo 可记住的上下文",
      emptyBody: "上传过往决策、房产笔记、收件箱导出或工作偏好，Filo 会开始构建长期记忆。",
      emptyAction: "上传记忆",
      emptyHints: ["过往线程", "交易笔记", "个人偏好"],
      summaryTitle: "Filo 正在构建长期上下文",
      summaryBody: "偏好、关系线索、批准边界和反复出现的风险会成为可复用的运营记忆。",
      active: "活跃",
      learning: "仍在学习",
      source: "来源追踪",
      activeItems: [
        ["沟通", "Max 偏好简洁的外部回复，并附上明确下一步。", "高置信度"],
        ["董事会节奏", "董事会材料通常会在周日晚间定稿。", "已观察 4 个周期"],
        ["差旅", "投资人会议前避免红眼航班，除非明确批准。", "差旅模式"],
      ],
      learningItems: [
        ["投资人优先级", "Sequoia 和 a16z 合伙人的回复通常在 45 分钟内处理。", "12 个线程"],
        ["批准边界", "估值措辞、招聘 offer 和供应商升级在发送前需要暂存。", "8 次暂存"],
      ],
      traces: [
        "对比了 90 天回复和日程变更",
        "将记忆连接到 7 个活跃会话",
        "自动化投资人跟进前仍等待批准",
      ],
    },
    agentPage: {
      title: "Filo Agent",
      used: "已使用",
      composer: "给 Filo Agent 发消息...",
      emptyTitle: "我们需要同步哪些事项？",
      connect: "连接你的应用",
      messages: [
        {
          from: "user",
          text: "找出最近关于出租或出售 Mission Street 房产的邮件，并为每封起草回复。",
        },
        {
          from: "agent",
          text: "我找到了过去 9 天内的 4 个相关线程：两封经纪人跟进、一封 Northline 的租赁咨询，以及一封买方关于时间安排的问题。",
        },
        {
          from: "user",
          text: "优先处理租赁条款。出售回复保持友好，但不要承诺太多。",
        },
        {
          from: "agent",
          text: "已更新。租赁回复会询问租期、租户装修和目标起租日期。出售回复确认兴趣，但不会提到价格。",
        },
        {
          from: "user",
          text: "也检查一下有没有人问过转租限制。",
        },
        {
          from: "agent",
          text: "发现 Dalton Real Estate 问过这个问题。我已加入关于同意要求的简短回复，并在发送前标记给法务审核。",
        },
      ],
    },
    newUser: {
      label: "5 月 22 日，星期五",
      title: "欢迎使用 Filo Agent，Max",
      formed: "正在构建你的记忆",
      body: "Filo 正在学习沟通习惯、批准边界和关系优先级。",
      signals: "今日发现的信号",
      automations: "建议的触发器",
      archiveTitle: "归档低价值新闻邮件",
      archiveBody: "Filo 发现 18 个发件人在 90 天内没有打开记录。",
      enable: "启用",
      holdTitle: "暂存周二冲突草稿",
      holdBody: "先准备改期选项，发送前等待确认。",
      review: "查看",
    },
    experienced: {
      label: "5 月 22 日，星期五",
      title: "工作流已处理",
      executing: "Filo 正在执行",
      body: "起草发布跟进、协调 3 场会议，并监控供应商风险。",
      active: "活跃会话",
      approvals: "4 项批准待处理",
      risk: "最高风险：Sequoia 估值回复措辞变更",
      recent: "最近代理动作",
    },
    approvalsSheet: {
      title: "批准",
      status: "Filo 发送前等待确认",
      empty: "暂无待批准事项",
      approve: "批准并发送",
      edit: "编辑",
      hold: "丢弃",
      countLabel: (count) => `${count} 项批准待处理`,
      summaryLabel: (count) => `${count} 项等待确认后发送`,
      items: [
        {
          id: "sequoia-reply",
          title: "回复 Sequoia 的 Maya",
          session: "B 轮融资",
          risk: "高上下文",
          reason: "估值措辞与上次批准的 ARR 更新相比发生变化。",
          excerpt: "我们在企业扩张上进展快于计划，修订后的模型已附上供参考。",
          draft: {
            to: "Maya Chen",
            subject: "ARR 上下文与更新模型",
          },
        },
        {
          id: "vendor-escalation",
          title: "供应商升级回复",
          session: "WWDC 发布协调",
          risk: "时间风险",
          reason: "如果未确认就发送，供应商回复可能影响 embargo 时间。",
          excerpt: "我们可以将发布素材窗口保留到周二，但需要在下午 4 点前确认最终交付，然后我再更新媒体日历并通知相关合作团队。",
          draft: {
            to: "Northstar Studio",
            subject: "发布素材交付窗口",
          },
        },
        {
          id: "embargo-confirmation",
          title: "发布 embargo 确认",
          session: "WWDC 发布协调",
          risk: "外部承诺",
          reason: "在确认会影响媒体协调的日期前，Filo 先暂停等待批准。",
          excerpt: "确认 embargo 维持在太平洋时间上午 9 点，除非 App Review 时间发生变化。如果窗口移动，我会先发送修订后的协调说明，再进行任何对外跟进。",
          draft: {
            to: "媒体合作方",
            subject: "WWDC embargo 时间",
          },
        },
        {
          id: "calendar-hold",
          title: "释放日程暂留",
          session: "招聘创始合伙人",
          risk: "日程冲突",
          reason: "释放该暂留会影响两条候选人流程和 Noah 的周二专注时段。",
          excerpt: "我可以释放下午 2:30 的暂留，并提供周四上午作为更干净的选项，同时保留候选人准备窗口，并维持 Max 的周二专注时段。",
          draft: {
            to: "招聘流程",
            subject: "周四面试选项",
          },
        },
      ],
    },
    approval: {
      label: "批准队列",
      title: "发送前已暂存",
      session: "B 轮融资",
      context: "高上下文",
      reply: "回复 Sequoia 的 Maya",
      body: "Filo 已起草简洁更新，弱化 ARR 预测，并因估值措辞变化而暂缓发送。",
      excerpt: "草稿摘录",
      quote: "“我们在企业扩张上进展快于计划，修订后的模型已附上...”",
      approve: "批准",
      edit: "编辑",
      queue: [
        ["将东京晚餐移至周五", "影响 2 位参与者"],
        ["归档供应商线程", "风险评分已降至低"],
      ],
    },
    session: {
      label: "会话",
      title: "东京投资人行程",
      stats: "6 天 · 11 场会议 · 4 个暂存",
      body: "Filo 正在协调日历、饮食偏好、酒店变更和投资人跟进材料。",
      memory: "正在使用的长期记忆",
      workflow: "日程协商",
      waiting: "等待 SoftBank 助理回复",
      events: [
        "已起草丸之内午餐议程",
        "已与财务解决酒店冲突",
        "已准备 Mizuho 跟进邮件",
      ],
    },
    reasoning: {
      title: "可见推理",
      compact: ["观察 37 封回复", "匹配投资人域名", "需要批准"],
      full: ["对比最近 9 次投资人更新", "检测到估值敏感措辞", "为 Connie 暂停发送"],
    },
    variant: {
      new: {
        label: "",
        title: "信任从可解释开始。",
        body: "Filo 默认先请求批准。它会说明发现了什么、为什么认为自动化安全，以及哪些记忆正在形成。",
      },
      experienced: {
        label: "",
        title: "一个帮你处理邮件和高效运作的智能体",
        body: "Filo 学习个人偏好、关系上下文、批准边界、规划节奏、重复风险，以及通常散落在旧邮件线程中的隐性状态。",
      },
      interactions: [
        ["下拉刷新", "新的运营动作会进入当前会话，而不是普通收件箱。"],
        ["先批准再执行", "高风险动作会停在原生批准面板，并附带推理。"],
        ["环境式执行", "低风险任务在后台继续运行，并保留可见轨迹。"],
      ],
    },
    memorySection: {
      label: "长期协作",
      title: "一个帮你处理邮件和高效运作的智能体",
      body: "Filo 学习个人偏好、关系上下文、批准边界、规划节奏、重复风险，以及散落在旧邮件线程里的隐性状态。",
    },
  },
};

const spring = { type: "spring", stiffness: 180, damping: 22 };

function App() {
  const [theme, setTheme] = useState("dark");
  const [mode, setMode] = useState("experienced");
  const [lang, setLang] = useState("en");

  const isDark = theme === "dark";
  const copy = copyByLang[lang];

  return (
    <div className={`app-shell ${isDark ? "theme-dark" : "theme-light"}`}>
      <AmbientField />
      <Nav theme={theme} setTheme={setTheme} lang={lang} setLang={setLang} copy={copy} />
      <main>
        <VariantShowcase mode={mode} setMode={setMode} theme={theme} copy={copy} />
      </main>
    </div>
  );
}

function AmbientField() {
  return (
    <div className="ambient-field" aria-hidden="true">
      <motion.div
        className="ambient-beam beam-a"
        animate={{ y: [0, -18, 0], opacity: [0.42, 0.66, 0.42] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="ambient-beam beam-b"
        animate={{ x: [0, 24, 0], opacity: [0.2, 0.36, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="grain" />
    </div>
  );
}

function Nav({ theme, setTheme, lang, setLang, copy }) {
  return (
    <motion.nav
      className="nav"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="language-switch" role="tablist" aria-label={copy.controls.language}>
        {[
          ["en", "En"],
          ["zh", "Ch"],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            className={lang === value ? "active" : ""}
            onClick={() => setLang(value)}
          >
            {lang === value && <motion.span layoutId="language-pill" className="language-pill" />}
            <span>{label}</span>
          </button>
        ))}
      </div>
      <button
        className="icon-button"
        type="button"
        aria-label={copy.controls.appearance}
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
      </button>
    </motion.nav>
  );
}

function ModeSwitch({ mode, setMode, copy }) {
  return (
    <div className="mode-switch" role="tablist" aria-label="Preview mode">
      {[
        ["new", copy.controls.newUser],
        ["experienced", copy.controls.experienced],
      ].map(([value, label]) => (
        <button
          key={value}
          type="button"
          className={mode === value ? "active" : ""}
          onClick={() => setMode(value)}
        >
          {mode === value && <span className="mode-pill" />}
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

function PhoneMockup({ variant, theme, copy, scale = "normal" }) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [sessionChat, setSessionChat] = useState(null);
  const [approvalsOpen, setApprovalsOpen] = useState(false);
  const [approvedIds, setApprovedIds] = useState([]);
  const [activeTab, setActiveTab] = useState("sessions");

  useEffect(() => {
    setActiveTab("sessions");
    setSessionChat(null);
    setApprovalsOpen(false);
    setApprovedIds([]);
  }, [variant]);

  const screenKey = `${variant}-${activeTab}`;
  const pendingApprovals = copy.approvalsSheet.items.filter((item) => !approvedIds.includes(item.id));
  const approvalCountLabel = copy.approvalsSheet.countLabel(pendingApprovals.length);

  return (
    <div className={`phone phone-${scale}`}>
      <div className="phone-metal">
        <div className="phone-screen">
          <div className="dynamic-island" />
          <StatusBar />
          <AnimatePresence mode="wait">
            <motion.div
              key={screenKey}
              initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(8px)" }}
              transition={{ duration: 0.32 }}
              className="screen-content"
            >
              {activeTab === "sessions" && variant === "new" && <NewUserScreen copy={copy} onOpenSettings={() => setSettingsOpen(true)} />}
              {activeTab === "sessions" && variant === "experienced" && (
                <ExperiencedScreen
                  copy={copy}
                  approvalCountLabel={approvalCountLabel}
                  onOpenApprovals={() => setApprovalsOpen(true)}
                  onOpenSettings={() => setSettingsOpen(true)}
                  onOpenSessionChat={setSessionChat}
                />
              )}
              {activeTab === "sessions" && variant === "approval" && <ApprovalScreen copy={copy} />}
              {activeTab === "sessions" && variant === "session" && <SessionDetailScreen copy={copy} />}
              {activeTab === "memory" && <MemoryScreen copy={copy} variant={variant} onOpenSettings={() => setSettingsOpen(true)} />}
              {activeTab === "agent" && <AgentScreen copy={copy} variant={variant} onOpenSettings={() => setSettingsOpen(true)} />}
            </motion.div>
          </AnimatePresence>
          <BottomNav active={activeTab} copy={copy} onSelect={setActiveTab} />
          <SettingsSheet
            open={settingsOpen}
            copy={copy.settings}
            onClose={() => setSettingsOpen(false)}
          />
          <SessionChatSheet
            copy={copy}
            session={sessionChat}
            onClose={() => setSessionChat(null)}
          />
          <ApprovalsSheet
            open={approvalsOpen}
            copy={copy.approvalsSheet}
            pendingItems={pendingApprovals}
            onApprove={(id) => setApprovedIds((ids) => [...ids, id])}
            onClose={() => setApprovalsOpen(false)}
          />
        </div>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <div className="status-icons" aria-hidden="true">
        <svg className="cellular-icon" viewBox="0 0 21 14">
          <rect x="1" y="8.5" width="3.2" height="4.5" rx="1.6" />
          <rect x="6.1" y="6" width="3.2" height="7" rx="1.6" />
          <rect x="11.2" y="3.3" width="3.2" height="9.7" rx="1.6" />
          <rect x="16.3" y="1" width="3.2" height="12" rx="1.6" />
        </svg>
        <svg className="wifi-icon" viewBox="0 0 19 14">
          <path d="M2.1 5.2C6.1 1.8 12.9 1.8 16.9 5.2" />
          <path d="M5.2 8.2C7.5 6.35 11.5 6.35 13.8 8.2" />
          <circle cx="9.5" cy="11.1" r="1.12" />
        </svg>
        <svg className="battery-icon" viewBox="0 0 29 14">
          <rect x="1" y="1.7" width="23.3" height="10.6" rx="3.2" />
          <path d="M26.1 5.1v3.8" />
          <rect x="4.1" y="4.2" width="17.1" height="5.6" rx="1.8" />
        </svg>
      </div>
    </div>
  );
}

function BottomNav({ active, copy, onSelect }) {
  const items = [
    ["sessions", Layers3, copy.bottomNav[0]],
    ["memory", Brain, copy.bottomNav[1]],
    ["agent", Sparkles, copy.bottomNav[2]],
  ];
  return (
    <div className="bottom-nav">
      {items.map(([value, Icon, label]) => (
        <button key={value} type="button" className={active === value ? "selected" : ""} onClick={() => onSelect(value)}>
          <Icon size={16} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

function NewUserScreen({ copy, onOpenSettings }) {
  const screen = copy.newUser;

  return (
    <div className="ios-view">
      <ScreenHeader label={screen.label} title={screen.title} icon={<Settings size={17} />} onIconClick={onOpenSettings} />
      <div className="learning-hero">
        <ProgressRing value={68} />
        <div>
          <strong>{screen.formed}</strong>
          <p>{screen.body}</p>
        </div>
      </div>
      <div className="section-label">{screen.signals}</div>
      <div className="signal-stack">
        {copy.signals.map((signal, index) => (
          <motion.div
            className="signal-row"
            key={signal}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.12 }}
          >
            <CircleDotDashed size={15} />
            <span>{signal}</span>
          </motion.div>
        ))}
      </div>
      <div className="section-label">{screen.automations}</div>
      <AutomationCard
        icon={<Inbox size={16} />}
        title={screen.archiveTitle}
        body={screen.archiveBody}
        action={screen.enable}
      />
      <AutomationCard
        icon={<CalendarCheck size={16} />}
        title={screen.holdTitle}
        body={screen.holdBody}
        action={screen.review}
      />
      <ReasoningTrace compact copy={copy} />
    </div>
  );
}

function ExperiencedScreen({ copy, approvalCountLabel, onOpenApprovals, onOpenSettings, onOpenSessionChat }) {
  const screen = copy.experienced;

  return (
    <div className="ios-view">
      <ScreenHeader label={screen.label} title={screen.title} icon={<Settings size={17} />} onIconClick={onOpenSettings} />
      <div className="active-agent">
        <div className="pulse-core">
          <span />
        </div>
        <div>
          <strong>{screen.executing}</strong>
          <p>{screen.body}</p>
          <button className="agent-approval-link" type="button" onClick={onOpenApprovals}>
            {approvalCountLabel}
          </button>
        </div>
      </div>
      <div className="section-label">{screen.active}</div>
      <div className="session-list">
        {copy.sessions.map((session, index) => (
          <motion.div
            key={session.title}
            className={`session-card ${session.tint}`}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, ...spring }}
          >
            <div>
              <strong>{session.title}</strong>
              <span>{session.meta}</span>
            </div>
            <button
              className="session-status-button"
              type="button"
              onClick={() => onOpenSessionChat(session)}
              aria-label={`Open ${session.status} chat for ${session.title}`}
            >
              {session.status}
            </button>
          </motion.div>
        ))}
      </div>
      <div className="section-label">{screen.recent}</div>
      <LiveEventList events={copy.events} />
    </div>
  );
}

function MemoryScreen({ copy, variant }) {
  const screen = copy.memoryPage;
  const fileInputRef = useRef(null);
  const isNewUser = variant === "new";

  return (
    <div className="ios-view memory-view">
      <ScreenHeader
        title={screen.title}
        icon={<Plus size={18} />}
        iconLabel="Upload memory files"
        onIconClick={() => fileInputRef.current?.click()}
      />
      <input
        ref={fileInputRef}
        className="memory-file-input"
        type="file"
        multiple
        accept=".eml,.mbox,.txt,.md,.pdf,.doc,.docx,.csv,.ics,.json"
      />
      {isNewUser ? (
        <div className="memory-empty-state">
          <div className="memory-empty-orb">
            <Brain size={26} />
          </div>
          <h3>{screen.emptyTitle}</h3>
          <p>{screen.emptyBody}</p>
          <button type="button" onClick={() => fileInputRef.current?.click()}>
            <Plus size={15} />
            {screen.emptyAction}
          </button>
        </div>
      ) : (
        <>
          <div className="section-label">{screen.active}</div>
          <div className="memory-card-list">
            {screen.activeItems.map(([type, body], index) => (
              <motion.div
                className="memory-card"
                key={type}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, ...spring }}
              >
                <div>
                  <span>{type}</span>
                  <strong>{body}</strong>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="section-label">{screen.learning}</div>
          <div className="learning-memory-list">
            {screen.learningItems.map(([type, body]) => (
              <div className="learning-memory" key={type}>
                <CircleDotDashed size={15} />
                <div>
                  <span>{type}</span>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ComposerBar({ copy, elevated = false, className = "" }) {
  const screen = copy.agentPage;

  return (
    <div className={`agent-compose ${elevated ? "agent-compose-empty" : ""} ${className}`}>
      <Plus size={15} />
      <span>{screen.composer}</span>
      <Mic size={15} />
    </div>
  );
}

function AgentScreen({ copy, variant }) {
  const screen = copy.agentPage;
  const isNewUser = variant === "new";
  const usage = isNewUser ? "0%" : "25%";

  return (
    <div className="ios-view agent-view">
      <header className="screen-header no-label agent-header">
        <div>
          <h2>{screen.title}</h2>
        </div>
        <div className={`token-usage ${isNewUser ? "token-usage-empty" : ""}`} aria-label={`${usage} token usage`}>
          <span>{usage} {screen.used}</span>
          <i />
        </div>
      </header>
      {isNewUser ? (
        <div className="agent-empty-state">
          <h3>{screen.emptyTitle}</h3>
          <ComposerBar copy={copy} elevated />
          <button type="button">{screen.connect}</button>
        </div>
      ) : (
        <>
          <div className="agent-feed">
            {screen.messages.map((message, index) => (
              <motion.div
                className={`agent-bubble ${message.from}`}
                key={`${message.from}-${message.text}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07, ...spring }}
              >
                <p>{message.text}</p>
              </motion.div>
            ))}
          </div>
          <ComposerBar copy={copy} />
        </>
      )}
    </div>
  );
}

function ApprovalScreen({ copy }) {
  const screen = copy.approval;

  return (
    <div className="ios-view">
      <ScreenHeader label={screen.label} title={screen.title} icon={<ShieldCheck size={17} />} />
      <div className="approval-card high">
        <div className="approval-top">
          <span>{screen.session}</span>
          <em>{screen.context}</em>
        </div>
        <h3>{screen.reply}</h3>
        <p>{screen.body}</p>
        <div className="draft-preview">
          <span>{screen.excerpt}</span>
          <p>{screen.quote}</p>
        </div>
        <div className="approval-actions">
          <button type="button"><Check size={14} /> {screen.approve}</button>
          <button type="button">{screen.edit}</button>
        </div>
      </div>
      <ReasoningTrace copy={copy} />
      <div className="mini-queue">
        {screen.queue.map(([title, meta]) => (
          <QueueItem key={title} title={title} meta={meta} />
        ))}
      </div>
    </div>
  );
}

function SessionDetailScreen({ copy }) {
  const screen = copy.session;

  return (
    <div className="ios-view">
      <ScreenHeader label={screen.label} title={screen.title} icon={<Route size={17} />} />
      <div className="trip-card">
        <div className="map-line">
          <span />
          <i />
          <span />
          <i />
          <span />
        </div>
        <h3>{screen.stats}</h3>
        <p>{screen.body}</p>
      </div>
      <div className="section-label">{screen.memory}</div>
      <div className="memory-list">
        {copy.memories.map((memory) => (
          <div key={memory}>
            <Brain size={15} />
            <span>{memory}</span>
          </div>
        ))}
      </div>
      <div className="workflow-card">
        <div>
          <strong>{screen.workflow}</strong>
          <span>{screen.waiting}</span>
        </div>
        <motion.div className="workflow-progress" initial={{ width: "48%" }} animate={{ width: ["48%", "72%", "58%"] }} transition={{ duration: 5, repeat: Infinity }} />
      </div>
      <LiveEventList events={screen.events} />
    </div>
  );
}

function ScreenHeader({ label, title, icon, onIconClick, iconLabel = "Open settings" }) {
  return (
    <header className={`screen-header ${label ? "" : "no-label"}`}>
      <div>
        {label && <span>{label}</span>}
        <h2>{title}</h2>
      </div>
      {icon && (
        onIconClick ? (
          <button className="screen-header-icon" type="button" onClick={onIconClick} aria-label={iconLabel}>
            {icon}
          </button>
        ) : (
          <div className="screen-header-icon">{icon}</div>
        )
      )}
    </header>
  );
}

function SettingsSheet({ open, copy, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="settings-sheet-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button className="settings-sheet-scrim" type="button" aria-label="Close settings" onClick={onClose} />
          <motion.section
            className="settings-sheet"
            initial={{ y: 220, opacity: 0.92 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 220, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.9 }}
            role="dialog"
            aria-modal="true"
            aria-label={copy.title}
          >
            <header className="settings-sheet-header">
              <h3>{copy.title}</h3>
              <button type="button" onClick={onClose} aria-label="Close settings">
                <X size={15} />
              </button>
            </header>
            <div className="settings-list">
              {copy.rows.map((row) => (
                <button type="button" className="settings-row" key={row}>
                  <span>{row}</span>
                  <ChevronRight size={14} />
                </button>
              ))}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SessionChatSheet({ copy, session, onClose }) {
  return (
    <AnimatePresence>
      {session && (
        <motion.div
          className="settings-sheet-layer session-chat-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button className="settings-sheet-scrim" type="button" aria-label="Close session chat" onClick={onClose} />
          <motion.section
            className="settings-sheet session-chat-sheet"
            initial={{ y: 220, opacity: 0.92 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 220, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.9 }}
            role="dialog"
            aria-modal="true"
            aria-label={session.title}
          >
            <header className="settings-sheet-header session-chat-header">
              <div>
                <span>{session.status}</span>
                <h3>{session.title}</h3>
              </div>
              <button type="button" onClick={onClose} aria-label="Close session chat">
                <X size={15} />
              </button>
            </header>
            <div className="session-chat-feed">
              {session.messages.map((message, index) => (
                <motion.div
                  className={`agent-bubble ${message.from}`}
                  key={`${session.title}-${message.from}-${message.text}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06, ...spring }}
                >
                  <p>{message.text}</p>
                </motion.div>
              ))}
            </div>
            <ComposerBar copy={copy} className="session-chat-compose" />
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ApprovalsSheet({ open, copy, pendingItems, onApprove, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="settings-sheet-layer approvals-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button className="settings-sheet-scrim" type="button" aria-label="Close approvals" onClick={onClose} />
          <motion.section
            className="settings-sheet approvals-sheet"
            initial={{ y: 220, opacity: 0.92 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 220, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.9 }}
            role="dialog"
            aria-modal="true"
            aria-label={copy.title}
          >
            <header className="settings-sheet-header approvals-sheet-header">
              <h3>{copy.title}</h3>
              <button type="button" onClick={onClose} aria-label="Close approvals">
                <X size={15} />
              </button>
            </header>
            <div className="approval-review-list">
              <AnimatePresence initial={false}>
                {pendingItems.length > 0 ? (
                  pendingItems.map((item, index) => (
                    <motion.article
                      className="approval-review-card"
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 24, scale: 0.96 }}
                      transition={{ delay: index * 0.04, ...spring }}
                    >
                      <strong>{item.title}</strong>
                      <p>{item.reason}</p>
                      <div className="approval-excerpt">
                        <div className="draft-meta">
                          <span>To: {item.draft.to}</span>
                          <span>Subject: {item.draft.subject}</span>
                        </div>
                        <span>{item.excerpt}</span>
                      </div>
                      <div className="approval-review-actions">
                        <button type="button" className="primary" onClick={() => onApprove(item.id)}>
                          {copy.approve}
                        </button>
                        <button type="button">{copy.edit}</button>
                        <button type="button">{copy.hold}</button>
                      </div>
                    </motion.article>
                  ))
                ) : (
                  <motion.div
                    className="approval-empty"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={spring}
                  >
                    <ShieldCheck size={28} />
                    <strong>{copy.empty}</strong>
                    <p>{copy.status}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProgressRing({ value }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="progress-ring">
      <svg viewBox="0 0 72 72" aria-label={`${value}% complete`}>
        <circle cx="36" cy="36" r={radius} />
        <motion.circle
          cx="36"
          cy="36"
          r={radius}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ strokeDasharray: circumference }}
        />
      </svg>
      <strong>{value}</strong>
    </div>
  );
}

function AutomationCard({ icon, title, body, action }) {
  return (
    <motion.div className="automation-card" whileTap={{ scale: 0.98 }}>
      <div className="automation-icon">{icon}</div>
      <div>
        <strong>{title}</strong>
        <span>{body}</span>
      </div>
      <button type="button">{action}</button>
    </motion.div>
  );
}

function ReasoningTrace({ copy, compact = false }) {
  const trace = compact ? copy.reasoning.compact : copy.reasoning.full;

  return (
    <div className={`reasoning-trace ${compact ? "compact" : ""}`}>
      <div className="trace-head">
        <GitBranch size={15} />
        <span>{copy.reasoning.title}</span>
      </div>
      {trace.map((item, index) => (
        <div className="trace-step" key={item}>
          <i>{index + 1}</i>
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

function QueueItem({ title, meta }) {
  return (
    <div className="queue-item">
      <span />
      <div>
        <strong>{title}</strong>
        <em>{meta}</em>
      </div>
    </div>
  );
}

function LiveEventList({ events }) {
  return (
    <div className="event-list">
      {events.map((event, index) => (
        <motion.div
          className="event-row"
          key={event}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.16 }}
        >
          <span />
          <p>{event}</p>
          <Clock3 size={13} />
        </motion.div>
      ))}
    </div>
  );
}

function VariantShowcase({ mode, setMode, theme, copy }) {
  const variantCopy = useMemo(() => copy.variant.experienced, [copy]);

  return (
    <section className="variant-section" id="states">
      <div className="variant-copy">
        {variantCopy.label && <p className="eyebrow">{variantCopy.label}</p>}
        <p className="variant-product-label">Filo Agent 3.0</p>
        <h2>
          {variantCopy.titleLines
            ? variantCopy.titleLines.map((line) => (
                <span className="title-line" key={line}>{line}</span>
              ))
            : variantCopy.title}
        </h2>
        <p>{variantCopy.body}</p>
        <ModeSwitch mode={mode} setMode={setMode} copy={copy} />
      </div>
      <div className="variant-devices">
        <PhoneMockup variant={mode} theme={theme} copy={copy} />
      </div>
    </section>
  );
}

export default App;
