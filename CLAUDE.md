# Blog 專案工作規則

這份文件記錄本專案已經做出的架構決策。動手修改前請先讀完，並遵守「規則」與「禁止事項」。

## 目標

1. 盡可能免費：只用 Cloudflare Workers Free plan 的額度。
2. 文章可攜：文章隨時能搬到別的框架或平台。
3. 框架可換：畫面層可以整包重寫，不影響文章與後台。
4. UI 常改：站主會不定期大改風格，換風格的成本要低。

## 技術選型

| 層 | 選擇 | 備註 |
|---|---|---|
| 文章 | Markdown + YAML frontmatter，放在 Git | 純 `.md`，不用 MDX / MDC |
| 後台 | Sveltia CMS | 靜態檔，放 `public/admin/`，以 GitHub 帳號登入 |
| 畫面 | Astro 靜態輸出（SSG） | 互動元件用 Vue（`@astrojs/vue`），以 island 方式載入 |
| 部署 | Cloudflare Workers Static Assets | push 到 GitHub 後由 Workers Builds 自動 build |
| 圖片 | 放在 repo，跟著 Static Assets 部署 | 不使用 R2 |

## 目錄結構

```
/
├─ content/
│   └─ posts/*.md          文章（與框架無關）
├─ public/
│   ├─ admin/              Sveltia CMS（index.html + config.yml）
│   └─ images/             文章圖片
├─ src/
│   ├─ layouts/            版型
│   ├─ components/         元件（.astro 與 .vue）
│   ├─ pages/              路由
│   └─ styles/
│       ├─ tokens.css      design token（CSS variable）
│       ├─ prose.css       文章內文樣式（全域）
│       └─ themes/*.css    每個風格一個檔
├─ astro.config.mjs
├─ wrangler.jsonc
└─ CLAUDE.md
```

`content/` 在 `src/` 之外，用 Astro content collections 的 `glob()` loader 讀取。

## 規則

### 文章

1. 只用純 `.md`。文章裡不得出現框架專屬的元件語法。
2. frontmatter 只放通用欄位：`title`、`date`、`tags`、`description`、`draft`、`slug`。不放 `layout` 或任何版面設定。
3. 圖片用標準 Markdown 語法與絕對路徑（`/images/...`），不用框架專屬的 image import。
4. 網址由 `slug` 決定，不依賴檔名或框架的檔案路由。日後的留言、瀏覽數也以 `slug` 為 key。

### 樣式

1. component 內不寫死顏色、字體、圓角、間距，一律用 `var(--token)`。
2. 每個風格一個 theme 檔，以 `[data-theme='名稱']` 覆寫 token。切換風格只改 `<html data-theme>`。
3. Markdown 轉出的內文（`h2`、`code`、`blockquote` 等）統一在 `prose.css` 處理。
4. 特效（背景動畫等）做成獨立 component，由 theme 決定是否載入，並尊重 `prefers-reduced-motion`。
5. 結構差異大的版型用不同的 layout 檔，不在同一個 layout 裡堆條件判斷。

### 部署

1. 維持純靜態輸出：不安裝 Astro 的 Cloudflare adapter，不啟用 SSR。
2. `wrangler.jsonc` 只設定 `assets`，沒有 `main`，除非正在實作下方「之後的功能」。
3. 密鑰一律放 Worker secret，不得寫入 repo。

## 禁止事項（需要先問過站主）

- 升級 Workers Paid 或任何付費方案。
- 啟用 R2、Cloudflare Images 或其他可能按量計費的服務。
- 對靜態頁面的路徑設定 `run_worker_first`（免費額度用完時整站會回 429）。
- 把文章或圖片搬進資料庫。
- 引入會讓文章綁定特定框架的寫法。

## 之後的功能（尚未實作，動工前先與站主確認方案）

| 功能 | 已討論的方向 |
|---|---|
| 留言 | 只要 GitHub 登入：giscus。要 GitHub + Google 登入：Worker + D1 + OAuth 套件（如 Better Auth）。留言表的 `slug` 欄位必須建 index。留言區用 `client:visible` 延後載入。 |
| 打賞 | 先用外連按鈕或個人收款 QR Code，不寫後端。有需要再做 Worker + webhook + D1。不經手卡號，以伺服器端通知為準。 |
| 防濫用 | 用 Cloudflare 免費方案的 1 條 rate limiting 規則保護 `/api/*`。 |
| 小工具 | 獨立專案，掛在 `tools.<網域>`，純前端（Vite + Vue）。 |
| API 路徑 | 放在同網域的 `/api/...`，不拆子網域，避免跨網域 cookie 與 CORS 問題。 |
| 子網域命名 | 只用第一層（`a.example.com`），免費 SSL 憑證不涵蓋更深層。 |
| SEO | 每頁 title / description、canonical、sitemap、robots.txt、Open Graph、RSS、文章 JSON-LD。 |

## 免費額度備忘（Workers Free plan，查證於 2026 年 12 月，可能變動）

- 靜態資源請求：免費、無上限。每個 Worker 版本 20,000 個檔案、單檔 25 MiB。
- Worker 請求：每日 100,000 次、每次 10 ms CPU，整個帳號合計。超額回錯誤，不收費。
- D1：每日 5,000,000 rows read、100,000 rows written，總容量 5 GB，10 個資料庫。
- KV：每日 100,000 次讀、1,000 次寫。寫入額度低，不適合存 session 或計數。
- Workers Builds：每月 3,000 分鐘，同時 1 個 build。
- 額度在每日 00:00 UTC（台灣時間 08:00）重置。

## 工作方式

- 一律用繁體中文回覆，技術名詞保留英文。
- 套件與平台更新很快。涉及版本、指令、設定格式時，先查官方文件再動手，不憑記憶；不確定的地方要明講。
- 執行會安裝套件、修改系統設定、部署或 push 的指令之前，先說明指令的作用並取得同意。
- 一次只做一個階段，做完讓站主確認再進行下一個。

## 進度

- [ ] 1. 建立 Astro 專案，本機可以跑
- [ ] 2. 部署到 Workers（`*.workers.dev`）
- [ ] 3. 推上 GitHub，接上 Workers Builds 自動部署
- [ ] 4. 文章搬到 `content/posts/`，改用 `glob()` loader
- [ ] 5. 加入 Vue integration
- [ ] 6. 加入 Sveltia CMS（`public/admin/`）
- [ ] 7. 建立 design token 與第一套 theme
- [ ] 8. SEO 基本設定
- [ ] 9. 綁定自訂網域