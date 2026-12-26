# Blog 專案工作規則
 
這份文件記錄本專案已經做出的架構決策。動手修改前請先讀完，並遵守「規則」與「禁止事項」。
 
## 專案位置
 
- GitHub repo：https://github.com/freedom5566/blog
- 線上網站：https://blog.freedomthenwhat.com/ （舊的 `blog.agdaxs5566.workers.dev` 已於 2026-12-25 停用）
- 自訂網域：**freedomthenwhat.com**（2026-12-25 站主在 Cloudflare Registrar 註冊；對應站名的問句語氣「自由，然後呢」）。部落格網址定案為 **https://blog.freedomthenwhat.com/**（站主決定；根網域保留給以後的產品或入口，目前不綁任何東西）。不要再換，換網址等於搬站。2026-12-25 站主已在 dashboard 把 `blog.freedomthenwhat.com` 加為 `blog` Worker 的 Custom Domain；repo 也已改好（commit `1287b7d`）：Astro 的 `site` 是新網址，`wrangler.jsonc` 有 `routes`（`custom_domain: true`）、`"workers_dev": false`、`"preview_urls": false`；站主決定關掉 `workers.dev` 與 Preview URL。這兩行不要拿掉，要在 `wrangler.jsonc` 設 `"workers_dev": false` 才會持久：只在 dashboard 關，下次 Wrangler 部署會把它重新打開（查自 Cloudflare 文件，2026-12）。Preview URL 要一起關的話，明確寫 `"preview_urls": false`。線上頁面的 canonical、`og:url`、`og:image` 原本指向 `example.com`（Astro 範本的預設 `site`），改 `site` 後已變成新網址（2026-12-25 23:07 以線上的 `/about/` 確認；同時 `blog.agdaxs5566.workers.dev` 已連不上）。其他 Worker 之後各自綁第一層子網域（例如 `tools.`）。SEO（進度第 8 項）的 canonical、sitemap、Open Graph、RSS 都會寫入完整網址，要用這個網域。
- 站名：**自由以後呢**（2026-12-20 站主決定先用這個，之後可能再調整）。設定在 `src/consts.ts` 的 `SITE_TITLE`。站台描述：「當人不需要煩惱生存，還剩下甚麼」，設定在同一個檔的 `SITE_DESCRIPTION`。考慮過但沒採用：「自由是選擇」（容易被讀成在責怪沒有選擇的人，也容易聯想到傅利曼的《自由選擇》）；備選「有得選」。
 
## 目標
 
1. 盡可能免費：只用 Cloudflare Workers Free plan 的額度。
2. 文章可攜：文章隨時能搬到別的框架或平台。
3. 框架可換：畫面層可以整包重寫，不影響文章與後台。
4. UI 常改：站主會不定期大改風格，換風格的成本要低。
 
## 技術選型
 
| 層 | 選擇 | 備註 |
|---|---|---|
| 文章 | Markdown + YAML frontmatter，放在 Git | 純 `.md`，不用 MDX / MDC |
| 後台 | Sveltia CMS | 靜態檔，放 `public/admin/`，登入方式見「後台登入與寫作流程」 |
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
2. `wrangler.jsonc` 沒有 `main`（維持只有靜態資源），除非正在實作下方「之後的功能」。`routes`、`workers_dev`、`preview_urls` 是綁網域用的，不要拿掉。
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
 
## 後台登入與寫作流程（2026-12-20 討論）
 
**文章只存在 GitHub repo。** 線上後台按儲存，是瀏覽器直接對 GitHub 送 commit；Cloudflare 只有 build 出來的成品，永遠跟在 GitHub 後面（儲存 → commit → Workers Builds 重新 build → 網站更新）。
 
**目前的登入方式（定案：先不另外架服務）**
 
| 情境 | 怎麼進後台 |
|---|---|
| 在自己電腦 | 本機模式：`npm run dev` 後開 `http://localhost:4321/admin/index.html`，按「使用本機儲存庫」，選專案最外層資料夾。站主已測試成功。 |
| 其他裝置 | 「使用存取權杖登入」，貼 GitHub fine-grained token（只開這個 repo 的 Contents 讀寫）。一般視窗貼一次就會記住；無痕視窗全部關掉後要重貼。 |
 
- 「使用 GitHub 登入」按鈕目前不能用（沒設 OAuth client，預設會走 Netlify）。
- 本機模式存檔是改電腦上的檔案，要自己 commit 並 push，網站才會更新。
- 線上後台發文後，電腦上的 repo 會落後；在電腦開工前先 `git pull`。建議文章固定用一種方式寫。
- token 不要貼進任何檔案或對話；手機另外建一組，方便單獨撤銷。
 
**之後可能的升級：Sveltia CMS Additions**（官方現在推薦它，取代 Sveltia CMS Authenticator）
 
- 自己部署在 Cloudflare Workers Free plan 的獨立 Worker，只負責登入：確認身分後發一把只限這個 repo 的短效 GitHub token，文章內容不經過它。
- 提供帳號密碼、信箱連結、GitHub 三種登入；設定精靈會建立 GitHub App，只安裝在 blog repo。
- `config.yml` 要加 `auth_type: additions` 與 `base_url`。
- Google 登入在它的規劃中，尚未提供（2026-11 的公告）。繞路做法：把 Google 綁到 GitHub 帳號，再用 Additions 的 GitHub 登入。
- 什麼時候值得架：固定用無痕或多台裝置寫作、要讓別人一起寫、或它的 Google 登入推出後。動工前先讀官方文件並與站主確認。
- 沒有免伺服器的 GitHub 按鈕登入（PKCE），GitHub 已擱置這項支援。
 
**本機模式的錯誤訊息對照（查自 Sveltia 原始碼）**
 
- 「無法選擇儲存庫根目錄」：瀏覽器的選資料夾視窗沒有交出資料夾（取消、拒絕權限，或 Chrome 擋掉該位置，例如桌面、文件、下載本身）。
- 「所選資料夾不是儲存庫根目錄」：選到的資料夾裡沒有 `.git`。
 
## UI 方向（第一套 theme「sky」，2026-12-20 討論；首頁與文章頁已實作並合併到 main）
 
站的主題：AI 解放人類之後，人獲得自由該做什麼；關心被資本主義社會困住的底層人們如何活出自我。
 
**整體概念：「整頁天空」。** 藍色是背景，白色是雲。不是「灰白底加藍色點綴」（站主明確不喜歡這種）。
 
- 頁面背景：由上往下的天空漸層，用固定 px 停駐點，長頁面往下會停在淺色。
- 內容：白色圓角卡片浮在天空上，不加邊框，用很淡的陰影。
- 排版參考：docfunc.com、cloudarchitectec.com 的簡潔感（一個強調色、留白多、資訊分層清楚）。
- 文字比兩個參考站更安靜：內文欄窄、字大、行距鬆，適合長文。
 
**色票（取自站主提供的參考圖，色相約 200°–205°）**
 
| 用途 | 色碼 | 備註 |
|---|---|---|
| 高空 | `#1B79BE` | 白字放上面對比 4.64:1 |
| 天空 | `#3AA1D4` | 白字只有 2.91:1，上面的字一律用深藍 |
| 淺空 | `#92CCE9` | |
| 雲影 | `#D2E7F2` | |
| 雲（卡片） | `#FFFFFF` | |
| 文字連結（陽光橘） | `#A8480C` | 白底 5.84:1，加細底線 |
| 標籤字 | `#166AA8` | 白底 5.74:1 |
| 標籤底 | `#E5F1F8` | 配標籤字 4.99:1 |
| 文字 | `#0F2A44` | |
| 次要文字 | `#4A6078` | 白底 6.49:1 |
 
文字對比一律要過 WCAG AA（一般文字 4.5:1）。
 
**第二套 theme 的想法（之後再做）：**「薄霧」，同色相、低飽和（`#6C97AF` → `#A3BFDA`）。
 
**首頁排版（已決定）**
 
- 單欄置中，內容寬約 760px。
- 導覽列：左邊站名；右邊依序是搜尋文章（輸入框）、文章、標籤、關於、RSS 訂閱。
- 導覽列下方直接是「最新文章」列表。
- 文章卡片：日期、標題、摘要（`description`）、標籤（`tags`）。不放縮圖、不放閱讀時間。
- 頁尾：只有版權（RSS 已移到導覽列）。
- 已試過後拿掉（站主覺得突兀）：頁首大標語、列表上方的自我介紹卡片、列表下方的標籤區塊。自我介紹留在關於頁，標籤留在標籤頁，從導覽列進入。
- 搜尋：要有，但純靜態站的做法尚未評估。
 
**文章頁排版（站主已確認，2026-12-20）**
 
- 整篇文章放在一張大白卡片裡，天空留在四周。
- 開頭：日期、標題、標籤，下面一條淡分隔線（`#D2E7F2`）。
- 內文：桌機 18px、行距 2；手機 17px、行距 1.95。內文色 `#1F3B57`。
- 引言：淺藍底（`#E5F1F8`）圓角區塊，不用左側直線。
- 程式碼區塊：深藍底（`#0F2A44`）配淺字（`#D2E7F2`），可左右捲動；行內 code 用淺藍底。
- 圖片：見下方「文章圖片」。
- 結尾：上一篇／下一篇兩張小卡片，手機上下疊；留言區之後放在它們下面。
- 不放目錄。
 
**文章圖片（2026-12-25 定案並已實作；之後所有文章的圖片都照這個方式處理）**
 
起因：`/blog/claude-refund-20261222/` 貼了白底截圖，在白色卡片上看不出邊界；另外原本的 `width: 100%` 會把小圖放大（390px 寬的截圖被拉到 632px，模糊又很長）。
 
寫文章時怎麼放圖：

- 圖檔放 `public/images/`（後台上傳也是存到這裡），檔名用「文章 slug 加用途」，例如 `claude-refund-20261222-usage.png`。
- 文章裡只寫標準語法 `![替代文字](/images/檔名.png)`，一張圖自己一段。不寫 HTML、不指定寬高、不加任何 class。
- 替代文字要寫清楚圖的內容：它同時是螢幕閱讀器念的文字，也是點圖放大時大圖的說明。
- 圖檔用原始尺寸存，不要事先放大。小圖在頁面上就是小的，要看細節靠點圖放大。
- 照片用 WebP（quality 85、原始尺寸），檔案比 PNG 小很多：組電腦那篇的 5 張照片合計從 3.11 MiB 降到 0.28 MiB。後台上傳的點陣圖會自動轉成 WebP（`public/admin/config.yml` 的 `media_libraries`，2026-12-26 加入，尚未實際上傳測試過）；自己放進 `public/images/` 的照片要先轉好。
- 換圖要用新檔名，不要用同名檔案覆蓋：Astro 的快取會留著舊的寬高。本機可用 `npx astro build --force` 重建。

畫面層怎麼呈現（全部由畫面層處理，文章不用配合）：

- 圖片不放大超過原始尺寸；比內文窄的圖置中，大圖縮到內文寬。樣式在 `src/styles/prose.css` 的 `.prose img`。
- 寬高與 lazy load 由 `src/lib/markdown-images.mjs` 在 build 時處理（2026-12-26，commit `b796ffa`），文章不用配合：它讀 `public/` 裡的圖檔，替 `<img>` 補上 `width`、`height`，每篇第二張圖起加 `loading="lazy"`。它是 Sätteri 的 hast 外掛，在 `astro.config.mjs` 用 `processor: satteri({ hastPlugins: [markdownImages] })` 掛上；不要改用已 deprecated 的 `markdown.rehypePlugins`，也不要另外安裝 `satteri`（會出現兩個版本）。
- 每張圖有細框與淡陰影，讓白底截圖在白卡片上看得出邊界；圓角用 `--radius-block`。token：`--color-image-border`（`#C9DDEA`）、`--shadow-image`（`0 8px 24px rgba(15,42,68,0.10)`）、`--image-border-width`。
- 點圖放大：`src/components/ImageLightbox.astro`，由文章版型 `src/layouts/BlogPost.astro` 載入（關於頁共用這個版型，所以也有），必須放在 `.prose` 外面。用瀏覽器原生 `<dialog>` 的 `showModal()`，不裝套件、不用 Vue island，script 約 700 bytes。
  - 大圖放大到螢幕容得下的大小，最多原圖的 2 倍（`--lightbox-max-zoom`）。尺寸由 CSS 用 container query 單位算，script 只把原圖寬高寫進 CSS variable。
  - 關閉：點任何地方（背景、大圖、右上角關閉按鈕）或按 Esc。圖片可用鍵盤聚焦，按 Enter 開啟，關閉後焦點回到原圖。
  - 包在連結裡的圖不放大，維持連結的行為。
  - 過場動畫包在 `prefers-reduced-motion: no-preference` 裡；關閉的淡出在不支援 `overlay` 過場的瀏覽器會直接關掉。
  - 深色遮罩（`--color-lightbox-scrim`）畫在 `<dialog>` 本身，不畫在 `::backdrop`。
  - 「點背景關閉」用 click 事件，不用 `closedby="any"`：2026-12 查 MDN 與 caniuse，Safari 27.3 才支援，剛成為 Baseline，覆蓋率約 76%。等它變成 Widely available 再考慮換。

不要做的事：

- 不要把 `.prose img` 改回 `width: 100%`（小圖會被放大變糊）。
- 不要為了圖片呈現去改文章的 Markdown，或要求文章用特殊語法。
- 試過但不採用：圖片外墊淺藍底（連續多張長截圖時太重）。
- 圖說（把替代文字顯示在圖下）：站主尚未決定，先不加。需要 build 時多一個轉換步驟，套件未查。
 
**連結顏色（為了避免整頁都是藍色）**
 
- 定案「陽光橘」：`#A8480C` 加細底線（底線色 `#D9A679`）。白底 5.84:1、標籤底 5.08:1、淺天空底 4.79:1。
- 用在內文連結和「查看全部文章」這類文字連結。標籤維持淺藍底膠囊（字色 `#166AA8`）。
 
**手機版（站主已確認）**
 
- 導覽列收成站名加一個選單按鈕，點開後是搜尋框和四個連結直排。
- 卡片左右各留 16px，圓角縮為 20px。
 
**Mockup：** https://claude.ai/artifact/9SBGYpSdHmEiTu2TR6tY7x （首頁、文章頁，各有桌機與手機版）。靜態匯出版放在 repo 的 `docs/ui/mockups/`，說明在 `docs/ui/README.md`，VS Code 那邊的 Claude 看的是這一份。
 
**雲（2026-12-25）：** 試過「加強暈染」與「蓬鬆積雲」兩個版本，站主決定先維持現狀，不改。

**分享圖片（og:image，2026-12-26）：** 全站共用一張 1200×630。站主從四個方向選了「A 天空」：天空漸層、站名大字靠左、下面是站台描述、左下角網址，文字用深藍 `#0F2A44`。設計稿在 https://claude.ai/artifact/J7dM6DUSHXiv3gEf5FDgJS （沒選的是 B 雲卡片、C 提問、D 雲層之上）。已放進 repo 並上線（commit `cff2dc9`）：檔案是 `src/assets/og-default.png`（1200×630，約 280 KB），`BaseHead.astro` 以它為預設圖，並補了 `og:image:width`、`og:image:height`、`og:image:alt`；佔位圖已刪除。

**網站圖示（favicon，2026-12-26）：** 站主喜歡喝茶，選了東方美人茶的意象：一片揉捻後扭轉的茶乾，顏色是著蜒茶的五色（白毫米白 `#F4EFDD`、橄欖綠 `#8E9B52`、金黃 `#D9B348`、赭紅 `#B5533A`、深褐 `#5E3F28`），透明底、深褐外框。定案是設計稿裡的「捲葉 01 加粗」（同一個畫布，沒選的還有另外九個捲葉變化與螺旋葉、五色一朵）。站主明確不要平整的鮮綠色葉子。`favicon.svg` 與 `favicon.ico`（16／32／48）已覆蓋 `public/` 裡的同名檔（commit `b1aa428`），`BaseHead.astro` 不用改。`favicon.svg` 一度帶著下載時被加上的 C2PA metadata，已在 commit `e8623f4` 換回 753 bytes 的乾淨版本；之後更新圖示用貼文字的方式，不要用下載的檔案。

**SEO 進度（第 8 項，2026-12-26 盤點）：** 已完成：Search Console 以「網域」資源登記 `freedomthenwhat.com`（DNS TXT 驗證，那條紀錄不要刪）並提交 `sitemap-index.xml`；分享圖片；網站圖示。commit `e8623f4` 補上其餘項目：`src/pages/robots.txt.ts` 動態產生 `robots.txt`（含 Sitemap 行）、文章頁 `og:type` 為 `article` 並帶 `article:published_time`（台灣時間當天 00:00）、全站 `og:site_name` 與 `og:locale`（`zh_TW`）、文章頁的 Article JSON-LD；作者名稱在 `src/consts.ts` 的 `AUTHOR_NAME`。2026-12-26 21:25 檢查線上：`robots.txt` 與兩篇文章的 Open Graph 標記都已生效；JSON-LD 已由站主貼上 `/blog/pc-diy-20261225/` 的網頁原始碼確認存在且欄位正確（外部讀取工具會濾掉 script，之後要驗證請直接看原始碼或用 Google 的 Rich Results Test）。JSON-LD 只在單篇文章頁輸出，首頁、列表頁、關於頁沒有是正常的。剩下只是等 Google 收錄（Search Console 的 `sitemap-0.xml` 提交當下顯示「無法讀取」，多半是待處理）。站主 2026-12-26 決定：同意內容被用於 AI 訓練，`robots.txt` 用 Content Signals 明確寫 `search=yes, ai-input=yes, ai-train=yes`（三項都允許）；文章作者名稱用 **Yonas**（JSON-LD 的 `author`，連到關於頁）。
 
**尚未決定：** 首頁要不要有標語（目前沒有）、標籤頁、暗色模式、圖片要不要圖說。
 
## 關於頁文案（2026-12-21 站主定稿）
 
已放進 repo：`content/pages/about.md`，可以從後台的「頁面 › 關於」編輯。`description` 目前是「一個還在路上的人，往自由走的思考與紀錄。」

定稿時講的是「三條身分用列表，後面兩段用一般段落」（如下）；repo 裡的版本三條身分目前是三個一般段落，沒有用列表。
 
```markdown
- 一位軟硬體整合工程師，從手工寫軟體的時代走進 AI 時代。AI 解放了絕大多數的開發工作後，工程師還要幹嘛？
- 一位追求財務自由的人，雖然還沒財務自由，但也得思考：如果有天財務自由了，自己要幹嘛？
- 一位聽覺障礙人士，很多事總是想著如果沒有這些障礙就好了。但 AI 與科技有天讓障礙不在了，人生又要做什麼呢？
 
雖然自由以後，可能是另一種困住，我還是想往那裡走。
 
這裡寫的是我往自由走的路上想到的和遇到的事。如果你也渴望自由，也許能在這裡看到一些用得上的東西，或至少知道有人跟你走在同一條路上。
```
 
文案取捨：讀者對象寫「渴望自由」而非「被什麼困住」（站主選擇，語氣較正面）；不在關於頁明講個人的辛苦，留給文章呈現。
 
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
- [x] 8. SEO 基本設定（2026-12-26 完成）
- [x] 9. 綁定自訂網域（2026-12-25 完成，先於第 8 項）