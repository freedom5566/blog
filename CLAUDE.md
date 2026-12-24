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
│   ├─ posts/*.md          文章（與框架無關）
│   └─ pages/*.md          單頁內容（例如關於頁）
├─ docs/
│   └─ ui/                 UI 參考資料與 mockup（不會被 build 進網站）
├─ public/
│   ├─ admin/              Sveltia CMS（index.html + config.yml）
│   └─ images/             文章圖片
├─ src/
│   ├─ layouts/            版型（BaseLayout 是共用外框）
│   ├─ components/         元件（.astro 與 .vue）
│   ├─ pages/              路由
│   ├─ theme.ts            目前使用的風格與是否載入特效
│   └─ styles/
│       ├─ tokens.css      design token（與風格無關：字級、版面、間距、形狀）
│       ├─ base.css        reset 與 body 基礎樣式
│       ├─ prose.css       文章內文樣式（全域）
│       └─ themes/*.css    每個風格一個檔（顏色、背景、陰影）
├─ astro.config.mjs
├─ wrangler.jsonc
└─ CLAUDE.md
```

`content/` 在 `src/` 之外，用 Astro content collections 的 `glob()` loader 讀取。

單頁內容（例如關於頁）放在 `content/pages/`，一頁一個 `.md`，frontmatter 只放 `title` 與 `description`，同樣遵守「規則 > 文章」的精神；網址由 `src/pages/` 裡對應的路由檔決定。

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


## UI 方向（第一套 theme「sky」）

站的主題：AI 解放人類之後，人獲得自由該做什麼；關心被資本主義社會困住的底層人們如何活出自我。

站名：「自由以後呢」。站台描述：「當人不需要煩惱生存，還剩下甚麼」。兩者定義在 `src/consts.ts`（`SITE_TITLE`、`SITE_DESCRIPTION`）。

### 整體概念：整頁天空

藍色是背景，白色是雲。不要做成「灰白底加藍色點綴」，站主明確不喜歡。

- 頁面背景：由上往下的天空漸層，用固定 px 停駐點（0 / 340 / 760 / 1200px），長頁面往下停在最淺的顏色。
- 內容：白色圓角卡片浮在天空上，不加邊框，用很淡的陰影。
- 頁首有幾片很淡的白色暈染當作雲，純裝飾，做成獨立 component。
- 文字要安靜：內文欄窄、字大、行距鬆，適合長文。
- 文字對比一律要過 WCAG AA（一般文字 4.5:1）。天空上的字一律用深藍，不用白字。

### 首頁

- 單欄置中，內容寬 760px。
- 導覽列：左邊站名；右邊依序是搜尋文章（輸入框）、文章、標籤、關於、RSS 訂閱。
- 導覽列下方直接是「最新文章」列表。
- 文章卡片：日期、標題、摘要（`description`）、標籤（`tags`）。不放縮圖、不放閱讀時間。
- 列表下方：「查看全部文章」連結。
- 頁尾：只有版權。
- 不要加：頁首大標語、列表上方的自我介紹卡片、列表下方的標籤區塊。這三樣試過，站主覺得突兀。自我介紹在關於頁，標籤在標籤頁。

### 文章頁

- 整篇文章放在一張大白卡片裡。
- 開頭：日期、標題、標籤，下面一條淡分隔線。
- 內文：桌機 18px、行距 2；手機 17px、行距 1.95。
- 引言：淺藍底圓角區塊，不用左側直線。
- 程式碼區塊：深藍底配淺字，可左右捲動；行內 code 用淺藍底。
- 圖片：跟內文同寬、圓角。
- 結尾：上一篇／下一篇兩張小卡片，手機上下疊；留言區之後放在它們下面。
- 不放目錄。

### 連結

- 文字連結用「陽光橘」加細底線，避免整頁都是藍色。
- 標籤維持淺藍底膠囊，字用藍色。

### 手機版

- 導覽列收成站名加一個選單按鈕，點開後是搜尋框和四個連結直排。
- 卡片左右各留 16px，圓角 20px。

### 尚未決定（動工前先問站主）

首頁要不要有標語、文章列表頁／標籤頁／關於頁的排版、暗色模式、雲要不要做成動態、圖片要不要圖說、搜尋功能的做法。 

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

- [x] 1. 建立 Astro 專案，本機可以跑
- [x] 2. 部署到 Workers（`*.workers.dev`）
- [x] 3. 推上 GitHub，接上 Workers Builds 自動部署
- [x] 4. 文章搬到 `content/posts/`，改用 `glob()` loader
- [x] 5. 加入 Vue integration
- [x] 6. 加入 Sveltia CMS（`public/admin/`）
- [x] 7. 建立 design token 與第一套 theme
- [ ] 8. SEO 基本設定
- [ ] 9. 綁定自訂網域