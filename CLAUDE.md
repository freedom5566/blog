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
│   ├─ tags.ts             標籤對照表（顯示名稱 → 網址用的英文 slug）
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
2. `wrangler.jsonc` 沒有 `main`（維持只有靜態資源），除非正在實作下方「之後的功能」。`routes`、`workers_dev`、`preview_urls` 是綁網域用的，不要拿掉。`assets.not_found_handling` 是自訂 404 頁用的，也不要拿掉（見「自訂 404 頁」）。
3. 密鑰一律放 Worker secret，不得寫入 repo。
4. `public/_headers` 讓 `/_astro/*` 長期快取（`max-age=31556952, immutable`），不要拿掉。Cloudflare 預設是 `max-age=0, must-revalidate`，每次換頁都要先確認 CSS，手機版 Chrome 換頁時的上跳會停得更久（實測：加上前 150–250ms，加上後 33–50ms）。只能用在檔名帶 hash 的資源；`/images/*`、`/admin/*` 和 HTML 不要設，否則更新後讀者會看到舊的。在頁面頂端點連結時整頁上跳 109pt 是 iOS 版 Chrome 的行為，別的網站也會，不要為它改版面。
 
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
 
## 標籤（2026-12-28 站主定案並已實作）

- 入口是導覽列的「標籤」。不做 `/tags/` 總覽頁；每個標籤各一頁，網址是 `/tags/<slug>/`。
- 網址不用中文。文章 frontmatter 的 `tags` 只寫顯示名稱（可以是中文）；「顯示名稱 → 英文 slug」的對照表放在 `src/tags.ts`。不為了標籤在 frontmatter 加欄位，也不把 slug 寫進文章。
- 標籤是固定清單，目前七個（「面試」是 2026-12-29 站主加的；「運動」是 2027-01-02 隨〈還好當初重新運動〉加的，slug `sports` 是 Claude 照那篇文章的 slug `sports-20270102` 取的）：

  | 顯示名稱 | slug |
  |---|---|
  | 電腦 | computer |
  | 網域 | domain |
  | DIY | diy |
  | AI | ai |
  | 心情分享 | mood |
  | 面試 | interview |
  | 運動 | sports |

- 新增標籤：先在 `src/tags.ts` 加一行，再到文章使用。名稱要跟文章裡寫的完全一樣（含大小寫）；slug 只用小寫英文、數字與連字號。標籤頁上線後不要改 slug，改了等於換網址。
- 文章用了對照表沒有的標籤：照樣顯示成純文字，不做連結、不進導覽列，build 時印出 `[tags]` 開頭的警告，但 build 不會失敗。看到警告就是要補對照表或改文章。
- 沒有已發布文章在用的標籤不產生頁面，也不出現在導覽列。draft 文章不列入、不計入篇數（`npm run dev` 時看得到 draft，所以開發時篇數會比較多，草稿的標籤也會出現警告）。
- 篇數多的標籤排前面；篇數相同時照 `src/tags.ts` 裡的順序。
- 整併紀錄：「DNS」併入「網域」（站主不要分這麼細），「PC」改成「電腦」，「心情雜談」改成「心情分享」。`mood` 這個 slug 是 Claude 建議的；`thoughts` 留給之後可能出現的「思考」類標籤。
- 後台的標籤欄位仍可自由輸入（`public/admin/config.yml` 的 `widget: list`），打了清單外的名稱就會變成上面的警告。要不要改成只能從清單選，站主尚未決定。
- 程式位置：對照表 `src/tags.ts`；篇數與警告 `src/lib/tags.ts`；標籤頁 `src/pages/tags/[tag].astro`；文章上的小膠囊 `src/components/TagList.astro`；選標籤的大膠囊 `src/components/TagChips.astro`；導覽列 `src/components/Header.astro`。畫面與瀏覽器支援的細節在 `.claude/rules/ui.md` 的「標籤」。

## 自訂 404 頁（2026-12-28 實作並已上線，commit `31831fb`）

- 頁面是 `src/pages/404.astro`，build 成 `dist/404.html`（不是 `dist/404/index.html`）。沿用共用版型，一張白卡，樣式比照標籤頁最上面的小卡。文案是直接寫在那個檔裡的純文字，站主之後可能會改，不要拆成多個元件。
- `wrangler.jsonc` 的 `assets` 有 `"not_found_handling": "404-page"`：不存在的網址由 Cloudflare 送出 `404.html` 的內容，狀態碼仍是 404。沒有這行時回的是沒有內容的 404，讀者看到的是瀏覽器內建的錯誤頁。這個設定不需要 `main`，靜態資源的請求免費。
- `/tags/` 沒有總覽頁，直接顯示這張 404 頁。不要為它加 `_redirects`（站主決定）。
- 404 頁有 `<meta name="robots" content="noindex">`、沒有 canonical：`BaseLayout` 與 `BaseHead` 的 `noindex` 選項。之後有其他不想被收錄的頁面也用這個選項。
- `@astrojs/sitemap` 會自動排除 404 頁，不用另外寫 `filter`（看 build 出來的 `sitemap-0.xml` 確認的）。
- 2026-12-28 部署後在線上確認：`/tags/`、`/abc/`、`/blog/no-such-post/` 等不存在的網址都回 404 並顯示自訂頁；首頁、文章頁、`/tags/computer/`、`/rss.xml`、`robots.txt` 正常回 200。直接開 `/404` 會回 200 並顯示同一頁，`/404.html` 與 `/404/` 會 307 轉到 `/404`；這是 Cloudflare 預設的 `html_handling`，因為有 noindex 且不在 sitemap，不用處理。
- 這個設定在本機沒辦法測（專案沒有裝 wrangler，`npm run preview` 不會套用），改了要部署後才看得到。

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
 
## UI 方向（已搬到 `.claude/rules/ui.md`）

UI（theme「sky」的色票、首頁與文章頁排版、連結顏色、手機版、mockup）、標籤的畫面、文章圖片、分享圖片（og:image）、網站圖示（favicon）、SEO 進度的決策都在 `.claude/rules/ui.md`。動到這些之前先讀那個檔。

它是 path-scoped rule：Claude Code 用 Read、Write、Edit 開到符合它 `paths` 的檔案時才會自動載入；用 shell 指令改檔（例如 `sed -i`）不會觸發，要自己先讀。

最重要的兩條圖片規則留在這裡：

- 照片用 WebP（quality 85、原始尺寸）；自己放進 `public/images/` 的照片要先轉好。
- 換圖要用新檔名，不要用同名檔案覆蓋：Astro 的快取會留著舊的寬高。
 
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
- [x] 10. 標籤：標籤頁、膠囊連結、導覽列的「標籤」（2026-12-28 完成）
- [x] 11. 自訂 404 頁（2026-12-28 完成）