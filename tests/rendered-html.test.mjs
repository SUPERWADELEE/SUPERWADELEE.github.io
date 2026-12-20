import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/", origin = "http://localhost") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(path, origin), { headers: { accept: "text/html" }, redirect: "manual" }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders Wade Lee's portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>李威德 Wade Lee｜Backend Engineer<\/title>/i);
  assert.match(html, /<html lang="zh-Hant">/i);
  assert.match(html, /rel="canonical" href="https:\/\/wadelee\.dev"/i);
  assert.match(html, /property="og:image" content="https:\/\/wadelee\.dev\/og\.png"/i);
  assert.match(html, /application\/ld\+json/i);
  assert.match(html, /ProfilePage/);
  assert.match(html, /Wade Lee/);
  assert.match(html, /Backend Engineer/);
  assert.doesNotMatch(html, /Full-stack Engineer/);
  assert.match(html, /以 Java Spring Boot 為主，兼具 PHP Laravel、Node\.js 實務經驗/);
  assert.match(html, /0→1 Product Delivery/);
  assert.match(html, /High-traffic Platform &amp; Team Lead/);
  assert.match(html, /B2C 電商平台 · 英語影音學習平台 · 第三方支付平台 · 醫藥業務 CRM／SFA/);
  assert.match(html, /Redis＋Lua 分來源 Token Bucket/);
  assert.match(html, /尖峰約 2,500 則／秒/);
  assert.doesNotMatch(html, /維護採資料庫拆分/);
  assert.doesNotMatch(html, /聚焦重送、競態、外部服務異常與系統復原/);
  assert.doesNotMatch(html, /4 年以上後端開發經驗，橫跨新產品交付/);
  assert.doesNotMatch(html, /好想工作室/);
  assert.match(html, /角色與範圍/);
  assert.match(html, /負責專案/);
  assert.match(html, /交付與改善/);
  assert.match(html, /負責架構規劃、技術選型、開發、部署與上線維運/);
  assert.match(html, /擔任 4 人小組組長/);
  assert.match(html, /參與團隊線上異常輪值/);
  assert.doesNotMatch(html, /五個可由實際 code、Git history、tests 與文件支持的系統案例/);
  assert.ok(html.indexOf("智神科技有限公司") < html.indexOf("九七科技股份有限公司"));
  assert.match(html, /手機版主要導覽/);
  assert.match(html, /開啟網站導覽/);
  assert.match(html, /Expertise/);
  assert.match(html, /Experience/);
  assert.match(html, /Projects/);
  assert.match(html, /EMG 訊號 AI 分類模型（NDA）/);
  assert.match(html, /624 筆驗證樣本中正確分類 565 筆/);
  assert.match(html, /EMG＋IMU 多模態分析及 AI Coach 保留為後續規劃/);
  assert.doesNotMatch(html, /class="case-number"/);
  assert.match(html, /諾亞克科技股份有限公司/);
  assert.doesNotMatch(html, /高雄洲際酒店｜InterContinental Kaohsiung/);
  assert.match(html, /50 筆測試訂單都沒有發生重複售賣、重複扣款/);
  assert.doesNotMatch(html, /href="https:\/\/ickaohsiung\.com\/"/);
  assert.match(html, /平廷實業有限公司 PingTin Enterprise Co\., LTD\./);
  assert.doesNotMatch(html, />Articles</);
  assert.doesNotMatch(html, /閱讀完整案例/);
  assert.match(html, /AGENTIC ENGINEERING/i);
  assert.doesNotMatch(html, /AI Workflow/);
  assert.match(html, /CONTEXT → SPEC → CHANGE → VERIFY → REVIEW → LEARN/);
  assert.match(html, /AI interview/);
  assert.match(html, /unit、integration、concurrency 與 manual tests/);
  assert.match(html, /工程師確認實作沒有超出範圍/);
  assert.match(html, /確認可交付後，AI 依最小功能整理 commits/);
  assert.match(html, /工程師確認後 push／建立 PR/);
  assert.doesNotMatch(html, /Single-agent by default|Graph when parallelism|Independent AI Review|Human Acceptance/);
  assert.match(html, /\/cv\/Wade_Lee_CV\.pdf/);
  assert.match(html, /\/cv\/Wade_Lee_Resume\.pdf/);
  assert.match(html, /精簡中文 CV/);
  assert.match(html, /完整中文履歷/);
  assert.match(html, /Switch to English/);
  assert.doesNotMatch(html, /English CV/);
  assert.match(html, /mailto:elvis122545735@gmail\.com/);
  assert.match(html, /Technical Skills/);
  assert.match(html, /國立成功大學/);
  assert.match(html, /國立嘉義大學/);
  assert.match(html, /水生生物科學系｜學士/);
  assert.match(html, /生物化學暨分子生物研究所｜碩士/);
  assert.match(html, /Codex · Claude Code · Pi Agent · Orca/);
  assert.match(html, /複合索引順序、條件欄位套用函式/);
  assert.match(html, /Spring Boot · Laravel 12 · Node.js · Express · Nuxt\/Nitro · REST API/);
  assert.doesNotMatch(html, /Argon2|IDOR Prevention/);
  assert.doesNotMatch(html, /Contact|Principles|Let’s work|together\./i);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/i);
});

test("server-renders the complete English portfolio", async () => {
  const response = await render("/en");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  const visibleHtml = html.replace(/<script[\s\S]*?<\/script>/gi, "");
  assert.match(html, /<html lang="en">/i);
  assert.match(html, /<title>Wade Lee \| Backend Engineer<\/title>/i);
  assert.match(html, /rel="canonical" href="https:\/\/wadelee\.dev\/en"/i);
  assert.match(html, /hreflang="zh-TW" href="https:\/\/wadelee\.dev"/i);
  assert.match(html, /hreflang="en" href="https:\/\/wadelee\.dev\/en"/i);
  assert.match(html, /Backend engineer with nearly five years of experience, primarily in Java Spring Boot/);
  assert.match(html, /View experience highlights/);
  assert.match(html, /B2C Commerce Platform/);
  assert.match(html, /EMG Signal AI Model \(NDA\)/);
  assert.match(html, /correctly classified 565 of 624 validation samples/);
  assert.match(html, /View engineering details/);
  assert.match(html, /National Cheng Kung University/);
  assert.match(html, /National Chiayi University/);
  assert.match(html, /Condensed Chinese CV/);
  assert.match(html, /Full Chinese Resume/);
  assert.match(html, /Switch to Traditional Chinese/);
  assert.match(html, /application\/ld\+json/i);
  assert.match(html, /"inLanguage":"en"/);
  assert.doesNotMatch(visibleHtml, /[\u3400-\u9fff]/);
});

test("serves crawl discovery files with canonical URLs", async () => {
  const robots = await render("/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(robots.headers.get("content-type") ?? "", /^text\/plain\b/i);
  const robotsText = await robots.text();
  assert.match(robotsText, /Content-Signal: search=yes, ai-input=yes, ai-train=no/);
  assert.match(robotsText, /Sitemap: https:\/\/wadelee\.dev\/sitemap\.xml/);

  const sitemap = await render("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  assert.match(sitemap.headers.get("content-type") ?? "", /^application\/xml\b/i);
  const sitemapText = await sitemap.text();
  assert.match(sitemapText, /<loc>https:\/\/wadelee\.dev\/<\/loc>/);
  assert.match(sitemapText, /<loc>https:\/\/wadelee\.dev\/en<\/loc>/);
  assert.match(sitemapText, /hreflang="zh-TW"/);
  assert.match(sitemapText, /hreflang="en"/);
  assert.doesNotMatch(sitemapText, /\/projects\//);
  assert.doesNotMatch(sitemapText, /\/articles\//);

  const llms = await render("/llms.txt");
  assert.equal(llms.status, 200);
  const llmsText = await llms.text();
  assert.match(llmsText, /# Wade Lee — Backend Engineer/);
  assert.match(llmsText, /English homepage/);
  assert.doesNotMatch(llmsText, /[\u3400-\u9fff]/);
  assert.doesNotMatch(llmsText, /Full-stack Engineer/);
});

test("redirects insecure and legacy portfolio URLs to the canonical domain", async () => {
  const insecure = await render("/?from=http", "http://wadelee.dev");
  assert.equal(insecure.status, 308);
  assert.equal(insecure.headers.get("location"), "https://wadelee.dev/?from=http");

  const legacy = await render("/?from=legacy", "https://backend-engineer-interview.elvis122545735.workers.dev");
  assert.equal(legacy.status, 308);
  assert.equal(legacy.headers.get("location"), "https://wadelee.dev/?from=legacy");
});

test("keeps verified project content and accessible page structure", async () => {
  const [page, englishPage, layout, css, languageSwitcher] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/en/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/LanguageSwitcher.tsx", import.meta.url), "utf8"),
  ]);

  for (const project of ["B2C 電商平台", "第三方支付整合與商戶資金管理平台", "醫藥業務營運管理平台（CRM／SFA）", "Pingting MBMS", "Soma Pay", "EMG 訊號 AI 分類模型（NDA）"]) {
    assert.match(page, new RegExp(project));
  }
  for (const image of ["commerce-storefront.png", "pingting-login.png", "soma-pay-logo.png", "nda-project.png"]) {
    assert.match(page, new RegExp(image.replace(".", "\\.")));
    await access(new URL(`../public/projects/${image}`, import.meta.url));
  }
  assert.match(page, /portrait\.png/);
  await access(new URL("../public/portrait.png", import.meta.url));
  await access(new URL("../public/cv/Wade_Lee_CV.pdf", import.meta.url));
  await access(new URL("../public/cv/Wade_Lee_Resume.pdf", import.meta.url));
  assert.match(page, /className="skip-link"/);
  assert.match(page, /roleScope:/);
  assert.match(page, /outcomes:/);
  assert.match(page, /experience-detail-group/);
  assert.match(page, /<details/);
  assert.match(layout, /x-portfolio-locale/);
  assert.match(layout, /\? "en" : "zh-Hant"/);
  assert.match(layout, /metadataBase: new URL\("https:\/\/wadelee\.dev"\)/);
  assert.match(englishPage, /B2C Commerce Platform/);
  assert.match(englishPage, /EMG Signal AI Model \(NDA\)/);
  assert.doesNotMatch(englishPage, /[\u3400-\u9fff]/);
  assert.match(languageSwitcher, /window\.location\.hash/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(max-width: 720px\)/);
  assert.match(css, /@media \(min-width: 721px\)[\s\S]*?top: 50%;[\s\S]*?transform: translateY\(-50%\)/);
  assert.match(css, /\.mobile-nav-panel/);
  assert.doesNotMatch(css, /\.case-number/);
  assert.match(css, /\.project-media-flush::after \{ display: none; \}/);
  assert.match(css, /\.project-media-flush img \{ object-fit: cover; filter: none; \}/);
  assert.match(css, /\.project-case:nth-child\(5\) \.case-copy h3 \{ white-space: nowrap;/);
  assert.match(css, /\.project-case:nth-child\(4\) \.case-copy \{ grid-column: 8 \/ 13;/);
  assert.match(css, /\.project-case:nth-child\(4\) \.case-visual \{ grid-column: 1 \/ 8;/);
  const mobileCss = css.slice(css.indexOf("@media (max-width: 720px)"), css.indexOf("@media (max-width: 360px)"));
  assert.match(mobileCss, /grid-column: 1; grid-row: 2; padding: 54px 24px/);
  assert.match(mobileCss, /grid-column: 1; grid-row: 1; min-height: 280px/);
  assert.match(mobileCss, /\.project-details \{ grid-column: 1; grid-row: 3; \}/);
  assert.match(mobileCss, /\.hero h1 \{ font-size: clamp\(42px, 12\.5vw, 52px\)/);
  assert.match(mobileCss, /\.section-heading h2 \{ font-size: clamp\(34px, 9\.8vw, 44px\)/);
});
