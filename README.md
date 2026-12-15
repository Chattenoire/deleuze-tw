# deleuze-tw

德勒茲繁體中文閱讀網：<https://chattenoire.github.io/deleuze-tw/>

## 資料夾結構

```
deleuze-tw/
├── index.html                  首頁：所有著作的總覽
├── assets/
│   ├── site.css                首頁與各書目錄頁共用的樣式
│   └── site.js                 沿用閱讀頁的主題設定（白／紙／暗）
├── works/                      著作：每本書一個資料夾
│   └── anti-oedipus/           《反伊底帕斯》
│       ├── index.html          這本書的目錄頁
│       ├── toc.js              各節頁面左側的目錄（所有節共用，各章可收合）
│       ├── ch1_sec1.html       第一章 第 1 節
│       └── ch1_sec2.html …     其餘各節
├── .nojekyll                   告訴 GitHub Pages 直接照原樣發布，不經 Jekyll 處理
└── README.md
```

網址和資料夾一一對應：

| 頁面 | 網址 |
| --- | --- |
| 首頁 | `/deleuze-tw/` |
| 《反伊底帕斯》目錄 | `/deleuze-tw/works/anti-oedipus/` |
| 第一章 第 1 節 | `/deleuze-tw/works/anti-oedipus/ch1_sec1.html` |

## 命名規則

- 書的資料夾：英文書名，全小寫、用連字號，例如 `anti-oedipus`、`a-thousand-plateaus`、`difference-and-repetition`。
- 章節檔案：`ch章_sec節.html`，例如 `ch1_sec2.html`、`ch2_sec1.html`。沒有分節的章用 `ch3.html`；序言等用 `preface.html`。
- 檔名與資料夾名一律不用中文和空白，網址才不會變成亂碼。

## 新增一節

1. 複製一份既有的節（例如 `ch1_sec4.html`）當範本，改掉標題、正文、上一節／下一節，以及 `glossaryData` 裡的術語（每節只放本節新出現的術語）。版面、可收合的術語表和主題設定就會和其他節一致。存成新檔名（例如 `ch1_sec5.html`），上傳到那本書的資料夾 `works/anti-oedipus/`。
2. 打開同資料夾的 `toc.js`，在那一節加上 `file: 'ch1_sec5.html'`。所有頁面的左側目錄會一起更新；新的一章也是在這裡加。
3. 打開同資料夾的 `index.html`，把該節從「待補完」的 `<span class="toc-item">` 改成連結 `<a class="toc-item" href="ch1_sec5.html">`（檔案裡有註解示範）。
4. 把上一節底部的「下一節」按鈕改成連到新的一節。

## 新增一本書

1. 在 `works/` 底下建立新資料夾，例如 `works/a-thousand-plateaus/`。
2. 複製 `works/anti-oedipus/index.html` 到新資料夾，改成那本書的書名與章節。
3. 在首頁 `index.html` 複製一段 `<li>…</li>` 著作卡片，把連結改成 `works/a-thousand-plateaus/`。

## 之後若要放其他類型的內容

和 `works/` 平行再開資料夾即可，例如：

- `notes/`：導讀、讀書筆記
- `glossary/`：跨書共用的術語對照表
- `assets/images/`：圖片

每個資料夾裡放一個 `index.html`，那個資料夾的網址就能直接打開。
