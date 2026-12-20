import Image from "next/image";
import { CvMenu } from "./CvMenu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";
import MotionController from "./MotionController";

const navItems = [
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Agentic Engineering", href: "#agentic-engineering" },
  { label: "Skills", href: "#stack" },
  { label: "Education", href: "#education" },
];

const expertise = [
  { number: "01", title: "Backend Systems & API Design", description: "以 Java Spring Boot 為主力，另有 PHP Laravel、Node.js 的獨立專案實務經驗；依專案需求建構 API、domain services、background jobs、權限邊界與第三方服務整合。", stack: "Spring Boot · Laravel · Node.js · Express" },
  { number: "02", title: "Data Consistency & Concurrency", description: "以 transaction、資料列鎖定、advisory lock 與冪等設計維持併發下的資料正確性，並以 Redis＋Lua Token Bucket 實作分來源限流。", stack: "PostgreSQL · MySQL · Redis · Locking · Idempotency · Rate Limiting" },
  { number: "03", title: "Integration & Production Reliability", description: "處理 ECPay 重複 callback、Queue 失敗重試與 Pub/Sub at-least-once 投遞，並以 Docker、GitHub Actions、Jenkins 與 Kubernetes 完成可靠交付與資安事件應變。", stack: "ECPay · Queue · Pub/Sub · Docker · CI/CD · Kubernetes · AWS · GCP" },
];

const experience = [
  {
    period: "2025.03 — PRESENT",
    company: "智神科技有限公司",
    role: "Senior Backend Engineer",
    summary: "負責不同專案架構規劃、技術選型、開發到部署與上線維運；從 0 到 1 交付 B2C 電商、英語影音、第三方支付與醫藥業務平台等不同領域系統。",
    roleScope: "Senior Backend Engineer（管理 4 人以下），負責架構規劃、技術選型、開發、部署與上線維運。",
    projects: "B2C 電商平台、英語影音學習平台、第三方支付與商戶資金管理平台、醫藥業務營運管理平台（CRM／SFA）、NDA／EMG 訊號 AI 分類模型。",
    outcomes: [
      "將過往帶領小團隊的經驗導入，制定 Git Flow、測試流程、上線檢查清單與 AI 開發規範，並以 GitHub Actions、Docker 建置 CI/CD，確保團隊開發與部署方式統一。",
      "串接 ECPay 金流與自動訂閱，以冪等 Callback 與伺服器端計算金額防止重複入帳與竄改。",
      "以 S3 Presigned URL 搭配 Byte-range 串流保護付費影片，透過連結限時失效降低外流風險。",
      "主導 Laravel Livewire RCE（CVE-2025-54068）資安事件應變：交叉比對伺服器日誌與 GitHub Dependabot 弱點警示，於 24 小時內完成後門排查、憑證輪替與移機重建，並導入最小權限與 CSP，事後未再發生入侵事件。",
    ],
  },
  {
    period: "2024.04 — 2025.03",
    company: "璟越科技有限公司",
    role: "Senior Backend Engineer",
    summary: "主導 API 開發與既有功能調整，擔任 4 人小組組長，帶領小組完成高流量通知系統限流。",
    roleScope: "後端工程師（管理 4 人以下），擔任 4 人小組組長，負責分工、時程與核心實作。",
    projects: "大型線上遊戲整合平台的通知系統限流、高頻查詢快取與例行平台功能開發。",
    outcomes: [
      "2 週內帶領小組完成通知系統限流，以 Redis 搭配 Lua Script 實作分來源 Token Bucket，確保取用額度的原子性；針對 6 個上游來源（尖峰約 2,500 則／秒）分別限流，Redis 異常時由 Circuit Breaker 降級為本地限流，上線後未再因單一來源暴量導致系統中斷。",
      "與 IT 協作進行壓力測試，確認可承受約 10,000 TPS（約尖峰流量 4 倍），作為擴充規劃依據。",
      "以 Redis 快取高頻查詢（如限流設定、會員資料），命中率約 90%，P95 回應時間由約 100ms 降至 20ms。",
      "配合 2 週一個 Sprint 的 Scrum 流程進行平台功能開發，撰寫 JUnit、Mockito 單元與整合測試，透過 Jenkins Pipeline 部署至 Kubernetes。",
    ],
  },
  {
    period: "2022.02 — 2024.04",
    company: "九七科技股份有限公司",
    role: "Backend Engineer",
    summary: "在 10 人後端團隊中負責大型線上遊戲整合平台的維運與功能迭代。",
    roleScope: "後端工程師，參與團隊線上異常輪值，並與 DBA 協作改善查詢與報表。",
    projects: "大型線上遊戲整合平台：Google Pub/Sub 注單管線、後台功能與收益報表。",
    outcomes: [
      "於既有 Google Pub/Sub 注單管線（平時約 500 TPS、尖峰約 10 倍）串接新遊戲商，負責 publisher 端 adapter（格式轉換、發布）與 subscriber 端注單寫入，以冪等設計確保 at-least-once 投遞下的帳務正確。",
      "參與線上異常輪值，透過 Elasticsearch、Kibana 定位錯誤並修復，非本團隊問題整理證據後轉交負責團隊。",
      "分析龍虎榜等多表關聯查詢，找出索引未命中原因（如複合索引順序、條件欄位套用函式），調整索引與查詢寫法，查詢時間由約 3 秒降至 300ms。",
      "配合 DBA 將後台收益報表由 MySQL 移至 BigQuery，負責報表 API 改接與新舊數字比對，使大範圍統計不再佔用交易主庫資源。",
      "負責既有平台後台功能開發，並撰寫 JUnit 單元與整合測試，透過 Jenkins Pipeline 部署至 Kubernetes。",
    ],
  },
];

const projects = [
  {
    name: "B2C 電商平台", period: "2025.08 — 2026.02", type: "B2C COMMERCE", client: "諾亞克科技股份有限公司", clientUrl: null, role: "技術負責人／架構規劃、技術選型與團隊分工，負責消費者端 API 與管理後台全端實作", english: "Reliable commerce across payment, logistics, invoicing, and inventory.", summary: "開發可擴充的品牌電商系統，支援商品管理、會員登入、購物車、促銷活動、付款與物流等電商功能。", challenge: "金流與庫存是高風險模組：第三方 callback 可能重送、同時到達或亂序，促銷配額與庫存也可能在競爭下超賣。", built: ["評估開源電商框架後，考量到要自己掌控金物流流程與長期維護的彈性，技術選用 Node.js 建立架構", "規劃系統架構與團隊分工，以 PostgreSQL 和 Google Cloud Storage 建置，串接 ECPay 金物流、LINE／Google OAuth 與三竹簡訊，並訂定 code review 及部署流程", "測試資源集中在金流與庫存的整合測試：設計冪等機制處理 ECPay 重複 callback、交易鎖，並建立高併發測試驗證付款與退款流程", "4 個月正式上線，通過業主驗收測試，50 筆測試訂單都沒有發生重複售賣、重複扣款", "PostgreSQL advisory locks＋unique constraint＋INSERT ON CONFLICT，避免 callback 重送或併發造成重複建單", "Callback 即時查帳，核對付款狀態、金額與 TradeNo，確保資料一致後才建立訂單", "Inbox-like durable callback log＋reconciliation jobs，支援限次 retry、orphan takeover 與下游補送，避免建單或開票永久卡住", "Temporary payment snapshot＋frozen cart，避免付款期間購物車變更造成訂單不一致", "Conditional atomic SQL update＋compensation，避免 Bundle 庫存與 Flash Sale 配額在並行結帳下超賣", "Production container 採最小權限執行，降低資安風險", "Migration fingerprint＋deployment health gate，阻擋不健康 release 與 schema-incompatible rollback", "每日與部署前的 PostgreSQL 加密備份上傳至 GCS，保留資料恢復能力", "透過 GIN index 避免商品搜尋隨資料量增加退化成全表掃描"], tradeoff: "Raw SQL、PostgreSQL locks 與 GIN index 提高了資料庫綁定及索引維護成本，換取並行正確性、可修復性與部署安全。", tags: ["NODE.JS", "POSTGRESQL", "ECPAY", "CONCURRENCY", "DEVOPS"], image: "/projects/commerce-storefront.png", imageAlt: "UARK 電商平台首頁", imageCaption: "UARK STOREFRONT", imageMode: "fit", featured: true,
  },
  {
    name: "第三方支付整合與商戶資金管理平台", englishName: "Soma Pay", period: "2025.07 — 2025.10", type: "PAYMENT ORCHESTRATION", client: null, clientUrl: null, role: "技術負責人／支付核心、CI/CD 與資安事件應變", english: "Convenience-store callback correctness and operational exports.", summary: "整合多家金流供應商的支付平台，提供商戶錢包、代收、代付、餘額查詢、交易明細與結算等功能。", challenge: "多個金流上游的驗簽、Callback、費用與付款期限規格不同，還需處理併發入帳、T+N 結算、商戶通知及大量訂單匯出，避免重複扣款、帳務不一致與記憶體溢位。", built: ["因應快速交付選用 Laravel 建置支付核心，考量開發速度與交易可靠性，以 Queue 非同步處理 Callback 與失敗重試", "遭遇 Livewire RCE（CVE-2025-54068）資安事件：24 小時內完成升級修補、後門排查、憑證輪替與移機重建；事後導入最小權限原則，並建立弱點警示處理流程，此後未再遭入侵", "建立 CI/CD 自動化部署與 rollback 等版本機制", "API 簽名與 Callback 多層驗證，阻擋偽造或資料不一致的交易入帳", "Transaction 與悲觀鎖控管帳務，避免併發造成重複入帳、重複扣款或餘額超扣", "T+N 延遲結算搭配假日與冪等控制，確保款項依約撥付且不重複結算", "Commit 後才通知商戶，搭配簽名、紀錄與人工補發，確保交易狀態可追蹤", "Raw SQL 分批匯出取代 Eloquent 物件載入，降低大量訂單造成的記憶體與 OOM 風險"], tradeoff: "採用同步分批匯出，在維持實作單純的同時控制記憶體用量，但匯出期間仍會占用 Web Request，適合目前的資料規模。", tags: ["LARAVEL", "QUEUE", "WEBHOOK", "SECURITY", "CI/CD"], image: "/projects/soma-pay-logo.png", imageAlt: "Soma Pay 品牌標誌", imageCaption: "SOMA PAY", imageMode: "contain",
  },
  {
    name: "醫藥業務營運管理平台（CRM／SFA）", englishName: "Pingting MBMS", period: "2026.08 — 進行中", type: "MEDICAL CRM / SFA", client: "平廷實業有限公司 PingTin Enterprise Co., LTD.", clientUrl: null, role: "主要商業功能開發，主導團隊 AI 協作開發流程", english: "Auditable settlement workflows and lot-based inventory.", summary: "整合人員、客戶、醫院、藥品、拜訪紀錄、工作計畫、日報及贈品庫存，取代分散的資料與人工彙整流程；技術選用 Spring Boot、Vue 3 與 PostgreSQL，前後端分離、後端採 RESTful API。", challenge: "scheduler 可能重複結算；贈品在領用、調撥與日報同步時可能出現負庫存或失去稽核軌跡。", built: ["保存 batch running／completed／failed，並以 dedup key 防止重複通知", "建立 gift lot、warehouse balance、transfer 與 movement ledger", "以 @Transactional 與資料列鎖定防止贈品庫存在併發領用下出現負庫存，搭配 nonnegative constraints、audit logs 與 owner-based access", "以 @Scheduled 搭配 PostgreSQL Advisory Lock 避免週結算重複執行", "主導團隊 AI 協作開發流程：Spec-Driven 規範、角色分工式多代理（PM、實作、測試、Code Review）與跨模型審查，搭配三道人工審核關卡與 CI 品質防線，約 3 天完成業績報表改接業主正式資料"], tradeoff: "使用 PostgreSQL lock 省去 Redis distributed lock，降低基礎設施成本；domain 擴張後，再逐步把邏輯抽成獨立的 application services。", tags: ["SPRING BOOT", "CONCURRENCY", "INVENTORY", "AUDIT", "AI WORKFLOW"], image: "/projects/pingting-login.png", imageAlt: "Pingting MBMS 登入介面", imageCaption: "PINGTING OPERATIONS", imageMode: "fit",
  },
  {
    name: "EMG 訊號 AI 分類模型（NDA）", englishName: "EMG Signal AI Model Development", period: "2025.04 — 2025.06", type: "BIOSIGNAL CLASSIFICATION", client: null, clientUrl: null, role: "專案負責工程師／資料清洗、訊號標記、特徵工程、模型訓練與驗證", english: "Signal cleaning, feature engineering, and binary classification for valid EMG versus noise.", summary: "負責 EMG 訊號清洗、特徵提取與二元分類流程，自動辨識有效肌電與非肌電／雜訊區段。", challenge: "短暫干擾容易造成訊號品質標記波動；原始 EMG 也需要轉換成穩定、可供模型學習的時域與頻域特徵。", built: ["技術選用 Python，以 NumPy、SciPy 進行訊號處理與特徵工程，並以 PyTorch 建立模型", "以 RMS、MAV 與平滑處理清洗並標記訊號，降低短暫干擾造成的標記波動", "轉換為時域與頻域特徵向量（變異數、平均／中值頻率、頻帶功率比例等），建立可重複使用的前處理流程，並以三層 MLP 進行 EMG／非 EMG 二元分類", "模型訓練與驗證準確率達約 88%－90%，損失值由約 0.5 降至 0.25－0.3，並於 624 筆驗證樣本中正確分類 565 筆，整體準確率約 90.5%"], tradeoff: "第一階段聚焦可重複的 EMG 前處理、特徵化與二元分類；EMG＋IMU 多模態分析及 AI Coach 保留為後續規劃，不列入本階段成果。", tags: ["PYTHON", "PYTORCH", "SIGNAL PROCESSING", "FEATURE ENGINEERING", "MLP"], image: "/projects/nda-project.png", imageAlt: "NDA 專案封面，白底中央顯示 NDA 大字", imageCaption: "NDA · EMG SIGNAL AI", imageMode: "flush",
  },
];

const aiSteps = [
  ["01", "Context & Guardrails", "工程師說明需求與功能、安全、效能邊界；AI 讀取 instructions、schema、tests 與相關 code path。"],
  ["02", "Spec & Decomposition", "透過 AI interview 釐清規格與 failure cases，將情境分配到 unit、integration、concurrency 與 manual tests；工程師確認重要取捨。"],
  ["03", "Bounded Implementation", "AI 依確認的 spec 與既有 pattern，建立小而可驗證的變更；工程師確認實作沒有超出範圍。"],
  ["04", "Ground-truth Verification", "AI／Harness 執行 unit、integration、concurrency、第三方介面檢查與 build，再對照 spec 提出真實證據。"],
  ["05", "Review & Security", "AI 獨立 review，工程師完成 UI／第三方驗收；確認可交付後，AI 依最小功能整理 commits、messages 與 PR 說明，工程師確認後 push／建立 PR。"],
  ["06", "Knowledge Loop", "把重要決策、failure modes、regression tests、runbook、instructions 與 hooks 寫回專案。"],
];

const stackGroups = [
  ["LANGUAGES", "Java · PHP · TypeScript · JavaScript · Python · Go"],
  ["BACKEND", "Spring Boot · Laravel 12 · Node.js · Express · Nuxt/Nitro · REST API"],
  ["FRONTEND", "Vue.js · Nuxt.js · React · Tailwind CSS · Nuxt UI"],
  ["DATA & RELIABILITY", "PostgreSQL · MySQL · Redis · Lua · Token Bucket · Pub/Sub · BigQuery · Drizzle · Eloquent · Transaction · Locking · Queue"],
  ["PAYMENT & INTEGRATION", "ECPay · Webhook · OAuth · LINE · SMS · Twilio"],
  ["CLOUD & DELIVERY", "AWS · GCP · S3 · GCS · Docker · Kubernetes · Jenkins Pipeline · GitHub Actions · Laravel Forge"],
  ["SERVER & MONITORING", "Linux · Nginx · Apache · Systemd · Bash · Elasticsearch · Kibana"],
  ["SECURITY & QUALITY", "CSRF · CSP · JUnit · Mockito · PHPUnit · Jest · Integration Testing"],
  ["AI & COLLABORATION", "Codex · Claude Code · Pi Agent · Orca · Git · Jira · Notion · Basecamp · Linear"],
  ["SIGNAL PROCESSING & ML", "EMG · RMS · MAV · Time/Frequency Features · MLP · Binary Classification"],
];

function SectionHeading({ number, eyebrow, title, description }: { number: string; eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading"><p className="eyebrow"><span>{number}</span>{eyebrow}</p><div className={`section-heading-row${description ? "" : " section-heading-row-compact"}`}><h2>{title}</h2>{description && <p>{description}</p>}</div></div>;
}

export default function Home() {
  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: "https://wadelee.dev/",
    name: "李威德 Wade Lee｜Backend Engineer",
    mainEntity: {
      "@type": "Person",
      "@id": "https://wadelee.dev/#wade-lee",
      name: "李威德",
      alternateName: "Wade Lee",
      url: "https://wadelee.dev/",
      image: "https://wadelee.dev/portrait.png",
      jobTitle: "Backend Engineer",
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "國立成功大學" },
        { "@type": "CollegeOrUniversity", name: "國立嘉義大學" },
      ],
      sameAs: ["https://www.cake.me/elvis122545735"],
      knowsAbout: ["Java", "Spring Boot", "PHP", "Laravel", "TypeScript", "Node.js", "Redis", "Rate Limiting", "PostgreSQL", "Payment Integration", "Webhook Reliability", "Concurrency Control", "Cloud Deployment", "EMG Signal Processing", "Machine Learning"],
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c") }} />
      <MotionController />
      <a className="skip-link" href="#content">跳至主要內容</a>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Wade Lee 首頁"><span className="wordmark-text">WADE.LEE</span></a>
        <nav aria-label="主要導覽">{navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="header-links" aria-label="個人連結">
          <MobileNav items={navItems} locale="zh" />
          <LanguageSwitcher locale="zh" />
          <CvMenu locale="zh" />
          <a className="header-icon-button" href="mailto:elvis122545735@gmail.com" aria-label="寄 Email 給 Wade Lee" title="Email"><span className="header-icon-email" aria-hidden="true">✉</span></a>
        </div>
      </header>

      <div id="content">
        <section className="hero grid-frame" id="home">
          <div className="hero-identity"><p className="eyebrow"><span>01</span>李威德 · TAIWAN</p><h1>Wade Lee</h1><p className="hero-role">Backend Engineer</p></div>
          <div className="hero-profile">
            <figure className="portrait-placeholder">
              <div className="portrait-guide"><Image src="/portrait.png" alt="李威德個人照片" fill sizes="(max-width: 720px) 58vw, 220px" priority /></div>
              <figcaption><span>PORTRAIT</span><strong>WADE LEE</strong></figcaption>
            </figure>
            <div className="hero-profile-copy">
              <p className="hero-profile-kicker">PROFILE / ENGINEERING</p>
              <p className="hero-summary">具備近 5 年後端開發經驗，以 Java Spring Boot 為主，兼具 PHP Laravel、Node.js 實務經驗，熟悉 Docker 與 AWS／GCP 雲端部署，具備大型既有系統迭代與從 0→1 產品開發的實戰經驗；碩士研究背景出身，養成嚴謹的邏輯排錯與技術探究習慣。</p>
              <div className="hero-focus-list">
                <div className="hero-focus"><span>0→1 Product Delivery</span><p>B2C 電商平台 · 英語影音學習平台 · 第三方支付平台 · 醫藥業務 CRM／SFA</p></div>
                <div className="hero-focus"><span>High-traffic Platform & Team Lead</span><p>帶領 4 人小組 2 週完成通知系統限流：Redis＋Lua 分來源 Token Bucket，6 個上游來源、尖峰約 2,500 則／秒。</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell grid-frame" id="expertise">
          <SectionHeading number="02" eyebrow="CORE CAPABILITIES" title="Expertise" />
          <div className="expertise-grid">{expertise.map((item) => <article className="expertise-card" key={item.number}><span className="card-index">{item.number}</span><h3>{item.title}</h3><p>{item.description}</p><code>{item.stack}</code></article>)}</div>
        </section>

        <section className="section-shell grid-frame" id="experience">
          <SectionHeading number="03" eyebrow="WORK HISTORY" title="Experience" />
          <div className="timeline">{experience.map((item, index) => <article className="timeline-item" key={item.company}><div className="timeline-marker"><i /><span>0{index + 1}</span></div><p className="timeline-period">{item.period}</p><div className="timeline-main"><h3>{item.company}</h3><p className="timeline-role">{item.role}</p><p className="timeline-summary">{item.summary}</p><details><summary>查看經歷重點 <span>＋</span></summary><div className="experience-detail-groups"><section className="experience-detail-group"><h4>角色與範圍</h4><p>{item.roleScope}</p></section><section className="experience-detail-group"><h4>負責專案</h4><p>{item.projects}</p></section><section className="experience-detail-group"><h4>交付與改善</h4><ul>{item.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></section></div></details></div></article>)}</div>
        </section>

        <section className="section-shell grid-frame projects-section" id="projects">
          <SectionHeading number="04" eyebrow="SELECTED SYSTEMS" title="Projects" />
          <div className="projects-list">
            {projects.map((project, index) => (
              <article className={`project-case${index % 2 ? " project-case-offset" : ""}`} key={project.name}>
                <div className="case-copy">
                  <p className="case-kicker">{project.imageCaption}</p>
                  <h3>{project.name}{project.englishName && <span className="project-name-english">{project.englishName}</span>}</h3>
                  <p className="project-english">{project.english}</p>
                  <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <p className="project-summary">{project.summary}</p>
                  <dl className="case-facts">
                    {project.period && <div><dt>期間</dt><dd>{project.period}</dd></div>}
                    {project.client && <div><dt>服務企業</dt><dd>{project.clientUrl ? <a className="client-link" href={project.clientUrl} target="_blank" rel="noreferrer">{project.client}<span aria-hidden="true">↗</span></a> : project.client}</dd></div>}
                    <div><dt>角色</dt><dd>{project.role}</dd></div>
                    <div><dt>系統焦點</dt><dd>{project.challenge}</dd></div>
                  </dl>
                </div>
                <div className="case-visual">
                  <figure className={`project-media project-media-${project.imageMode}`}>
                    <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 720px) calc(100vw - 76px), (max-width: 1040px) 50vw, 55vw" />
                  </figure>
                  <span className="case-type">{project.type}</span>
                </div>
                <details className="project-details">
                  <summary>查看工程細節 <span>↘</span></summary>
                  <div className="detail-grid">
                    <div><h4>CHALLENGE</h4><p>{project.challenge}</p></div>
                    <div><h4>WHAT I BUILT</h4><ul>{project.built.map((item) => <li key={item}>{item}</li>)}</ul></div>
                    <div><h4>TRADE-OFF</h4><p>{project.tradeoff}</p></div>
                  </div>
                </details>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell grid-frame ai-section" id="agentic-engineering">
          <SectionHeading number="05" eyebrow="HUMAN-GATED DELIVERY" title="Agentic Engineering" description="AI 執行探索、實作與驗證；工程師確認需求、測試邊界、高風險證據與交付決策。" />
          <div className="ai-statement"><p>AI 執行與驗證；工程師掌握需求、風險與決策。</p><code>CONTEXT → SPEC → CHANGE → VERIFY → REVIEW → LEARN</code></div>
          <ol className="workflow-list">{aiSteps.map(([number, title, copy]) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
          <div className="proof-strip"><span>GROUND TRUTH</span><strong>Tests pass · Build succeeds · Failure paths checked · Evidence recorded</strong></div>
        </section>

        <section className="section-shell grid-frame" id="stack">
          <SectionHeading number="06" eyebrow="TECH STACK" title="Technical Skills" />
          <div className="stack-grid">{stackGroups.map(([group, items]) => <div key={group}><span>{group}</span><p>{items}</p></div>)}</div>
        </section>

        <section className="education grid-frame" id="education">
          <p className="eyebrow"><span>07</span>EDUCATION</p>
          <div className="education-content">
            <div className="education-list">
              <article className="education-item">
                <p className="education-period">2015.07 — 2017.08</p>
                <h2>國立成功大學</h2>
                <h3>生物化學暨分子生物研究所｜碩士</h3>
                <p className="education-note">研究訓練建立了假設、驗證與拆解複雜問題的習慣，並延續到工程上的問題定位、系統設計與測試。</p>
              </article>
              <article className="education-item">
                <p className="education-period">2011.09 — 2015.07</p>
                <h2>國立嘉義大學</h2>
                <h3>水生生物科學系｜學士</h3>
              </article>
            </div>
          </div>
        </section>

      </div>

      <footer className="site-footer"><span>© 2026 WADE LEE</span><span>DESIGNED & BUILT WITH TYPESCRIPT · REACT · CLOUDFLARE</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
