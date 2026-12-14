import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpenCheck,
  BriefcaseBusiness,
  Boxes,
  FileSearch,
  CheckCircle2,
  Download,
  Mail,
  Lock,
  MapPin,
  Workflow,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { RevealObserver } from "@/components/RevealObserver";
import { ScreenshotFigure } from "@/components/ScreenshotFigure";
import { SectionHeading } from "@/components/SectionHeading";
import { auraplexCapabilities, jarvisCapabilities, manualPipeline, manualRules, skills, smartTrackCapabilities } from "./data";

const externalProps = { target: "_blank", rel: "noopener noreferrer" } as const;

function GithubMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.2.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5 .1 3.8.5 3.8.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 8 18v4" />
      <path d="M8 19c-3 .9-3-1.5-4-2" />
    </svg>
  );
}

function Tag({ children, tone = "blue" }: { children: React.ReactNode; tone?: "blue" | "teal" | "violet" | "neutral" }) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}

function CapabilityList({ items }: { items: string[] }) {
  return (
    <ul className="capability-list">
      {items.map((item) => (
        <li key={item}><CheckCircle2 size={17} aria-hidden="true" />{item}</li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <RevealObserver />
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="hero" id="top">
        <div className="container hero-grid">
          <div className="hero-copy reveal is-visible">
            <div className="availability"><span />2027 届 · AI 应用 / Agent 工程</div>
            <p className="hero-kicker">WU ZHONGHENG / 吴忠衡</p>
            <h1>
              把 AI 和软件，
              <span>落进真实业务现场。</span>
            </h1>
            <p className="hero-role">AI 应用 / Agent / 工业软件</p>
            <p className="hero-summary">
              信息科技本科生，在工业自动化公司实习。做过对接 OCR 相机与三菱 PLC 的产线追溯系统、带人工确认的个人 AI Agent，以及基于 Huly 二次开发的企业业务平台。关注让 AI 的每一步都可检查、可确认、可追溯。
            </p>
            <div className="hero-meta">
              <span>Taylor&apos;s University</span>
              <i aria-hidden="true" />
              <span>信息科技学士</span>
              <i aria-hidden="true" />
              <span>预计 2027.04 毕业</span>
            </div>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">查看项目 <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="secondary-button" href="https://github.com/maxwu2579" {...externalProps}><GithubMark size={17} />GitHub</a>
              <a className="text-button" href="/resume/wu-zhongheng-resume-2027-ai.pdf" download><Download size={17} aria-hidden="true" />下载简历</a>
            </div>
            <div className="hero-contact">
              <a href="mailto:2579561724@qq.com"><Mail size={16} aria-hidden="true" />2579561724@qq.com</a>
              <a href="https://github.com/maxwu2579" {...externalProps}><GithubMark size={16} />github.com/maxwu2579</a>
            </div>
          </div>

          <div className="hero-system reveal is-visible" aria-label="技术方向概览">
            <div className="system-topbar"><span /><span /><span /><em>AI APPLICATION SYSTEM</em></div>
            <div className="system-body">
              <div className="signal-card signal-input">
                <span>01 / FACTORY</span>
                <strong>Smart Track V2</strong>
                <p>OCR 相机 · 三菱 PLC · SAP 追溯</p>
              </div>
              <div className="system-line"><span>trace</span><i /></div>
              <div className="signal-card signal-core">
                <span>02 / AGENT</span>
                <strong>JARVIS</strong>
                <p>Planning · Memory · RAG · Human-in-the-loop</p>
                <div className="core-metrics"><b>Spec-driven phases</b><strong>16A</strong><em>AND COUNTING</em></div>
              </div>
              <div className="system-line"><span>operate</span><i /></div>
              <div className="signal-card signal-output">
                <span>03 / BUSINESS</span>
                <strong>Auraplex Platform</strong>
                <p>订单 · 采购 · 报价 · WhatsApp</p>
              </div>
            </div>
            <div className="system-footer"><span><i />Simulation &amp; review ready</span><span>Python · TypeScript · C#</span></div>
          </div>
        </div>
      </header>

      <Navbar />

      <main>
        <section className="section projects-section" id="projects">
          <div className="container">
            <SectionHeading eyebrow="01 / SELECTED WORK" title="项目经历" description="产线、个人助理、企业业务：三个从需求到交付都由我负责的系统。" />
            <p className="enterprise-disclosure reveal">截图均为模拟环境或测试工作区，客户、人名、电话与价格都是演示数据。</p>

            <article className="project project-rag">
              <div className="project-header reveal">
                <div>
                  <div className="tag-row"><Tag>核心项目</Tag><Tag tone="teal">工业软件</Tag><Tag tone="neutral">C# · Python</Tag><Tag tone="neutral"><Lock size={11} aria-hidden="true" />&nbsp;私有仓库</Tag></div>
                  <p className="project-number">PROJECT 01</p>
                  <h3>Smart Track V2 <span>/ 产线 OCR 追溯系统</span></h3>
                  <p className="project-lead">给贴标、包装产线用的 Windows 系统：接收相机 OCR 结果，按产品规则判定合格或剔除，联动 PLC，记录批次追溯，并和客户 SAP 自动交换数据。新版还把触摸屏上的参数、配方和报警做进了软件页面。</p>
                </div>
              </div>

              <div className="project-stats reveal">
                <div><span>Automated tests</span><strong>1,400+</strong><p>pytest + xUnit 测试用例</p></div>
                <div><span>Release</span><strong>v0.11</strong><p>安装包 + 中英文说明书</p></div>
                <div><span>Integrations</span><strong>SICK · 三菱 · SAP</strong><p>相机、PLC、企业系统</p></div>
                <div><span>Validation</span><strong>Simulation-first</strong><p>FakeCamera / FakePLC</p></div>
              </div>

              <div className="stack-line reveal" aria-label="Smart Track V2 技术栈">
                {['C# / WinForms', 'Python', 'FastAPI', 'PostgreSQL', 'Alembic', 'TCP/IP', 'MX Component', 'SFTP', 'pytest', 'xUnit'].map((item) => <span key={item}>{item}</span>)}
              </div>

              <div className="rag-feature-grid">
                <div className="feature-copy reveal">
                  <span className="mini-label">CAPABILITIES</span>
                  <h4>从一次扫描到一条可追溯记录</h4>
                  <p>客户端负责现场操作，后端负责规则判定与持久化；每次扫描的判定依据、剔除请求和操作人都会留下记录。</p>
                  <CapabilityList items={smartTrackCapabilities} />
                </div>
                <ScreenshotFigure
                  src="/images/smart-track-console.png"
                  width={1600}
                  height={804}
                  alt="Smart Track V2 生产控制台：模拟模式下运行中，显示 PASS 判定、扫描结果列表和 PASS / RED / NO_READ 计数"
                  title="生产控制台"
                  description="运行中的批次：每次扫描实时判定，并说明判定依据；RED 结果会发起剔除。"
                  priority
                  className="main-screenshot"
                />
              </div>

              <div className="screenshot-grid">
                <ScreenshotFigure src="/images/smart-track-machine.png" width={1600} height={805} alt="Smart Track V2 Machine 页面：配方、计数、偏移参数、报警和轴控制" title="Machine 页面 / 触摸屏功能软件化" description="把原来触摸屏上的参数、配方、报警和轴控制搬进软件，没有 PLC 时也能用模拟数据演示。" />
                <ScreenshotFigure src="/images/smart-track-history.png" width={1600} height={804} alt="Smart Track V2 历史页面：按批次、产品、结果筛选扫描记录并导出 Excel" title="历史追溯与导出" description="按批次、产品、结果和时间检索每一次扫描，套用导出模板生成 Excel。" />
              </div>
            </article>

            <article className="project project-jarvis-v2">
              <div className="project-header reveal">
                <div>
                  <div className="tag-row"><Tag tone="violet">持续开发中</Tag><Tag>Agent</Tag><Tag tone="teal">Human-in-the-loop</Tag><Tag tone="neutral"><Lock size={11} aria-hidden="true" />&nbsp;私有仓库</Tag></div>
                  <p className="project-number">PROJECT 02</p>
                  <h3>JARVIS <span>/ 本地优先的个人 AI Agent</span></h3>
                  <p className="project-lead">能规划、记忆、查文档、提醒，还能控制机械臂的个人助理。核心原则是模型只提建议，任何会改变数据或驱动硬件的动作，都要先给人看预览、经确认后才执行。</p>
                </div>
              </div>

              <div className="project-stats reveal">
                <div><span>Iterations</span><strong>Phase 0 → 16A</strong><p>每阶段先写规格再实现</p></div>
                <div><span>Automated tests</span><strong>1,400+</strong><p>pytest 测试用例</p></div>
                <div><span>Migrations</span><strong>19</strong><p>Alembic 管理数据库结构</p></div>
                <div><span>Model</span><strong>DeepSeek</strong><p>OpenAI 兼容网关，可替换</p></div>
              </div>

              <div className="stack-line reveal" aria-label="JARVIS 技术栈">
                {['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'SQLite / PostgreSQL', 'React', 'TypeScript', 'Whisper', 'Tailscale', 'Microsoft Graph'].map((item) => <span key={item}>{item}</span>)}
              </div>

              <div className="feature-copy reveal jarvis-copy">
                <span className="mini-label">AGENT WORKFLOW</span>
                <h4>先提案，再确认，最后执行</h4>
                <CapabilityList items={jarvisCapabilities} />
              </div>

              <div className="gallery-3">
                <ScreenshotFigure src="/images/jarvis-planning.png" width={890} height={1080} alt="JARVIS 规划 Agent：一句话生成三项任务的可编辑计划，无法自动核对的时间需要人工勾选确认" title="规划 Agent / 人工核对" description="一句话生成多步计划；模型拿不准的时间标红，必须人工核对后才能创建。" />
                <ScreenshotFigure src="/images/jarvis-document-qa.png" width={890} height={1060} alt="JARVIS 文档问答：混合检索后回答，附 C1 到 C3 引用证据和原文片段" title="文档问答 / 引用证据" description="只根据检索到的文档回答，C1、C2 等引用由后端分配，模型无法伪造。" />
                <ScreenshotFigure src="/images/jarvis-robot.png" width={920} height={730} alt="JARVIS 机械臂面板：模拟驱动执行抓取放置任务，显示进度和停止按钮" title="机械臂控制 / 模拟驱动" description="确认后才执行，面板实时显示进度，随时一键停止；当前为模拟驱动。" />
              </div>
            </article>

            <article className="project project-auraplex">
              <div className="project-header reveal">
                <div>
                  <div className="tag-row"><Tag>二次开发</Tag><Tag tone="teal">全栈</Tag><Tag tone="neutral">基于 Huly · EPL-2.0</Tag></div>
                  <p className="project-number">PROJECT 03</p>
                  <h3>Auraplex Platform <span>/ 企业业务平台</span></h3>
                  <p className="project-lead">在开源 Huly 平台上二次开发，做成公司自己的业务系统：订单生产跟踪、物料采购与报价、审批，以及直接在系统里收发客户 WhatsApp 消息。</p>
                </div>
                <a className="project-link" href="https://github.com/maxwu2579/auraplex" aria-label="查看 Auraplex Platform GitHub 仓库" {...externalProps}><GithubMark size={19} />查看源码<ArrowUpRight size={16} /></a>
              </div>

              <div className="project-stats reveal">
                <div><span>Workflow</span><strong>订单 → 入库</strong><p>生产看板、采购入库、报价打印</p></div>
                <div><span>Modules</span><strong>6+</strong><p>订单、采购、报价、审批等</p></div>
                <div><span>Integration</span><strong>WhatsApp</strong><p>会话、群聊、配额与资料</p></div>
                <div><span>Delivery</span><strong>Docker images</strong><p>按版本发布镜像</p></div>
              </div>

              <div className="stack-line reveal" aria-label="Auraplex Platform 技术栈">
                {['TypeScript', 'Svelte', 'Node.js', 'Huly Platform', 'Docker', 'WhatsApp'].map((item) => <span key={item}>{item}</span>)}
              </div>

              <div className="rag-feature-grid">
                <div className="feature-copy reveal">
                  <span className="mini-label">BUSINESS MODULES</span>
                  <h4>把公司日常流程搬进一个系统</h4>
                  <p>在大型开源 Monorepo 上做功能开发：读懂原有插件架构，新增业务模块，同时保持和上游一致的权限与数据模型。</p>
                  <CapabilityList items={auraplexCapabilities} />
                </div>
                <ScreenshotFigure
                  src="/images/auraplex-orders-board.png"
                  width={1920}
                  height={1080}
                  alt="Auraplex 生产看板：订单按待接手、进行中、卡在审批分列，显示负责部门和已用天数"
                  title="生产看板"
                  description="订单按待接手、进行中、卡在审批 / 等付款分列，显示负责部门和已用天数。"
                  className="main-screenshot"
                />
              </div>

              <div className="screenshot-grid">
                <ScreenshotFigure src="/images/auraplex-whatsapp.png" width={1920} height={1080} alt="Auraplex WhatsApp Business 会话：在系统内收发客户消息，右侧为客户资料和快捷操作" title="WhatsApp 客户会话" description="在系统里直接回复客户 WhatsApp，右侧是客户资料、拉黑和通话记录等操作。" />
                <ScreenshotFigure src="/images/auraplex-dashboard.png" width={1920} height={1080} alt="Auraplex 业务仪表盘：审批与订单数据的趋势线、环形图和员工排行" title="业务仪表盘" description="审批和订单数据自动汇总成趋势、类型分布和员工排行，可按时间、员工、部门筛选。" />
              </div>
            </article>
          </div>
        </section>

        <section className="section other-section" id="other-projects">
          <div className="container">
            <div className="other-projects">
              <div className="subsection-title reveal"><span>02 / ALSO BUILT</span><h3>其他项目</h3></div>
              <article className="skill-feature reveal">
                <div className="skill-feature-head">
                  <div className="small-project-icon"><Workflow /></div>
                  <div>
                    <span className="mini-label">AI 辅助工程 · CLAUDE CODE SKILL</span>
                    <h4>PLC 与设备说明书自动化</h4>
                    <p>设备的 PLC 与触摸屏工程只能用厂商软件打开，写说明书前得先把程序逐段读懂。我把“读程序 → 查隐患 → 写说明书”拆成 4 个 Claude Code Skill，让 AI 按固定流程和检查清单，把工程文件变成可交付的中英文文档。</p>
                  </div>
                </div>
                <div className="skill-pipeline" aria-label="处理流程">
                  {manualPipeline.map((stage, index) => (
                    <div className={`pipeline-stage pipeline-${stage.kind}`} key={stage.title}>
                      <span>{String(index + 1).padStart(2, "0")} / {stage.label}</span>
                      <strong>{stage.title}</strong>
                      <ul>{stage.items.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                  ))}
                </div>
                <div className="skill-feature-stats">
                  <div><strong>4</strong><p>个自定义 Skill</p></div>
                  <div><strong>4 类</strong><p>PLC / 触摸屏工程格式</p></div>
                  <div><strong>4 台</strong><p>贴标 / 包装设备已处理</p></div>
                  <div><strong>v1.0</strong><p>中英文说明书已封版</p></div>
                </div>
                <div className="skill-feature-foot">
                  <ul>{manualRules.map((rule) => <li key={rule}><CheckCircle2 size={15} aria-hidden="true" />{rule}</li>)}</ul>
                  <div className="mini-stack"><span>Claude Code Skills</span><span>Python</span><span>Node.js docx</span><span>SVG</span><span>Word / PDF</span></div>
                  <p className="skill-feature-note"><Lock size={14} aria-hidden="true" />涉及客户设备资料，不公开源码与文档；可用授权示例现场演示。</p>
                </div>
              </article>
              <article className="small-project reveal">
                <div className="small-project-icon"><FileSearch /></div>
                <div><h4>AI Knowledge Server / MAX</h4><p>面向真实文档问答的 RAG 系统：混合检索 + RRF 融合 + Cross-Encoder 重排，回答附文件与页码引用，证据不足时拒答；用 Langfuse 追踪全链路，最佳离线实验 Evidence Recall@5 为 21/21。</p><div className="mini-stack"><span>Python</span><span>FastAPI</span><span>ChromaDB</span><span>Cross-Encoder</span><span>Langfuse</span><span>Next.js</span></div></div>
                <a href="https://github.com/maxwu2579/ai-knowledge-server" aria-label="查看 AI Knowledge Server GitHub 仓库" {...externalProps}><GithubMark /> <ArrowUpRight /></a>
              </article>
              <article className="small-project reveal">
                <div className="small-project-icon"><Boxes /></div>
                <div><h4>Material Requirement &amp; Stock Checker</h4><p>读取产品 BOM 与库存 Excel，按计划产量计算物料需求，区分缺料、数据异常与库存充足，并导出可复查的 Excel 报告；v1.0.0 已发布为 Windows 安装包。</p><div className="mini-stack"><span>Python</span><span>Excel</span><span>SQLite</span><span>PyInstaller</span></div></div>
                <a href="https://github.com/maxwu2579/Auraplex_Material_Stock_Checker" aria-label="查看 Material Checker GitHub 仓库" {...externalProps}><GithubMark /> <ArrowUpRight /></a>
              </article>
              <article className="small-project reveal">
                <div className="small-project-icon"><BookOpenCheck /></div>
                <div><h4>AI 代码差异审查服务</h4><p>企业技术作业，按给定接口规格独立实现。异步代码审查 HTTP 服务，接收 unified diff 后按文件边界分块扫描并生成结构化结果；支持轮询与 SSE，并实现幂等键、内容缓存、限流及并发控制。</p><div className="mini-stack"><span>Python</span><span>FastAPI</span><span>asyncio</span><span>SSE</span><span>DeepSeek API</span></div></div>
                <a href="https://github.com/maxwu2579/diff-review-service" aria-label="查看 AI 代码差异审查服务 GitHub 仓库" {...externalProps}><GithubMark /> <ArrowUpRight /></a>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container">
            <SectionHeading eyebrow="03 / EXPERIENCE" title="实习经历" description="在工业自动化公司里，把产线、设备文档和日常业务都做成可交付的软件。" />
            <article className="experience-card reveal">
              <div className="experience-mark"><BriefcaseBusiness /></div>
              <div className="experience-main">
                <span className="mini-label">2026.09 — 至今</span>
                <h3>Auraplex Sdn. Bhd.</h3>
                <p className="experience-role">AI / 软件开发实习生 · 承担主要软件开发工作</p>
                <p className="experience-location"><MapPin size={16} />Selangor, Malaysia</p>
              </div>
              <ul>
                <li><strong>产线追溯系统：</strong>独立负责 Smart Track V2 的客户端与后端开发，对接 SICK 相机、三菱 PLC 和客户 SAP（SFTP 拣货单），把触摸屏的参数、配方与报警做进软件页面，交付安装包与中英文说明书。</li>
                <li><strong>企业业务平台：</strong>基于开源 Huly 二次开发公司业务系统，在大型 Monorepo 中新增订单看板、采购与报价、审批仪表盘和 WhatsApp 客户沟通等模块。</li>
                <li><strong>AI 辅助工程：</strong>编写 4 个 Claude Code 自定义 Skill，不依赖厂商软件解析三菱、汇川 PLC 与台达、汇川触摸屏工程，生成梯形图网页、内部程序审查备注和中英文设备说明书；已用于 4 台设备，并打包成含安装脚本、范例与自动检查的工具包，方便同事复用。</li>
                <li><strong>AI / RAG 评测：</strong>围绕企业文档检索验证 Embedding、Reranker 与本地推理方案，记录检索质量、延迟和资源需求，整理技术建议。</li>
                <li><strong>业务工具：</strong>开发 BOM 与库存核对工具，按生产数量计算物料需求，区分缺料与数据异常并导出 Excel 报告。</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="container">
            <SectionHeading eyebrow="04 / TOOLKIT" title="技术技能" description="不以熟练度百分比包装能力，用项目中实际使用过的技术呈现工程范围。" />
            <div className="skills-grid">
              {skills.map((group, index) => (
                <article className="skill-card reveal" key={group.title}>
                  <span>0{index + 1}</span><h3>{group.title}</h3><p>{group.description}</p>
                  <div>{group.items.map((item) => <em key={item}>{item}</em>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="education">
          <div className="container">
            <SectionHeading eyebrow="05 / EDUCATION" title="教育背景" />
            <article className="education-card reveal">
              <div className="education-year"><span>预计毕业</span><strong>2027.04</strong></div>
              <div><span className="mini-label">UNIVERSITY</span><h3>Taylor&apos;s University</h3><p>信息科技学士</p></div>
              <div className="education-location"><MapPin size={18} /><span>马来西亚<br /><b>梳邦再也</b></span></div>
            </article>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="container footer-grid reveal">
          <div><span className="mini-label">LET&apos;S CONNECT</span><h2>一起把 AI 能力<br />落到真实系统里。</h2></div>
          <div className="footer-info">
            <strong>吴忠衡</strong><p>AI 应用研发 / Agent / AI Backend</p>
            <a href="mailto:2579561724@qq.com"><Mail size={17} />2579561724@qq.com</a>
            <a href="https://github.com/maxwu2579" {...externalProps}><GithubMark size={17} />github.com/maxwu2579<ArrowUpRight size={15} /></a>
            <a className="primary-button" href="/resume/wu-zhongheng-resume-2027-ai.pdf" download><Download size={17} />下载简历</a>
          </div>
        </div>
        <div className="container footer-bottom"><span>© 2026 吴忠衡</span><Link href="#top">返回顶部 ↑</Link></div>
      </footer>
    </>
  );
}
