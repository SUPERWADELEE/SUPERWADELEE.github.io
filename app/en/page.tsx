import Image from "next/image";
import { CvMenu } from "../CvMenu";
import { LanguageSwitcher } from "../LanguageSwitcher";
import { MobileNav } from "../MobileNav";
import MotionController from "../MotionController";

const navItems = [
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Agentic Engineering", href: "#agentic-engineering" },
  { label: "Skills", href: "#stack" },
  { label: "Education", href: "#education" },
];

const expertise = [
  { number: "01", title: "Backend Systems & API Design", description: "Build APIs, domain services, background jobs, authorization boundaries, and third-party integrations, primarily with Java Spring Boot, with separate production projects built on PHP Laravel and Node.js.", stack: "Spring Boot · Laravel · Node.js · Express" },
  { number: "02", title: "Data Consistency & Concurrency", description: "Preserve correctness under concurrency with transactions, row locks, advisory locks, and idempotent design, and implement per-source rate limiting with Redis + Lua token buckets.", stack: "PostgreSQL · MySQL · Redis · Locking · Idempotency · Rate Limiting" },
  { number: "03", title: "Integration & Production Reliability", description: "Handle duplicate ECPay callbacks, queue retries, and at-least-once Pub/Sub delivery, and ship reliably and respond to security incidents with Docker, GitHub Actions, Jenkins, and Kubernetes.", stack: "ECPay · Queue · Pub/Sub · Docker · CI/CD · Kubernetes · AWS · GCP" },
];

const experience = [
  {
    period: "2025.03 — PRESENT",
    company: "Zhishen Technology Co., Ltd.",
    role: "Senior Backend Engineer",
    summary: "Own architecture, technology selection, development, deployment, and production operations across projects, delivering B2C commerce, English video learning, third-party payment, and pharmaceutical sales platforms from zero to one.",
    roleScope: "Senior Backend Engineer (managing up to four people), responsible for architecture, technology choices, development, deployment, and operations.",
    projects: "B2C commerce platform, English video-learning platform, third-party payment and merchant-funds platform, pharmaceutical CRM/SFA platform, and an NDA-protected EMG signal-classification model.",
    outcomes: [
      "Brought prior small-team leadership experience into the team by defining Git Flow, testing practices, release checklists, and AI development guidelines, and built CI/CD with GitHub Actions and Docker to standardize development and deployment.",
      "Integrated ECPay payments and recurring subscriptions, using idempotent callbacks and server-side amount calculation to prevent duplicate posting and tampering.",
      "Protected paid videos with S3 presigned URLs and byte-range streaming, reducing leakage risk through time-limited links.",
      "Led the response to a Laravel Livewire RCE incident (CVE-2025-54068): cross-checked server logs against GitHub Dependabot alerts, completed backdoor hunting, credential rotation, and a host rebuild within 24 hours, then introduced least privilege and CSP with no further intrusions.",
    ],
  },
  {
    period: "2024.04 — 2025.03",
    company: "Jingyue Technology Co., Ltd.",
    role: "Senior Backend Engineer",
    summary: "Led API development and changes to existing features as the lead of a four-person squad, delivering rate limiting for a high-traffic notification system.",
    roleScope: "Backend engineer (managing up to four people) and squad lead, owning task breakdown, schedule, and core implementation.",
    projects: "Notification rate limiting, hot-query caching, and routine feature development for a large online-gaming integration platform.",
    outcomes: [
      "Led the squad to deliver notification rate limiting in two weeks: per-source token buckets implemented with Redis and Lua scripts for atomic quota consumption across six upstream sources (peaking around 2,500 messages per second), with a circuit breaker falling back to local limiting when Redis is unavailable. No outages from a single source's traffic spike after launch.",
      "Ran load tests with IT confirming capacity of about 10,000 TPS (roughly 4× peak traffic) as a basis for capacity planning.",
      "Cached hot queries such as rate-limit settings and member data in Redis, reaching about a 90% hit rate and cutting P95 latency from about 100 ms to 20 ms.",
      "Delivered platform features in two-week Scrum sprints, wrote JUnit and Mockito unit and integration tests, and deployed to Kubernetes through Jenkins Pipeline.",
    ],
  },
  {
    period: "2022.02 — 2024.04",
    company: "97 Technology Co., Ltd.",
    role: "Backend Engineer",
    summary: "Operated and iterated on a large online-gaming integration platform within a ten-person backend team.",
    roleScope: "Backend engineer participating in the on-call rotation and working with DBAs on query and reporting improvements.",
    projects: "A large online-gaming integration platform: Google Pub/Sub bet pipeline, admin features, and revenue reporting.",
    outcomes: [
      "Integrated a new game provider into the existing Google Pub/Sub bet pipeline (about 500 TPS normally, around 10× at peak), owning the publisher-side adapter (format conversion and publishing) and subscriber-side bet writes with idempotent design to keep accounting correct under at-least-once delivery.",
      "Took part in the production on-call rotation, locating and fixing errors with Elasticsearch and Kibana and handing off evidence for issues owned by other teams.",
      "Diagnosed index misses in multi-table leaderboard queries (such as composite-index column order and functions applied to filtered columns) and rewrote indexes and queries, reducing query time from about 3 seconds to 300 ms.",
      "Worked with the DBA team to move revenue reports from MySQL to BigQuery, re-pointing the report APIs and reconciling old and new numbers so large-range statistics no longer load the transactional primary database.",
      "Developed admin features on the existing platform, wrote JUnit unit and integration tests, and deployed to Kubernetes through Jenkins Pipeline.",
    ],
  },
];

const projects = [
  {
    name: "B2C Commerce Platform", period: "2025.08 — 2026.02", type: "B2C COMMERCE", client: "Noah Ark Technology Co., Ltd.", clientUrl: null, role: "Technical lead for architecture, technology selection, and team task allocation; implemented the consumer API and full-stack admin interface", english: "Reliable commerce across payment, logistics, invoicing, and inventory.", summary: "Built an extensible brand commerce system covering product management, member login, cart, promotions, payments, and logistics.", challenge: "Payments and inventory are the highest-risk modules: third-party callbacks can be retried, arrive concurrently or out of order, and promotion quotas and inventory can oversell under contention.", built: ["Evaluated open-source commerce frameworks, then chose to build on Node.js to keep control of payment and logistics flows and long-term maintainability", "Planned the architecture and team split, built on PostgreSQL and Google Cloud Storage, integrated ECPay payments and logistics, LINE/Google OAuth, and Mitake SMS, and set up code review and deployment processes", "Focused testing on payment and inventory integration tests: idempotent handling of duplicate ECPay callbacks, transaction locks, and high-concurrency tests for payment and refund flows", "Launched in four months and passed client acceptance testing, with zero duplicate sales or duplicate charges across 50 test orders", "Combined PostgreSQL advisory locks, unique constraints, and INSERT ON CONFLICT to prevent duplicate orders from callback retries or concurrent delivery", "Queried the payment provider during each callback and verified payment status, amount, and TradeNo before creating an order", "Built an inbox-like durable callback log and reconciliation jobs with bounded retries, orphan takeover, and downstream redelivery so order creation or invoicing cannot remain permanently stuck", "Used a temporary payment snapshot and frozen cart to prevent cart changes from producing inconsistent orders during payment", "Applied conditional atomic SQL updates and compensation to prevent bundle inventory and flash-sale quotas from overselling during concurrent checkout", "Ran production containers with least privilege to reduce security risk", "Added migration fingerprints and a deployment health gate to block unhealthy releases and schema-incompatible rollbacks", "Uploaded encrypted PostgreSQL backups to GCS daily and before deployments to preserve recovery capability", "Added a GIN index so product search does not degrade into full-table scans as the dataset grows"], tradeoff: "Raw SQL, PostgreSQL locks, and a GIN index increase database coupling and index-maintenance cost in exchange for concurrency correctness, recoverability, and deployment safety.", tags: ["NODE.JS", "POSTGRESQL", "ECPAY", "CONCURRENCY", "DEVOPS"], image: "/projects/commerce-storefront.png", imageAlt: "UARK commerce storefront homepage", imageCaption: "UARK STOREFRONT", imageMode: "fit",
  },
  {
    name: "Third-party Payment & Merchant Funds Platform", englishName: "Soma Pay", period: "2025.07 — 2025.10", type: "PAYMENT ORCHESTRATION", client: null, clientUrl: null, role: "Technical lead for the payment core, CI/CD, and security incident response", english: "Convenience-store callback correctness and operational exports.", summary: "A payment platform integrating multiple payment providers, offering merchant wallets, collections, payouts, balance queries, transaction history, and settlement.", challenge: "Each upstream provider has different signature, callback, fee, and payment-expiry rules. The system must also handle concurrent posting, T+N settlement, merchant notifications, and high-volume order exports without double charging, accounting drift, or memory exhaustion.", built: ["Chose Laravel for the payment core to deliver quickly, using queues to process callbacks and failure retries asynchronously for transaction reliability", "Handled a Livewire RCE incident (CVE-2025-54068): completed patching, backdoor hunting, credential rotation, and a host rebuild within 24 hours, then introduced least privilege and a vulnerability-alert process with no further intrusions", "Built CI/CD automated deployment with rollback and release versioning", "Added layered API-signature and callback validation to block forged or inconsistent transactions", "Used transactions and pessimistic locks to prevent duplicate posting, duplicate debits, and overdrafts under concurrency", "Implemented T+N delayed settlement with holiday calendars and idempotency controls so funds settle on schedule exactly once", "Sent merchant notifications only after commit, with signatures, records, and manual redelivery for traceability", "Replaced Eloquent object loading with batched raw-SQL exports to reduce memory use and OOM risk on large order sets"], tradeoff: "Synchronous batched exports keep the implementation simple and memory-bounded, but still occupy a web request while running; this fits the current data volume.", tags: ["LARAVEL", "QUEUE", "WEBHOOK", "SECURITY", "CI/CD"], image: "/projects/soma-pay-logo.png", imageAlt: "Soma Pay brand mark", imageCaption: "SOMA PAY", imageMode: "contain",
  },
  {
    name: "Pharmaceutical Sales Operations Platform (CRM/SFA)", englishName: "Pingting MBMS", period: "2026.08 — PRESENT", type: "MEDICAL CRM / SFA", client: "PingTin Enterprise Co., Ltd.", clientUrl: null, role: "Primary business-feature development; led the team's AI-assisted development workflow", english: "Auditable settlement workflows and lot-based inventory.", summary: "Integrates staff, customers, hospitals, drugs, visit records, work plans, daily reports, and gift inventory, replacing scattered data and manual consolidation. Built as a separated frontend/backend platform with Spring Boot, Vue 3, and PostgreSQL behind a RESTful API.", challenge: "A scheduler can settle the same period twice, while gift issuance, transfers, and daily-report synchronization can create negative inventory or break the audit trail.", built: ["Used @Transactional and row-level locking to prevent negative gift inventory under concurrent claims, and @Scheduled with PostgreSQL advisory locks to prevent duplicate weekly settlement runs", "Led the team's AI-assisted workflow: spec-driven development guidelines, role-based multi-agent flow (PM, implementation, testing, code review), and cross-model review, with three human approval gates and CI quality checks; re-pointed sales reports to the client's production data in about three days without field documentation", "Recorded batches as running, completed, or failed and used deduplication keys to prevent duplicate notifications", "Created gift lots, warehouse balances, transfers, and a movement ledger", "Locked rows during mutations and combined nonnegative constraints, audit logs, and owner-based access"], tradeoff: "PostgreSQL locks avoid the need for Redis distributed locks; as the domain grows, handler logic should gradually move into application services.", tags: ["SPRING BOOT", "CONCURRENCY", "INVENTORY", "AUDIT", "AI WORKFLOW"], image: "/projects/pingting-login.png", imageAlt: "Pingting MBMS sign-in screen", imageCaption: "PINGTING OPERATIONS", imageMode: "fit",
  },
  {
    name: "EMG Signal AI Model (NDA)", englishName: "EMG Signal AI Model Development", period: "2025.04 — 2025.06", type: "BIOSIGNAL CLASSIFICATION", client: null, clientUrl: null, role: "Project lead engineer for data cleaning, signal labeling, feature engineering, model training, and validation", english: "Signal cleaning, feature engineering, and binary classification for valid EMG versus noise.", summary: "Built EMG signal cleaning, feature extraction, and binary classification to automatically identify valid muscle activity versus non-EMG noise segments.", challenge: "Transient interference can make signal-quality labels fluctuate, while raw EMG must be transformed into stable time- and frequency-domain features for model learning.", built: ["Used Python with NumPy and SciPy for signal processing and feature engineering, and PyTorch for the model", "Cleaned and labeled signals with RMS, MAV, and smoothing to reduce label fluctuation from brief interference", "Converted signals into time- and frequency-domain feature vectors (variance, mean/median frequency, band-power ratios) in a reusable preprocessing pipeline, then classified EMG versus non-EMG with a three-layer MLP", "Reached about 88–90% training and validation accuracy, reduced loss from about 0.5 to 0.25–0.3, and correctly classified 565 of 624 validation samples (about 90.5% overall)"], tradeoff: "Phase one focused on a repeatable EMG preprocessing, feature-engineering, and binary-classification pipeline. Multimodal EMG plus IMU analysis and an AI Coach remain future work and are not presented as completed outcomes.", tags: ["PYTHON", "PYTORCH", "SIGNAL PROCESSING", "FEATURE ENGINEERING", "MLP"], image: "/projects/nda-project.png", imageAlt: "NDA project cover with large black NDA lettering on a white background", imageCaption: "NDA · EMG SIGNAL AI", imageMode: "flush",
  },
];

const aiSteps = [
  ["01", "Context & Guardrails", "The engineer defines the requirement and its functional, security, and performance boundaries; AI reads the instructions, schema, tests, and relevant code paths."],
  ["02", "Spec & Decomposition", "An AI interview clarifies the specification and failure cases, then maps scenarios to unit, integration, concurrency, and manual tests; the engineer confirms material trade-offs."],
  ["03", "Bounded Implementation", "AI follows the confirmed specification and existing patterns to make a small, verifiable change; the engineer confirms that the implementation stays within scope."],
  ["04", "Ground-truth Verification", "AI and the harness run unit, integration, and concurrency tests, verify third-party interfaces, and build the product, then compare the evidence against the specification."],
  ["05", "Review & Security", "AI performs an independent review while the engineer completes UI and third-party acceptance. Once delivery is approved, AI organizes minimal commits, messages, and the pull-request description for the engineer to verify before publishing."],
  ["06", "Knowledge Loop", "Important decisions, failure modes, regression tests, runbooks, instructions, and hooks are written back into the project."],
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

export default function EnglishHome() {
  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: "https://wadelee.dev/en",
    name: "Wade Lee | Backend Engineer",
    inLanguage: "en",
    mainEntity: {
      "@type": "Person",
      "@id": "https://wadelee.dev/#wade-lee",
      name: "Wade Lee",
      url: "https://wadelee.dev/en",
      image: "https://wadelee.dev/portrait.png",
      jobTitle: "Backend Engineer",
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "National Cheng Kung University" },
        { "@type": "CollegeOrUniversity", name: "National Chiayi University" },
      ],
      sameAs: ["https://www.cake.me/elvis122545735"],
      knowsAbout: ["Java", "Spring Boot", "PHP", "Laravel", "TypeScript", "Node.js", "Redis", "Rate Limiting", "PostgreSQL", "Payment Integration", "Webhook Reliability", "Concurrency Control", "Cloud Deployment", "EMG Signal Processing", "Machine Learning"],
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c") }} />
      <MotionController />
      <a className="skip-link" href="#content">Skip to main content</a>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Wade Lee homepage"><span className="wordmark-text">WADE.LEE</span></a>
        <nav aria-label="Primary navigation">{navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="header-links" aria-label="Profile links">
          <MobileNav items={navItems} locale="en" />
          <LanguageSwitcher locale="en" />
          <CvMenu locale="en" />
          <a className="header-icon-button" href="mailto:elvis122545735@gmail.com" aria-label="Email Wade Lee" title="Email"><span className="header-icon-email" aria-hidden="true">✉</span></a>
        </div>
      </header>

      <div id="content">
        <section className="hero grid-frame" id="home">
          <div className="hero-identity"><p className="eyebrow"><span>01</span>WADE LEE · TAIWAN</p><h1>Wade Lee</h1><p className="hero-role">Backend Engineer</p></div>
          <div className="hero-profile">
            <figure className="portrait-placeholder">
              <div className="portrait-guide"><Image src="/portrait.png" alt="Portrait of Wade Lee" fill sizes="(max-width: 720px) 58vw, 220px" priority /></div>
              <figcaption><span>PORTRAIT</span><strong>WADE LEE</strong></figcaption>
            </figure>
            <div className="hero-profile-copy">
              <p className="hero-profile-kicker">PROFILE / ENGINEERING</p>
              <p className="hero-summary">Backend engineer with nearly five years of experience, primarily in Java Spring Boot with hands-on PHP Laravel and Node.js, and familiar with Docker and AWS/GCP cloud deployment. Experienced in evolving large existing systems and building products from zero to one; an M.S. research background built a rigorous habit of logical debugging and technical investigation.</p>
              <div className="hero-focus-list">
                <div className="hero-focus"><span>0→1 Product Delivery</span><p>B2C commerce · English video learning · Third-party payment platform · Pharmaceutical CRM/SFA</p></div>
                <div className="hero-focus"><span>High-traffic Platform & Team Lead</span><p>Led a four-person squad to ship notification rate limiting in two weeks: per-source Redis + Lua token buckets across six upstream sources peaking around 2,500 messages per second.</p></div>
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
          <div className="timeline">{experience.map((item, index) => <article className="timeline-item" key={item.company}><div className="timeline-marker"><i /><span>0{index + 1}</span></div><p className="timeline-period">{item.period}</p><div className="timeline-main"><h3>{item.company}</h3><p className="timeline-role">{item.role}</p><p className="timeline-summary">{item.summary}</p><details><summary>View experience highlights <span>＋</span></summary><div className="experience-detail-groups"><section className="experience-detail-group"><h4>ROLE & SCOPE</h4><p>{item.roleScope}</p></section><section className="experience-detail-group"><h4>PROJECTS</h4><p>{item.projects}</p></section><section className="experience-detail-group"><h4>DELIVERY & IMPROVEMENTS</h4><ul>{item.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></section></div></details></div></article>)}</div>
        </section>

        <section className="section-shell grid-frame projects-section" id="projects">
          <SectionHeading number="04" eyebrow="SELECTED SYSTEMS" title="Projects" />
          <div className="projects-list">
            {projects.map((project, index) => (
              <article className={`project-case${index % 2 ? " project-case-offset" : ""}`} key={project.name}>
                <div className="case-copy">
                  <p className="case-kicker">{project.imageCaption}</p>
                  <h3>{project.name}</h3>
                  <p className="project-english">{project.english}</p>
                  <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <p className="project-summary">{project.summary}</p>
                  <dl className="case-facts">
                    {project.period && <div><dt>PERIOD</dt><dd>{project.period}</dd></div>}
                    {project.client && <div><dt>CLIENT</dt><dd>{project.clientUrl ? <a className="client-link" href={project.clientUrl} target="_blank" rel="noreferrer">{project.client}<span aria-hidden="true">↗</span></a> : project.client}</dd></div>}
                    <div><dt>ROLE</dt><dd>{project.role}</dd></div>
                    <div><dt>SYSTEM FOCUS</dt><dd>{project.challenge}</dd></div>
                  </dl>
                </div>
                <div className="case-visual">
                  <figure className={`project-media project-media-${project.imageMode}`}>
                    <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 720px) calc(100vw - 76px), (max-width: 1040px) 50vw, 55vw" />
                  </figure>
                  <span className="case-type">{project.type}</span>
                </div>
                <details className="project-details">
                  <summary>View engineering details <span>↘</span></summary>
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
          <SectionHeading number="05" eyebrow="HUMAN-GATED DELIVERY" title="Agentic Engineering" description="AI explores, implements, and verifies; the engineer confirms requirements, test boundaries, high-risk evidence, and delivery decisions." />
          <div className="ai-statement"><p>AI executes and verifies; the engineer owns requirements, risk, and decisions.</p><code>CONTEXT → SPEC → CHANGE → VERIFY → REVIEW → LEARN</code></div>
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
                <h2>National Cheng Kung University</h2>
                <h3>M.S., Institute of Biochemistry and Molecular Biology</h3>
                <p className="education-note">Research training built a habit of forming hypotheses, verifying evidence, and decomposing complex problems—a discipline I now apply to debugging, system design, and testing.</p>
              </article>
              <article className="education-item">
                <p className="education-period">2011.09 — 2015.07</p>
                <h2>National Chiayi University</h2>
                <h3>B.S., Department of Aquatic Biosciences</h3>
              </article>
            </div>
          </div>
        </section>
      </div>

      <footer className="site-footer"><span>© 2026 WADE LEE</span><span>DESIGNED & BUILT WITH TYPESCRIPT · REACT · CLOUDFLARE</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
