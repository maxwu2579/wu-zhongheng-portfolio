export const smartTrackCapabilities = [
  "SICK 相机 TCP 接收 OCR 结果，按版本化产品规则判定 PASS / RED / NO_READ",
  "三菱 PLC（MX Component）状态读取与剔除联动",
  "Machine 页面：把触摸屏上的参数、配方、报警、计数与轴控制做进软件（台架验证）",
  "批次锁定与追溯、历史检索、可配置 Excel / CSV 导出模板",
  "SAP 拣货单经 SFTP 自动导入，批次解锁后自动回传",
  "账号与按工厂权限、审计日志、离线授权与机器锁",
  "FakeCamera / FakePLC 模拟环境，脱离现场设备完成验证",
];

export const jarvisCapabilities = [
  "规划 Agent：一句话生成可编辑的多步计划，人工核对后原子创建",
  "LLM 只输出结构化建议，后端 Pydantic 校验 + 工具白名单，不直接写库",
  "文档 RAG：FTS5 / BM25 + 向量混合检索（RRF），后端分配引用，证据不足拒答",
  "长期记忆提案确认、历史回忆与历史搜索",
  "提醒 Worker：租约领取、at-least-once + 去重、每日简报",
  "语音对话（本地 Whisper）与 Tailscale 私网手机访问",
  "机械臂控制（模拟驱动）：预览 → 确认 → 执行，随时一键停止",
];

export const auraplexCapabilities = [
  "订单生产看板与时间线：按部门、阶段跟踪每张订单",
  "物料价格表、采购单与原子入库、月度采购趋势",
  "报价单按物料价格表生成并打印，历史采购批量导入",
  "WhatsApp Business 集成：会话、群聊、新客户配额、统一公司资料与拉黑策略",
  "报销、请假、用车等审批申请与业务仪表盘",
  "部门问题上报（附图片）与个人「今日任务」",
  "删除操作按权限分级校验，并写入审计记录",
];

export const skills = [
  {
    title: "AI / LLM",
    description: "围绕可验证回答、人工确认与 Agent 工程化构建应用。",
    items: ["Agent", "Tool / Function Calling", "Structured Output", "RAG", "Hybrid Retrieval", "Reranking", "Memory", "Whisper", "Langfuse", "DeepSeek / OpenAI API"],
  },
  {
    title: "Backend",
    description: "从 API、异步 Worker 到数据库迁移与可靠执行。",
    items: ["Python", "FastAPI", "Node.js", "REST API", "SSE", "asyncio", "SQLAlchemy", "Alembic", "pytest"],
  },
  {
    title: "Frontend / Desktop",
    description: "Web 业务系统与工业现场桌面客户端。",
    items: ["TypeScript", "React", "Next.js", "Svelte", "Vue 3", "C# / WinForms", "xUnit"],
  },
  {
    title: "工业自动化",
    description: "把软件接到相机、PLC 与企业系统上。",
    items: ["SICK 相机 / TCP", "三菱 PLC / MX Component", "汇川 / 台达 HMI", "配方与报警", "SAP 拣货单", "SFTP / EDI"],
  },
  {
    title: "Data / DevOps",
    description: "覆盖数据存储、部署、私网访问与交付。",
    items: ["PostgreSQL", "SQLite", "ChromaDB", "Docker", "Tailscale", "APISIX", "Git / GitHub", "Microsoft Graph"],
  },
  {
    title: "AI 辅助工程 / 证书",
    description: "用 AI 编程工具提速，同时保持代码可审查。",
    items: ["Claude Code 自定义 Skill", "AI 辅助代码审查", "AWS Cloud Practitioner (2024)", "中文：母语", "英语：工作语言（全英文授课）"],
  },
];

export const manualPipeline = [
  { kind: "input", label: "INPUT", title: "工程文件", items: ["三菱 GX Works2", "汇川 AutoShop", "台达 DOPSoft", "汇川 InoTouch"] },
  { kind: "core", label: "plc-decode", title: "解析成可读文本", items: ["带注释的指令表", "画面 / 按钮 / 宏", "报警与配方", "变量表"] },
  { kind: "out", label: "plc-ladder-page", title: "交互梯形图网页", items: ["按程序分段画梯级", "每段中文讲解", "软元件搜索高亮"] },
  { kind: "out", label: "plc-program-review", title: "内部审查备注", items: ["漏复位的自锁", "触摸屏地址错误", "模板残留 / 未用功能"] },
  { kind: "out", label: "machine-manual", title: "中英文说明书", items: ["Word + PDF 双语", "按标注修订", "检查后封版"] },
];

export const manualRules = [
  "说明书只写功能怎么用，不写程序原理",
  "客户版与内部审查备注严格分开",
  "封版前脚本检查：交叉引用、内部内容、寄存器名、英文版残留中文",
];

export const navigation = [
  { id: "projects", label: "项目" },
  { id: "other-projects", label: "其他项目" },
  { id: "experience", label: "实习经历" },
  { id: "skills", label: "技能" },
  { id: "education", label: "教育背景" },
  { id: "contact", label: "联系方式" },
];
