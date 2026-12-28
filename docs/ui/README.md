# UI 參考資料（第一套 theme「sky」）

這個資料夾只放參考資料，不會被 Astro build 進網站。

- `mockups/home-desktop.html`、`mockups/post-desktop.html`：首頁與文章頁，桌機寬度。
- `mockups/home-mobile.html`、`mockups/post-mobile.html`：同兩頁的手機版（390px），右上按鈕可以開合選單。
- `mockups/tags-mockup.html`：標籤功能（首頁開著懸浮視窗、標籤頁、手機選單）。這一份是打包過的檔案，要開 JavaScript 才看得到；它的外框（導覽列顏色、天空、卡片 padding）跟實際網站不同，只取標籤相關的部分，說明在 `.claude/rules/ui.md` 的「標籤」。
- 直接用瀏覽器開就能看。

## 怎麼用這些參考稿

- 它們是從設計稿匯出的靜態 HTML，樣式全部寫在 inline style，目的是讓版面、間距、字級、顏色有確切數值可以對照。
- 不要把這些 HTML 直接搬進專案。專案的規則是 component 內一律用 `var(--token)`，數值要對應到 `src/styles/tokens.css`；參考稿裡出現、token 裡沒有的數值，先補 token 再用。
- 文章標題、內文、日期都是示範文字。`[站名]` 是佔位。
- 桌機與手機是同一套版面的兩種寬度，實作時用一份 markup 加 media query，不要做成兩套頁面。
- 手機稿的導覽列（選單按鈕）跟桌機稿不同，這是唯一結構不一樣的地方。
- 文章頁灰藍色的方塊是圖片佔位。
- 決定事項以 `.claude/rules/ui.md` 的「UI 方向」為準；參考稿與它不一致時，先問站主。

## 對照目前 repo 要動的地方（以 commit `3c52fd1` 為準）

第 3 到 6 項的程式碼已經在 repo 裡。`CLAUDE.md` 已有「UI 方向」一節，`src/styles/tokens.css` 也已建立，但還沒有任何檔案匯入它。以下是第 7 項做 UI 時會碰到的現況。

### 樣式檔

- 現在只有 `src/styles/global.css`（範本附的 Bear Blog 樣式），由 `src/components/BaseHead.astro` 匯入。
- 要拆成 `tokens.css`、`prose.css`、`themes/`。`global.css` 裡的舊變數（`--accent`、`--black`、`--gray`、`--gray-light`、`--gray-dark`、`--gray-gradient`、`--box-shadow`）整批換掉，不要新舊並存。
- 各頁面和 layout 的 `<style>` 區塊裡有寫死的寬度和顏色（例如 `width: 960px`、`rgb(var(--gray))`），要一起改成 token。

### 字體

- repo 目前用 Astro 的 `fonts` 設定（`astro.config.mjs`）載入本地的 Atkinson，並在 `BaseHead.astro` 用 `<Font cssVariable="--font-atkinson" preload />` 輸出。
- Noto Sans TC 建議走同一套機制，不要另外手寫 Google Fonts 的 `<link>`。`tokens.css` 的 `--font-sans` 到時改成指向那個 `cssVariable`。
- 要查證：Astro `fonts` 用哪個 provider 載入 Noto Sans TC、中文字型檔很大時怎麼切子集。這兩點我沒查。
- Atkinson 沒有中文字，換掉之後 `src/assets/fonts/` 那兩個檔可以刪。

### 頁面與路由

| mockup | 目前的檔案 | 要做的事 |
|---|---|---|
| 首頁（最新文章） | `src/pages/index.astro` 是範本的歡迎頁 | 改成列出最新幾篇，用 `src/lib/posts.ts` 的 `getPosts()` |
| 「查看全部文章」、導覽列「文章」 | `src/pages/blog/index.astro` | 連到 `/blog`，排版還沒設計，先沿用首頁的卡片 |
| 文章頁 | `src/pages/blog/[...slug].astro` 加 `src/layouts/BlogPost.astro` | 套用文章頁 mockup；網址 `/blog/<slug>/` 不變 |
| 導覽列 | `src/components/Header.astro`、`HeaderLink.astro` | 換成 mockup 的項目，拿掉範本的 Astro 社群連結 |
| 頁尾 | `src/components/Footer.astro` | 只留版權，一樣拿掉社群連結 |
| 關於 | `src/pages/about.astro` | 還沒設計，先套文章頁的卡片 |

### 會卡到的細節

- **`heroImage`**：`BlogPost.astro` 還留著這個 prop，`about.astro` 也在用。mockup 的文章頁沒有頭圖，frontmatter 也沒有圖片欄位，建議整個拿掉。`BaseHead.astro` 的分享預設圖已換成 `src/assets/og-default.png`（2026-12-26）。
- **`lang`**：`index.astro`、`blog/index.astro`、`BlogPost.astro` 三處都是 `<html lang="en">`，要改成 `zh-Hant`。
- **站名**：`src/consts.ts` 的 `SITE_TITLE` 還是 `Astro Blog`，站名未定，先不要自己取。
- **還沒有對應功能的導覽項目**：「標籤」頁不存在，「搜尋」沒有實作。不要做出點了沒反應的東西；動工前先問站主是先隱藏，還是連同功能一起做。「RSS 訂閱」連到 `/rss.xml`，這個已經有了。
- **手機選單**：只是開合，用 `<details>` 或幾行 script 就夠，不需要為它做一個 Vue island。
- **雲的裝飾**：照規則做成獨立 component，並尊重 `prefers-reduced-motion`（目前是靜態的，沒有動畫）。
- **build 會先跑 `astro check`**：型別錯誤會讓 build 失敗，Workers Builds 也會跟著失敗，改 layout 的 props 時要注意。

## 實作前要先查證的事

- 640px 這個手機斷點是我先抓的數字，mockup 只畫了 1280 和 390 兩種寬度，中間的寬度沒看過。
- Noto Sans TC 的載入方式，見上方「字體」。
- 圖片圖說、站內搜尋的做法都還沒查套件。
