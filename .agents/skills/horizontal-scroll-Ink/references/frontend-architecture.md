# 前端技術責任邊界

## 版本基線

目前 lockfile 解析版本：

| 技術 | 解析版本 | 在本專案的唯一主責 |
| --- | --- | --- |
| Vite | 7.3.6 | 開發伺服器、ES module 入口、production bundle、public 資產複製 |
| GSAP Core | 3.15.0 | 可取消、可覆寫、具 easing 的確定性 tween 與 timeline |
| GSAP ScrollTrigger | 隨 GSAP 3.15.0 | 把有限文件進度 scrub 到快門時間軸；不直接負責無限軌道 |
| Lenis | 1.3.26 | 平滑垂直輸入、提供 scroll/limit、無限相位、程式化捲動 |
| WebP | 瀏覽器原生 | production 場景影像傳輸格式 |
| Playwright | 驗證工具 | 從真實瀏覽器檢查外部行為；不是頁面 runtime 依賴 |

若依賴版本變更，先查官方文件與 release note，再重驗 Lenis/GSAP ticker 整合、ScrollTrigger 更新、無限滾動邊界與 build 輸出。

## 整體資料流

使用者垂直輸入 → Lenis 正規化與平滑 → 模式分流：

- Capture：Lenis 推進一般有限文件位置 → ScrollTrigger 計算進度 → GSAP timeline 寫入快門與相紙狀態。
- Loop：Lenis 直接回報循環 scroll/limit → 純數學換算水平 phase → GSAP quickSetter 寫入軌道 X → 最近索引更新照片、色彩與文字。

場景選擇控制 → 索引正規化 → 圖片預載 → 場景資料一次同步到：

- 手機主照片。
- 手機拍攝後背景。
- 舞台環境背景。
- CSS 主題變數。
- 場景頁籤。
- 模式文案。
- document title。

## HTML5：語意與固定骨架

HTML 只負責存在性、閱讀順序與可操作語意：

- `main` 內只有一個 Hero section。
- sticky stage 內含品牌、模式切換、場景導航、模式文字、水平畫廊、iPhone、照片卡、閃光、暗角與提示。
- 模式切換使用 button 與 tablist/tab 語意；active button 同步 `aria-selected`。
- 11 個場景選擇使用 button；不可用不可聚焦的 div 冒充。
- 主照片使用有語意的 `img` 與場景專屬 alt。
- 33 張重複畫廊卡只作裝飾，整體與個別卡片都不重複暴露給螢幕閱讀器。
- 動態場景名稱與文案使用 polite、atomic live region，避免每一像素滾動都朗讀。
- 轉向提示使用 status 語意。

HTML 不負責：

- 動態場景卡片的三份複製。
- 幾何計算。
- 動畫時間。
- 當前場景狀態。

## CSS：版面、材質與響應式

CSS 負責所有靜態視覺與模式可見性：

### 版面

- Hero 垂直跑道高度。
- sticky stage 的 viewport 固定。
- iPhone 中央定位、外殼比例、圓角、金屬邊框、側鍵、陰影、Dynamic Island 與 home indicator。
- 水平 track 的 flex 排列、卡寬、gap、9:16 比例與左右遮罩。
- capture card 舞台級絕對定位基礎。
- 桌面與手機 breakpoint。
- 矮橫向裝置的轉向覆蓋層。

### 圖層

- stage 建立 isolation，避免 blend mode 汙染外部頁面。
- 背景圖、墨暈、紙紋、畫廊、文字、手機、照片卡、閃光依明確 z-index 疊放。
- 紙紋與所有純裝飾層 `pointer-events: none`。
- 模式 class 決定 capture-only 與 loop-only 元件顯示，不由 JavaScript逐項寫 inline display。

### 材質

- radial/linear gradients 建立暖紙、光暈與遮罩。
- data URI SVG fractalNoise 建立低成本紙紋。
- filter 只處理環境背景或短暫切換。
- mix-blend-mode multiply 處理墨暈與紙紋；screen 處理快門白閃。
- CSS custom properties接收場景 accent 與 wash 色。

### 響應式

- `clamp()` 控制手機、相紙、卡片、邊距與字級。
- `svh` 避免手機瀏覽器動態工具列造成舞台跳動。
- 720px 以下把場景導覽縮成膠囊、把 loop copy 變成底部玻璃卡、縮小水平卡片。
- 1050px 以下簡化 capture 文案。
- 小於 560px 高的橫向 viewport 顯示轉向提示。

CSS 不負責：

- 根據 scroll 計算 active scene。
- 動態建立 33 張卡片。
- 生命週期清理。
- 非同步圖片競態控制。

## JavaScript：狀態、資料與協調

### 場景資料契約

每個場景記錄必須包含：

| 欄位 | 型別 | 用途 | 驗證 |
| --- | --- | --- | --- |
| `src` | URL string | 主照片、環境背景、畫廊卡 | 必須唯一對應 11 個 WebP 之一 |
| `name` | string | 中文場景名稱 | 不空白；避免與其他場景重複 |
| `code` | ASCII string | 編輯式 Romanized label | 全大寫且穩定 |
| `time` | HH:MM | 場景時刻 | 00:00–23:59 |
| `alt` | string | 主照片替代文字 | 描述地貌、天氣與主體，不寫「圖片」 |
| `quote` | short string | 短題句 | 單行；小螢幕可讀 |
| `statement` | string with one newline | 兩行敘事句 | 換行只作排版，不含 HTML |
| `accent` | CSS color | 印章、active 線、強調字 | 與紙色有足夠辨識 |
| `washOne` | CSS color | 第一團墨暈 | 低透明度 |
| `washTwo` | CSS color | 第二團墨暈 | 與第一團有冷暖或明度差 |
| `ambientFilter` | CSS filter string | 環境背景降階 | 不套在主照片穩定狀態 |

### 共用狀態

- `currentMode`：capture 或 loop。
- `activeSceneIndex`：唯一場景索引 0–10。
- `sceneSwitchToken`：淘汰過期的圖片載入回應。
- `imageCache`：每個 URL 對應一個載入 Promise。
- `isInitialized`：避免 load 前的 resize 重建。

### Capture-only 狀態

- GSAP timeline reference。
- 經量測的 start/target 矩形。
- ScrollTrigger instance 由 timeline 擁有。

### Loop-only 狀態

- Lenis instance 與其 GSAP ticker callback。
- 33 張 card references。
- step、cycleWidth、baseX、startIndex。
- 最後已渲染索引，避免同一索引每個 frame 重播文字動畫。
- 軌道 quickSetter。

### 函式責任

- 建立畫廊：只建立三份 DOM、設定載入優先權並保存 card references。
- 量測畫廊：只讀取 offset 與 viewport，計算 step/cycleWidth/baseX。
- 渲染畫廊：只把 scroll 映射成 track X 與最近索引。
- 同步場景：一次更新所有圖像、文字、語意與主題色。
- 切換場景：負責預載、競態 token、淡出/原子更新/淡入。
- 建立 Lenis：負責設定、事件與 ticker 掛接。
- 銷毀 Lenis：移除 ticker，再 destroy；可重複呼叫。
- 建立 capture timeline：量測後建立唯一 timeline 與 ScrollTrigger。
- 銷毀 capture timeline：先 kill ScrollTrigger，再 kill timeline。
- 切換模式：先清理舊模式，再更新 class/ARIA，再初始化新模式。
- resize：180ms 左右 debounce；依當前模式重新量測，不同模式不得互相重建。

## GSAP Core：動畫引擎

GSAP Core 負責：

- `set`：建立可重播的初始狀態與清除舊 inline transform。
- `timeline`：組織快門模式的相對時間。
- `to/fromTo`：照片、文字、閃光與場景切換。
- `quickSetter`：每一影格只更新水平軌道 transform。
- `utils.toArray`：把 DOM 集合轉成穩定陣列。
- overwrite 與 kill：避免快速場景切換疊加動畫。

GSAP Core 不負責：

- 讀取原生滾輪。
- 決定文件的 scroll limit。
- 建立語意 DOM。
- 壓縮影像。

只動畫 transform、opacity 與必要的短期 filter。capture card 的 width/height/border 是刻意的 FLIP-like 幾何變化，元素數量只有一個；其他高頻元素避免 layout properties。

## ScrollTrigger：有限進度轉譯器

ScrollTrigger 只在 capture 模式建立：

- trigger 是整個 Hero。
- start 為 Hero 頂端抵達 viewport 頂端。
- end 為 Hero 底部抵達 viewport 底部。
- scrub 約 0.75，讓滾動與時間軸有輕微追隨。
- invalidateOnRefresh 允許 resize 後重算。
- onUpdate 只更新有限階段提示，不處理場景資料。

Loop 模式雖在 Lenis scroll event 中呼叫 ScrollTrigger update，以維持全域同步，但水平軌道不得由另一個 ScrollTrigger scrub 重複控制。

## Lenis：輸入與捲動狀態

Lenis 負責：

- 接管並平滑滑鼠滾輪、觸控板、觸控與 anchor 捲動。
- capture 使用有限模式，loop 使用 infinite 模式。
- 提供 scroll、limit 與 programmatic scrollTo。
- autoRaf 關閉後由 GSAP ticker 餵入毫秒時間。

Lenis 不負責：

- 寫入場景軌道 transform。
- 決定 active scene。
- 播放快門。
- 更新文案。

## Vite：開發與產出

Vite 負責：

- 以原生 ES module 方式載入 JavaScript 與 CSS。
- 解析 npm dependencies。
- 提供快速開發伺服器與 HMR。
- production build 時打包 runtime 程式碼。
- 原樣複製 public 中的 11 個 WebP。

Vite 不負責圖片生成、不保證 runtime 互動正確，也不取代真實瀏覽器驗收。

## WebP 與來源 PNG

- PNG 是編輯母檔，放在不會被 production 自動服務的來源區。
- WebP 是 runtime 檔案，兼顧透明度不需要時的體積與細節。
- HTML/JavaScript 只引用 WebP。
- 33 張卡片重用 11 個 URL；瀏覽器快取負責避免重複傳輸。
- 影像壓縮後仍需目視檢查霧、乾筆與飛白。

## Browser APIs

| API | 單一用途 |
| --- | --- |
| `requestAnimationFrame` | 把模式初始化或 resize 後量測延到 layout 穩定的下一影格 |
| `requestIdleCallback` | 閒置時預載相鄰場景；缺少支援時不影響主流程 |
| `Image` | 預載並以 Promise 表示成功或失敗 |
| `DocumentFragment` | 一次插入 33 張卡片，降低重排 |
| `getBoundingClientRect` | 量測舞台、手機螢幕與驗收手機固定矩形 |
| `getComputedStyle` | 讀取實際圓角、背景透明度與 3px 邊框 |
| `matchMedia` | 判斷 reduced motion |
| `history.scrollRestoration` | 阻止重新載入時落在中段錯誤狀態 |
| resize event + debounce | 重新計算幾何，避免每個 resize event 重建 |

## Playwright：最高層驗收

Playwright 從瀏覽器外部驗證使用者可見結果：

- 頁面、JS、CSS、WebP request 均成功。
- console 與 page error 為零。
- capture 最終 border 計算值為 3px。
- loop 捲動前後手機矩形不變。
- 33 張卡片與 11 個唯一場景都存在。
- 文案、場景與 active 狀態同步。
- 桌面與手機無水平溢位。
- 模式反覆切換不增加輸入倍速。

測試不得只搜尋函式名稱、class 名稱或套件匯入；這些是實作細節，不能證明 Hero 行為成立。

## 效能與清理

- 高頻 scroll handler 不查詢整個 DOM、不建立 tween、不改 width/height。
- 軌道只用 quickSetter 寫 transform。
- active scene 未改變時立即返回。
- resize debounce 後才量測。
- 圖片 Promise 快取；相鄰預載放到 idle。
- 離開模式或 beforeunload 時清理 ScrollTrigger、GSAP timeline、Lenis 與 ticker callback。
- `will-change` 只放在確實長時間移動的 track、device 或單一 capture card，不普遍套用。

## 無障礙

- 模式與場景 control 可鍵盤聚焦。
- roving tabIndex 只讓目前 tab 進入正常 Tab 順序。
- focus-visible 有清楚外框或顏色變化。
- 不攔截含 Alt/Ctrl/Meta 的快捷鍵，也不攔截表單內左右鍵。
- 主照片 alt 隨場景更新；裝飾副本 alt 為空並 aria-hidden。
- live region 只在索引改變時更新。
- reduced motion 必須保留內容與控制，不以空白取代動畫。
