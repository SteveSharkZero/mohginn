# 實作藍圖

本文件描述如何把 canonical 專案重建成相同的 DOM、CSS、狀態與 JavaScript 資料流。動畫逐段數值以兩個模式文件為準；圖片與檔案指紋以 `project-manifest.md` 為準。

## 1. 系統邊界

這是一個單頁、單 Hero、純前端作品：

- 沒有路由、後端、資料庫、登入或 CMS。
- 沒有 React 或元件框架。
- 11 組場景資料都在 `src/main.js`。
- 核心 DOM 在 `index.html`；只有 33 張循環卡片由 JavaScript 建立。
- CSS 負責靜態構圖、iPhone 外觀、響應式與模式顯隱。
- Lenis 負責平滑後的滾動狀態。
- GSAP 負責時間線與高頻 transform 寫入。
- ScrollTrigger 只服務快門模式的 scrub 時間線。

## 2. HTML 文件契約

### 2.1 文件頭

- `<html lang="zh-Hant">`
- UTF-8；viewport 為 `width=device-width, initial-scale=1.0`
- description：`一個以潑墨山水為題的捲動式 iPhone 快門 Hero 體驗。`
- theme color：`#e8e0d1`
- 初始 title：`一瞬入山水`
- `<body class="is-loop-mode">`
- 結尾載入 `<script type="module" src="/src/main.js"></script>`

### 2.2 DOM 樹

類別與 ID 都是實作契約；重新命名時必須同步修正 JS、CSS、文件與驗證器。

```text
body.is-loop-mode
└─ main
   └─ section.hero#hero[aria-label]
      └─ div.hero__stage
         ├─ div.ambient-landscape[aria-hidden]
         ├─ div.ink-wash.ink-wash--one[aria-hidden]
         ├─ div.ink-wash.ink-wash--two[aria-hidden]
         ├─ div.paper-grain[aria-hidden]
         ├─ header.masthead
         │  ├─ a.brand[href="#hero"]
         │  │  ├─ span.brand__seal[aria-hidden] = 墨
         │  │  └─ span.brand__text = MÒ GUĀNG / VISUAL STUDY
         │  └─ p.masthead__edition = FIELD NOTE · 08 / 24
         ├─ div.mode-switch[role="tablist"]
         │  ├─ button[role="tab"][data-mode="capture"]
         │  └─ button.is-active[role="tab"][data-mode="loop"]
         ├─ nav.scene-nav[aria-label]
         │  ├─ div.scene-nav__heading > span + span#scene-total
         │  ├─ div.scene-nav__current[aria-live][aria-atomic]
         │  │  └─ span#scene-index + strong#scene-name
         │  ├─ div.scene-nav__rail[role="tablist"]
         │  │  └─ 11 × button.scene-tab[role="tab"][data-scene="0..10"]
         │  └─ div.scene-nav__controls
         │     └─ previous button + keyboard hint + next button
         ├─ div.hero-copy
         │  └─ eyebrow + h1「一瞬／入山水」+ body copy
         ├─ div.loop-gallery[aria-hidden="true"]
         │  └─ div.loop-track#loop-track + div.loop-gallery__axis
         ├─ div.loop-copy[aria-live][aria-atomic]
         │  ├─ span#loop-index + span#loop-code
         │  ├─ h2#loop-name + p#loop-quote
         │  └─ p.loop-copy__statement#loop-statement
         ├─ div.loop-cue[aria-hidden]
         ├─ div.device-wrap#device-wrap
         │  ├─ div.device-shadow[aria-hidden]
         │  └─ div.phone#phone[aria-label]
         │     ├─ 4 × span.phone__button[aria-hidden]
         │     └─ div.phone__screen#phone-screen
         │        ├─ div.screen-after[aria-hidden]
         │        │  └─ image + veil + index + copy
         │        ├─ div.camera-ui[aria-hidden]
         │        │  └─ top + focus + level + bottom
         │        ├─ div.dynamic-island[aria-hidden]
         │        └─ div.home-indicator[aria-hidden]
         ├─ figure.capture-card#capture-card[aria-label]
         │  └─ img#capture-image + figcaption
         ├─ div.shutter-flash#shutter-flash[aria-hidden]
         ├─ div.shutter-vignette[aria-hidden]
         ├─ div.capture-meta[aria-hidden]
         ├─ div.scroll-cue[aria-hidden]
         └─ p.orientation-note[role="status"]
```

### 2.3 必要 ID

以下 16 個 ID 各出現一次：

```text
hero, scene-total, scene-index, scene-name,
loop-track, loop-index, loop-code, loop-name, loop-quote, loop-statement,
device-wrap, phone, phone-screen, capture-card, capture-image, shutter-flash
```

### 2.4 初始 ARIA 與鍵盤狀態

- capture tab：`aria-selected="false"`。
- loop tab：`class="is-active"`、`aria-selected="true"`。
- 場景 0 tab 是 active；JS 初始化後其 `tabIndex = 0`，其餘為 `-1`。
- 目前場景與 loop 文案分別使用 `aria-live="polite"`、`aria-atomic="true"`。
- 環境紋理、相機裝飾、循環卡與提示均對輔助技術隱藏。
- `#capture-image` 保留真實 alt；循環卡圖片使用空 alt。

## 3. CSS 實作契約

### 3.1 全域 token

```css
--paper: #e8e0d1;
--ink: #181b19;
--persimmon: #b8492e;
--teal: #254c4a;
--wash-one: rgba(37, 76, 74, 0.7);
--wash-two: rgba(43, 45, 42, 0.82);
```

後三個場景色由 JS 更新。UI 字型採 `Inter, "Helvetica Neue", Arial, sans-serif`；中文藝術文字採 `"Noto Serif TC", "Songti TC", serif`。

### 3.2 頁面與 sticky 舞台

| 狀態 | Hero 高度 | 最小高度 |
|---|---:|---:|
| capture 桌面 | `300svh` | `1800px` |
| loop 桌面 | `500svh` | `3000px` |
| capture ≤720px | `280svh` | 舞台另設 560px |

`.hero__stage` 必須使用 `position: sticky; top: 0; height: 100svh; min-height: 620px; overflow: hidden; isolation: isolate`。手機將 min-height 改為 `560px`。body 最小寬度 `320px`、隱藏水平溢位；loop 模式另設 `overscroll-behavior: none`。

### 3.3 主要視覺堆疊

| z-index | 元素 | 用途 |
|---:|---|---|
| -6 | `.ambient-landscape` | 淡化場景背景 |
| -4 | `.ink-wash` | 場景色墨洗 |
| 3 | `.loop-gallery` | 水平長卷卡片 |
| 4–5 | `.hero-copy`、`.capture-meta` | 快門敘事 |
| 10 | `.device-wrap` | 中央 iPhone |
| 14 | `.capture-card` | 成像卡 |
| 20 | `.loop-copy` | 無限環景文字 |
| 21–22 | vignette、flash | 快門效果 |
| 24 | masthead、scroll cue | 品牌與進度 |
| 30 | `.paper-grain` | 紙張顆粒 |
| 32 | `.scene-nav` | 場景導覽 |
| 36 | `.mode-switch` | 模式控制 |
| 40 | `.orientation-note` | 矮橫向遮罩 |

顆粒層必須 `pointer-events: none`；以內嵌 SVG `feTurbulence`、`mix-blend-mode: multiply`、opacity `0.16` 形成紙感。

### 3.4 iPhone 幾何

`.device-wrap` 絕對置中，比例 `393 / 852`，`perspective: 1000px`：

| 視窗／模式 | 高度 |
|---|---:|
| 桌面 capture | `min(81svh, 838px)` |
| 桌面 loop | `min(79svh, 818px)` |
| 手機 capture | `min(80svh, 720px)` |
| 手機 loop | `min(72svh, 660px)` |

`.phone` 使用多層灰黑漸層、外框、內高光與陰影；圓角 `clamp(43px, 4.3vw, 61px)`。`.phone__screen` inset `8px`，圓角 `clamp(36px, 3.8vw, 53px)`，並裁切內容。

不可省略 action、volume-up、volume-down、power 四枚側鍵。動態島 top `11px`、寬 `31%`、高 `3.8%`；Home indicator bottom `7px`、寬 `34%`、高 `4px`。

### 3.5 模式顯隱

`body.is-loop-mode`：

- 顯示 `.loop-gallery`、`.loop-copy`、`.loop-cue`。
- 隱藏 `.scene-nav`、`.hero-copy`、`.capture-meta`、`.scroll-cue`、`.camera-ui`、`.shutter-vignette`、`.shutter-flash`。
- 隱藏 `.capture-card figcaption`。

這是 body class 驅動的樣式狀態，JS 不逐一設定 display。

### 3.6 無限長卷卡片

桌面寬度／間距：`clamp(142px, 11.6vw, 190px)`／`clamp(36px, 4.3vw, 70px)`。手機改為 `clamp(92px, 26vw, 108px)`／`clamp(52px, 15vw, 66px)`。

卡片比例 `9 / 16`；基準 opacity `0.48`、scale `0.94`；active opacity `0.86`、scale `1`。圖片 `object-fit: cover`。track 使用 `width: max-content`、`will-change: transform`，畫廊左右 mask 漸隱。

### 3.7 Capture card 與響應式

初始 CSS 容器為 `top: 0; left: 0; width: 100px; height: 200px; border: 0 solid #fff`；真正初始幾何由 JS 量測手機螢幕。終態白邊必須由 timeline 動畫到 `3px`，不能一開始就出現。

斷點：

- `max-width: 1050px`：收窄 hero copy，隱藏 body copy。
- `max-width: 720px`：重排題頭、模式切換、場景控制、裝置、長卷卡、文案與進度。
- `max-height: 560px` 且 landscape：顯示「請將裝置轉為直向瀏覽」。
- `prefers-reduced-motion: reduce`：CSS 關閉非必要提示；JS 直接設定 capture 終態。

## 4. JavaScript 模組契約

### 4.1 匯入與註冊

匯入順序固定為 GSAP、ScrollTrigger、Lenis、Lenis CSS、專案 CSS，接著立即執行 `gsap.registerPlugin(ScrollTrigger)`。

```js
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./styles.css";
```

### 4.2 場景 schema

`SCENES` 是 11 個 plain objects 的固定陣列。每項包含：`src`、`name`、`code`、`time`、`alt`、`quote`、`statement`、`accent`、`washOne`、`washTwo`、`ambientFilter`。內容與順序以 `scene-catalog.md` 為準；索引是全系統主鍵。

### 4.3 必要共享狀態

| 狀態 | 初始值 | 職責 |
|---|---|---|
| `timeline` | undefined | capture GSAP timeline |
| `resizeFrame` | undefined | resize 防抖 timer |
| `sceneTransition` | undefined | 一般場景淡出／淡入 timeline |
| `lenis` | undefined | 當前模式的滾動實例 |
| `lenisTicker` | undefined | 注入 GSAP ticker 的 RAF callback |
| `loopCards` | `[]` | 33 張循環卡元素 |
| `loopStep` | `1` | 相鄰卡片 offsetLeft 差 |
| `loopCycleWidth` | `1` | 11 個步距總寬 |
| `loopBaseX` | `0` | 中間週期對齊 viewport 的基準 x |
| `loopStartIndex` | `0` | 進入 loop 時的場景索引 |
| `loopRenderedIndex` | `-1` | 避免重複渲染同場景 |
| `loopXSetter` | undefined | GSAP quickSetter |
| `isInitialized` | `false` | load 後才允許 resize 重建 |
| `currentMode` | `"loop"` | 目前模式 |
| `activeSceneIndex` | `0` | 全系統目前場景 |
| `sceneSwitchToken` | `0` | 排除過期非同步換圖 |
| `imageCache` | scene 0 resolved | 圖片預載 Promise map |

另提供純函式 `clamp(min, value, max)` 與可處理負數的 `modulo(value, length)`。

### 4.4 函式清單與單一職責

依此順序定義：

1. `buildLoopTrack()`：建立 3 個週期、33 張 card 與 quickSetter。
2. `measureLoopLayout()`：量測 step、cycle width、base x。
3. `updateLoopCopy(scene, index, animate)`：更新 loop live region 與短轉場。
4. `setLoopScene(index, animate)`：正規化索引，同步共享場景與 active card。
5. `renderLoop(scroll)`：把 scroll 映射為 phase、track x 與最近場景。
6. `scrollLoopToScene(requestedIndex)`：尋找最短環形距離並呼叫 Lenis。
7. `destroyLenis()`：移除 ticker callback，再 destroy 實例。
8. `createLenis({ infinite })`：建立模式設定並接上 ticker。
9. `preloadScene(scene)`：以 Promise map 快取預載。
10. `updateSceneContent(scene, index)`：同步圖片、文字、色彩、title 與 tabs。
11. `changeScene(requestedIndex)`：以 token 保護的非同步淡出／換圖／淡入。
12. `setupSceneNavigator()`：綁定 tabs、方向按鈕與左右鍵。
13. `measureLayout()`：量測手機螢幕與照片終點。
14. `setInitialState(layout)`：重設 capture card 與快門透明度。
15. `buildTimeline()`：建立 ScrollTrigger capture timeline。
16. `killCaptureTimeline()`：kill trigger 與 timeline。
17. `setReducedCaptureState()`：直接設置 capture 可讀終態。
18. `prepareLoopVisual()`：清除 capture inline 狀態並同步 loop 起點。
19. `updateModeButtons()`：同步 class、ARIA selected 與 tabindex。
20. `setMode(nextMode, options)`：唯一模式轉換入口。
21. `setupModeSwitch()`：綁定模式按鈕。
22. `init()`：load 後建立 track、模式控制與初始 loop。

### 4.5 初始化時序

```text
模組解析
├─ registerPlugin
├─ 建立 SCENES、DOM refs、共享狀態
├─ setupSceneNavigator()
│  ├─ 綁定 11 scene tabs、prev/next、ArrowLeft/ArrowRight
│  ├─ updateSceneContent(scene 0)
│  └─ idle preload scene 1
└─ window load → init()
   ├─ html 加 is-ready
   ├─ history.scrollRestoration = manual
   ├─ isInitialized = true
   ├─ buildLoopTrack()
   ├─ setupModeSwitch()
   └─ setMode("loop", { initial: true })
```

量測必須等 `window.load`，避免圖片或 CSS 未完成時取得錯誤幾何。

### 4.6 模式狀態機

`setMode()` 的完整順序：

```text
收到 nextMode
├─ 若非 initial 且等於 currentMode → return
├─ kill sceneTransition
├─ kill capture timeline
├─ destroy Lenis 與 ticker callback
├─ window.scrollTo(0, 0, auto)
├─ 寫入 currentMode
├─ toggle body.is-loop-mode
├─ updateModeButtons()
└─ 分支
   ├─ loop
   │  ├─ createLenis({ infinite: true })
   │  ├─ immediate scrollTo(0)
   │  └─ requestAnimationFrame → resize + prepareLoopVisual
   └─ capture
      ├─ createLenis({ infinite: false })
      ├─ immediate scrollTo(0)
      └─ requestAnimationFrame
         ├─ reduced motion → setReducedCaptureState
         └─ 一般 → buildTimeline + ScrollTrigger.refresh
```

切模式保留 `activeSceneIndex`。loop 用它設定 `loopStartIndex`；capture 沿用同一張主圖與文案。

### 4.7 Lenis 與 GSAP ticker

共同設定：

| 欄位 | 值 |
|---|---:|
| `autoRaf` | false |
| `lerp` | 0.085 |
| `smoothWheel` | true |
| `syncTouchLerp` | 0.08 |
| `touchInertiaExponent` | 1.65 |
| `touchMultiplier` | 0.9 |
| `gestureOrientation` | vertical |
| `orientation` | vertical |
| `anchors` | true |

模式差異：

| 欄位 | loop | capture |
|---|---:|---:|
| `infinite` | true | false |
| `syncTouch` | true | false |
| `wheelMultiplier` | 0.82 | 0.92 |
| `overscroll` | false | true |

scroll callback 先 `ScrollTrigger.update()`，loop 再 `renderLoop(event.scroll)`。由 GSAP ticker 呼叫 `lenis.raf(time * 1000)`，並設 `gsap.ticker.lagSmoothing(0)`。

### 4.8 場景同步扇出

`updateSceneContent()` 一次同步：

```text
scene + index
├─ #capture-image src + alt
├─ .screen-after__image background
├─ .ambient-landscape background + filter
├─ :root --persimmon / --wash-one / --wash-two
├─ screen-after quote + 3-digit frame
├─ capture-meta statement
├─ capture-card caption code/time + frame
├─ scene-nav index + name
├─ document.title
└─ 11 scene tabs active class / aria-selected / tabindex
```

`setLoopScene()` 再更新 loop 文案與 33 張卡的 active class。禁止手機圖、周邊卡、文字與顏色各自維護不同索引。

### 4.9 圖片競態處理

`changeScene()` 必須依序：

1. 正規化索引至 0–10；相同索引直接 return。
2. 遞增 `sceneSwitchToken`，保存局部 token，加 loading class。
3. await cache 中的圖片 Promise。
4. 載入失敗只移除 loading，保留上一個成功畫面。
5. await 後 token 不符就 return。
6. kill 上次轉場，淡出主圖、screen-after 與 ambient。
7. 寫入 activeSceneIndex，呼叫 `updateSceneContent()`。
8. 淡入；完成後以 idle callback 預載前後相鄰場景。

token 不可省略，否則慢網路下快速切換會讓舊圖覆蓋新圖。

### 4.10 Resize 與卸載

- resize 每次先清舊 timer，固定 180ms 防抖。
- 尚未初始化就 return，否則先 `lenis.resize()`。
- loop：保存 scroll、重新量測、prepare、再以保存的位置 render。
- capture：依 reduced motion 設終態或重建 timeline，再 refresh。
- beforeunload 只執行一次，kill capture timeline 並 destroy Lenis。

## 5. 兩種模式隔離規則

| 面向 | 快門成像 | 無限環景 |
|---|---|---|
| 主要映射 | 0–1 ScrollTrigger progress | Lenis scroll / limit → phase |
| Lenis infinite | false | true |
| 主動畫 | 可逆 scrub timeline | 每幀 transform + active scene |
| 手機 | 終段微右移與 3D 旋轉 | 始終置中 |
| 周邊圖片 | 單張移到左下 | 33 張水平卡無縫循環 |
| 文字 | capture meta 與 caption | loop live region |
| reduced motion | 直接顯示終態 | 保留手動場景取得方式 |

共享資料、手機 DOM、圖片同步與模式控制；不共享滾動數學或動畫時間線。

## 6. 交叉引用與不可接受降級

- 快門時間點、duration、ease、量測公式：`capture-mode.md`
- 長卷相位、base x、最短環形距離：`infinite-scroll-mode.md`
- 11 組完整資料：`scene-catalog.md`
- 圖像技法與替代圖邊界：`painting-style.md`
- 技術分工：`frontend-architecture.md`
- 瀏覽器驗收：`verification.md`

可接受降級：單圖載入失敗時保留上一張；沒有 `requestIdleCallback` 時略過背景預載；reduced motion 直接顯示可讀狀態；矮橫向顯示方向提示。

不可接受降級：移除模式、減少場景、讓手機在 loop 離開中心、取消 3px 白框、把循環改成首尾跳回，或讓圖像與文字不同步。

## 7. 重建後證據

1. `npm run build` 成功。
2. `verify-reproduction.mjs --structural` 成功。
3. R2 的 22 個 canonical 資產全部通過；若要求來源逐位元組相同，再執行 `--exact`。
4. 依 `verification.md` 以真實瀏覽器驗證桌面、手機、鍵盤、模式切換、首尾循環與 reduced motion。

靜態驗證器無法判斷動畫是否真的流暢、畫面是否遮擋或朗讀品質；瀏覽器驗收不可省略。
