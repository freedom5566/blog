---
paths:
  - "src/**/*"
  - "content/**/*.md"
  - "public/images/**/*"
  - "public/admin/**/*"
  - "public/favicon.*"
  - "docs/ui/**/*"
  - "astro.config.mjs"
---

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

**hover 樣式（全站通則）：** 所有 `:hover` 都包在 `@media (hover: hover)` 裡，只給有滑鼠的裝置。觸控螢幕點過以後 hover 會黏著不放，例如返回首頁後，剛點過的標題還留著底線。`:focus-visible` 不要包進去，鍵盤操作在任何裝置都要看得到外框。
 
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
 
**標籤（2026-12-28 定案並已實作；清單、對照表與規則見 CLAUDE.md 的「標籤」）**

標籤頁 `/tags/<slug>/`：

- 最上面一張小白卡：小字「標籤」、大字標籤名稱（桌機 32px、手機 28px）、「N 篇文章」。下面沿用首頁的文章卡片（`PostCard.astro`），新的在前。
- 卡片上「目前這個標籤」的膠囊是深藍底白字（`#166AA8` 配白字，5.74:1），並帶 `aria-current="page"`；其他維持淺藍底。token：`--color-tag-current-bg`、`--color-tag-current-text`。

文章卡片與文章頁的膠囊（`TagList.astro`）：

- 對照表裡有的標籤是連結，連到標籤頁；沒有的是純文字。
- 膠囊外觀沒有變大。點擊範圍用連結的 `::after` 向上下延伸到 44px（`--control-size`），不影響版面。
- 試過但不採用：把每一列撐高到 44px 再用負 margin 收回。每張卡片會多出約 0.4px，累積到第四張卡片就位移 1px（跟線上版逐像素比對抓到的）。
- hover 的底色是 `#DAEBF5`（`--color-tag-hover-bg`，配標籤字 4.69:1）。mockup 用的 `#D2E7F2` 只有 4.49:1，沒過 AA，不要改回去。

導覽列的「標籤」（桌機，`Header.astro`）：

- 是真的 `<button>`，文字後面有朝下的小箭頭（inline SVG），打開時箭頭轉向。排在「文章」後面。
- 懸浮視窗用瀏覽器原生的 Popover API（`popover` 與 `popovertarget`），這部分沒有 JavaScript。點視窗外或按 Esc 會關閉；不是 modal、沒有遮罩、不鎖住背後的頁面；按鈕的展開狀態由瀏覽器告訴輔助科技。
- 外觀：白底、圓角 16px（`--radius-popover`）、陰影比卡片重（`--shadow-popover`：`0 12px 32px rgba(15,42,68,0.22)`）、寬 340px（`--popover-width`）。
- 內容：一行小字「選一個標籤」，下面是膠囊（`TagChips.astro`），每個是「名稱 + 篇數」，高 44px。人在某個標籤頁時，那個膠囊是深藍底白字並帶 `aria-current="page"`。
- 定位有兩層：
  - 後備（所有瀏覽器）：固定位置，在導覽列下方（`--popover-fallback-top`，77px）、右緣對齊導覽列內容的右緣。導覽列的高度有變時要跟著調這個 token。
  - 支援 anchor positioning 的瀏覽器：用 `@supports` 包一層 `position-area: bottom span-left`，視窗貼在按鈕正下方、右緣對齊按鈕。用 `popovertarget` 連起來的按鈕是隱含的 anchor，不用寫 `anchor-name` 或 `position-anchor`。
- 瀏覽器支援（2026-12-28 查 MDN）：Popover API 是 Baseline 2025（2025 年 1 月起）；`position-area` 是 Baseline 2026（2026 年 1 月起）；`position-anchor` 的頁面寫 2026 年 9 月起。因為只用到 `position-area` 加隱含 anchor，而且有後備，沒有用到 `position-anchor`。
- 不要對 `.tag-popover` 設 `display`：關著的時候是靠瀏覽器預設的 `display: none` 隱藏。
- 開合過場 150ms（淡入加一點位移），包在 `prefers-reduced-motion: no-preference` 裡；關閉的淡出在不支援 `overlay` 過場的瀏覽器會直接關掉。
- 導覽列在 build 時用 `getTagSummaries()`（裡面是 `getCollection()`）取得標籤。Astro 文件沒有寫一般元件裡能不能呼叫，實際 build 驗證可以。

手機版（640px 以下）：

- 選單展開後，「標籤」是一行小標，膠囊直接排在下面，不再多彈一層。
- 同一組膠囊在 HTML 裡有兩份（懸浮視窗一份、手機選單一份），CSS 依寬度只顯示其中一份。原因：popover 一被打開就會進 top layer，沒辦法只靠 CSS 讓同一份留在選單裡。

跟 mockup 的差異與沒做的事：

- Mockup：`docs/ui/mockups/tags-mockup.html`（三個畫面：首頁開著懸浮視窗、標籤頁、手機選單）。它的外框跟實際網站不同（白字導覽列、較深的天空、760px 寬的導覽列、卡片 padding、手機選單的分隔線）；站主決定只取標籤相關的部分，其餘沿用現有網站。
- mockup 在標籤頁上把導覽列的「標籤」加了底線；現有導覽列的其他連結沒有「目前頁」的樣式，所以這次沒有加。
- 驗證方式：headless Chrome 實測（點開、Esc、點視窗外、鍵盤 Enter 與 Tab、拿掉 `@supports` 規則看後備定位、點膠囊跳頁、390px 手機選單、點擊範圍 44px）。Safari 與 Firefox 沒有實測。

**關於頁的聯絡區（2027-01-01 站主定案並已實作上線，commit `90ea8a8`）**

畫面：

- 在關於頁內文下方、同一張白卡片裡：一條淡分隔線（`--color-divider`，跟文章頁開頭那條同一個 token）、一行文案、下一行是 email 地址，旁邊一個小的複製按鈕。
- 文案目前是「歡迎聯絡我：」（站主改的；原本定的是「想聊聊，或發現文章哪裡寫錯了，歡迎寫信給我：」）。文案直接寫在元件裡，站主之後可能再改。
- 地址在 `src/consts.ts` 的 `CONTACT_EMAIL`。不寫進 `content/pages/about.md`。
- 地址是一般文字，可以手動選取。不做成連結、不用 `mailto:`（站主不要點了跳出郵件程式）。
- 按鈕 32px 見方（`--copy-button-size`），圖示 16px（`--icon-size-small`），次要文字色；hover 是淺藍圓底（`--color-surface-tint`），focus-visible 用共用的外框 token。hover 包在 `@media (hover: hover)` 裡：觸控螢幕點過以後 hover 會黏著不放。
- 其他 token：`--contact-padding-top`、`--contact-gap`、`--contact-row-gap`。沒有新增顏色。

行為：

- 點按鈕：地址寫進剪貼簿，圖示從「複製」換成「勾勾」2 秒再換回來；按鈕右邊的小字顯示「已複製」，那個區域是 `aria-live="polite"`。兩個圖示是 inline SVG，疊在固定大小的按鈕裡，切換時版面不動。
- 複製失敗（瀏覽器拒絕，或不是 HTTPS／localhost 所以沒有 `navigator.clipboard`）：不顯示「已複製」，選取地址文字，小字顯示「複製失敗，請手動複製」，留到下次點擊。
- 沒有 JavaScript 時按鈕沒有作用，所以按鈕預設 `hidden`，由 script 啟用後才顯示；地址本身永遠看得到。`.copy` 有設 `display`，所以另外寫了 `.copy[hidden] { display: none }`，不要拿掉。
- 不用 Vue island、不裝套件，只有一小段原生 script。

跟 Cloudflare 有關（不要改掉）：

- Cloudflare 的 Email Address Obfuscation 可能會把 HTML 裡的 email 換成編碼過的內容，再用它自己的 script 還原。所以地址只放在文字節點，不放進任何 HTML 屬性（`data-*`、`aria-label`、`title` 都不要）；script 不 import 地址，點擊當下才讀畫面上那個元素的 `textContent`（trim 過）。
- 複製前會檢查讀到的文字長得像 email；不像（例如還原 script 沒跑，畫面上是 `[email protected]`）就走「複製失敗」，不寫進剪貼簿。
- 2027-01-01 部署後用 curl（瀏覽器的 User-Agent）看線上 `/about/` 的原始碼：地址是原樣的文字，沒有 `__cf_email__` 或 `email-protection`，也就是目前沒有被改寫。之後如果在 dashboard 開了這個功能，沒有 JavaScript 的讀者會看到 `[email protected]` 的連結。

程式位置與插入方式：

- 元件 `src/components/EmailContact.astro`，只在關於頁使用。
- `src/layouts/BlogPost.astro` 在 `.prose` 後面、卡片裡有一個具名 slot `after-prose`；`src/pages/about.astro` 用 `<EmailContact slot="after-prose" />` 填進去。文章頁沒有填，輸出的 HTML 跟以前一樣。之後有別的東西要放在內文下方、卡片裡面，也用這個 slot，不要在 layout 裡加條件判斷。
- 不把元件放進 `.prose`：`prose.css` 的全域規則會套到它身上。

已知的情況與驗證：

- 320px 寬時按鈕會折到地址的下一行（放不下同一列）；390px 是同一列。
- 驗證方式：headless Chrome 對本機與線上各跑一次（滑鼠、Tab／Enter／Space、觸控、失敗路徑、沒有 JavaScript、390px 與 320px、其他頁面沒有聯絡區），都通過。Safari、Firefox 與實體手機沒有實測。

**Mockup：** https://claude.ai/artifact/9SBGYpSdHmEiTu2TR6tY7x （首頁、文章頁，各有桌機與手機版）。靜態匯出版放在 repo 的 `docs/ui/mockups/`，說明在 `docs/ui/README.md`，VS Code 那邊的 Claude 看的是這一份。
 
**雲（2026-12-25）：** 試過「加強暈染」與「蓬鬆積雲」兩個版本，站主決定先維持現狀，不改。

**分享圖片（og:image，2026-12-26）：** 全站共用一張 1200×630。站主從四個方向選了「A 天空」：天空漸層、站名大字靠左、下面是站台描述、左下角網址，文字用深藍 `#0F2A44`。設計稿在 https://claude.ai/artifact/J7dM6DUSHXiv3gEf5FDgJS （沒選的是 B 雲卡片、C 提問、D 雲層之上）。已放進 repo 並上線（commit `cff2dc9`）：檔案是 `src/assets/og-default.png`（1200×630，約 280 KB），`BaseHead.astro` 以它為預設圖，並補了 `og:image:width`、`og:image:height`、`og:image:alt`；佔位圖已刪除。

**網站圖示（favicon，2026-12-26）：** 站主喜歡喝茶，選了東方美人茶的意象：一片揉捻後扭轉的茶乾，顏色是著蜒茶的五色（白毫米白 `#F4EFDD`、橄欖綠 `#8E9B52`、金黃 `#D9B348`、赭紅 `#B5533A`、深褐 `#5E3F28`），透明底、深褐外框。定案是設計稿裡的「捲葉 01 加粗」（同一個畫布，沒選的還有另外九個捲葉變化與螺旋葉、五色一朵）。站主明確不要平整的鮮綠色葉子。`favicon.svg` 與 `favicon.ico`（16／32／48）已覆蓋 `public/` 裡的同名檔（commit `b1aa428`），`BaseHead.astro` 不用改。`favicon.svg` 一度帶著下載時被加上的 C2PA metadata，已在 commit `e8623f4` 換回 753 bytes 的乾淨版本；之後更新圖示用貼文字的方式，不要用下載的檔案。

**SEO 進度（第 8 項，2026-12-26 盤點）：** 已完成：Search Console 以「網域」資源登記 `freedomthenwhat.com`（DNS TXT 驗證，那條紀錄不要刪）並提交 `sitemap-index.xml`；分享圖片；網站圖示。commit `e8623f4` 補上其餘項目：`src/pages/robots.txt.ts` 動態產生 `robots.txt`（含 Sitemap 行）、文章頁 `og:type` 為 `article` 並帶 `article:published_time`（台灣時間當天 00:00）、全站 `og:site_name` 與 `og:locale`（`zh_TW`）、文章頁的 Article JSON-LD；作者名稱在 `src/consts.ts` 的 `AUTHOR_NAME`。2026-12-26 21:25 檢查線上：`robots.txt` 與兩篇文章的 Open Graph 標記都已生效；JSON-LD 已由站主貼上 `/blog/pc-diy-20261225/` 的網頁原始碼確認存在且欄位正確（外部讀取工具會濾掉 script，之後要驗證請直接看原始碼或用 Google 的 Rich Results Test）。JSON-LD 只在單篇文章頁輸出，首頁、列表頁、關於頁沒有是正常的。剩下只是等 Google 收錄（Search Console 的 `sitemap-0.xml` 提交當下顯示「無法讀取」，多半是待處理）。站主 2026-12-26 決定：同意內容被用於 AI 訓練，`robots.txt` 用 Content Signals 明確寫 `search=yes, ai-input=yes, ai-train=yes`（三項都允許）；文章作者名稱用 **Yonas**（JSON-LD 的 `author`，連到關於頁）。
 
**尚未決定：** 首頁要不要有標語（目前沒有）、暗色模式、圖片要不要圖說。
