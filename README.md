# Wade Lee — Backend Engineer Portfolio

Wade Lee 的單頁求職作品集，以工作經歷、後端專業能力、五個實際系統案例與 human-gated agentic engineering workflow 為核心。

## 目前內容

- 履歷式首屏與個人照片預留區
- Payment、Webhook、Database、Concurrency、Backend Architecture 與 Production Delivery 能力
- 四段工作經歷
- B2C 電商、第三方支付（Soma Pay）、醫藥 CRM／SFA（Pingting MBMS）、EMG 訊號 AI 模型專案案例（依 2026-12-20 104 履歷同步）
- 工程原則、AI 工作方式、技術棧與學歷
- Desktop、tablet、mobile 響應式版面
- canonical、Open Graph、ProfilePage／Person structured data
- `robots.txt`、`sitemap.xml`、`llms.txt` 與 canonical domain redirects
- 精簡中文 CV 與完整中文履歷 PDF

## 公開網址結構

- `/`：個人首頁
- `/robots.txt`、`/sitemap.xml`、`/llms.txt`：搜尋與 AI crawler discovery

## 本機啟動

需要 Node.js 22.13.0 以上版本。

```bash
npm install
npm run dev
```

開啟 [http://localhost:3000](http://localhost:3000)。

## 檢查正式版本

```bash
npm run build
npm test
```

## 尚待 Wade 提供

- GitHub 與 LinkedIn 網址

網站內容規格與來源整理位於相鄰的 `portfolio-website-blueprint` 與 `project-interview-knowledge-base` 資料夾。
