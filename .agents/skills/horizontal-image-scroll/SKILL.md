---
name: horizontal-image-scroll
description: 使用 GSAP ScrollTrigger，將既有圖片依指定順序製作成由垂直滾動驅動的有限水平橫移段落。適用於圖片已備妥、需求只包含按序水平瀏覽；不生成或修改圖片、不製作無限循環，也不擴充無關 UI。
---

# 既有圖片水平捲動

把使用者已提供或專案已存在的圖片，依既定順序排列成單一水平軌道。使用者向下捲動時固定該段落，軌道由右向左移動，依序露出第一張到最後一張；反向捲動時必須完全可逆。

## 範圍閘門

使用本技能時，只實作下列結果：

- 消費既有圖片 URL、import、資料陣列或既有 DOM。
- 保留使用者指定的圖片順序；沒有明示順序時，以既有資料或 DOM 順序為準。
- 使用有限的 GSAP ScrollTrigger 將垂直捲動進度映射為水平位移。
- 依內容實際寬度量測距離，支援不同圖片寬度、間距與響應式視窗。

除非使用者另外要求，不要：

- 生成、重繪、裁切、重新壓縮或重新命名圖片。
- 依檔名、日期、顏色或模型判斷自行重排圖片。
- 複製首尾節點、套用 modulo 或製作無限循環。
- 加入 iPhone、快門、場景文案、輪播按鈕、進度導覽或其他產品介面。
- 加入 Lenis、ScrollSmoother 或第二套滾動引擎；若專案原本已有平滑滾動，沿用其既有整合。
- 為單純水平位移加入 `containerAnimation`；只有另有依水平位置觸發的子動畫時才需要它。

## 輸入契約

實作前確認：

1. 圖片來源可讀且沒有 404。
2. 圖片順序有單一真相來源，優先序為：使用者明示清單、既有資料陣列、既有 DOM。
3. 每張圖片是否為內容圖片或裝飾圖片；內容圖片保留既有 `alt`，裝飾圖片使用空 `alt`。
4. 目標區段、軌道與圖片項目的現有 selector，避免重建使用者已有的結構。
5. 專案使用原生 JavaScript、React 或其他框架，以便選擇正確清理方式。

若只有資料夾而沒有任何順序資訊，先採自然數字排序並清楚回報此假設；不得使用會把 `10` 排在 `2` 前面的純字典排序。

## 核心結構

維持三層責任：

```text
section / trigger       垂直捲動範圍與 pin 對象
└─ viewport             裁切水平溢位
   └─ track             唯一被水平 transform 的元素
      └─ item × N       依來源順序排列的既有圖片
```

- Pin 外層 section 或 viewport，永遠不要同時水平動畫被 pin 的元素。
- Track 使用單列 flex、`width: max-content` 與 `will-change: transform`。
- Item 使用 `flex: 0 0 auto`，不能因 flex shrink 改變量測結果。
- 只在 viewport 層隱藏水平溢位；避免以 body 的全域裁切掩蓋真正的版面錯誤。

## ScrollTrigger 契約

1. 載入並只註冊一次 `gsap.registerPlugin(ScrollTrigger)`。
2. 等所有參與版面的圖片完成 decode；字型會影響 caption 寬度時也等待 `document.fonts.ready`。
3. 每次量測使用：`distance = max(0, track.scrollWidth - viewport.clientWidth)`。
4. 當 `distance === 0` 時，不建立 pin 或空動畫。
5. 將 track 從 `x: 0` 動畫到 `x: -distance`；正常向下捲動會依序顯示第一張到最後一張。
6. 水平 tween 必須使用 `ease: "none"`，ScrollTrigger 使用 `scrub`，不能在同一 trigger 再混用 `toggleActions`。
7. `end` 使用函式從最新 distance 推導，並設 `invalidateOnRefresh: true`。
8. 圖片、字型或動態內容改變尺寸後呼叫 `ScrollTrigger.refresh()`。
9. 元件卸載、頁面切換或重建前，revert GSAP context 或 kill 專屬 trigger。

需要可直接改寫的原生 JavaScript／React 模式、CSS、圖片就緒流程與驗收矩陣時，讀取 [implementation.md](references/implementation.md)。

## 建置順序

1. 盤點現有圖片、順序、尺寸與既有版面；不要先寫動畫。
2. 沿用既有語意 DOM；缺少時才建立 section、viewport、track、items。
3. 先讓沒有 JavaScript 的水平內容結構正確，再加入 GSAP。
4. 等圖片與會影響寬度的字型就緒。
5. 量測 track 可移動距離並建立單一 top-level tween。
6. 使用 pin、`scrub`、`ease: "none"` 與 refresh-safe 函式值。
7. 加入 reduced-motion 靜態或原生 overflow 降級。
8. 在真實瀏覽器驗證正向、反向、首尾、resize、手機與清理。

## 不變條件

- 視覺順序必須等於輸入順序。
- 初始狀態可看見第一張；結束狀態可完整到達最後一張。
- 水平位移只能在 `0` 到 `-distance` 之間，不得露出軌道之外的空白。
- 向上捲回時所有位置可逆，不得重建 DOM 或跳回起點。
- Pin 不得產生頁面突然跳動；正式環境不得保留 markers。
- Resize 後重新量測，不能沿用載入前或舊視窗的固定像素。
- `prefers-reduced-motion: reduce` 下不強迫使用者經歷長距離 scrub 動畫。
- 不攔截 wheel 或 touch 事件來手寫捲動；讓瀏覽器與 ScrollTrigger 管理垂直進度。

## 完成標準

只有在 production build 成功、所有圖片成功載入、圖片順序正確、首尾均可到達、正反向捲動可逆、pin 期間沒有版面跳動、視窗改變後距離正確、沒有非預期的整頁水平捲軸、reduced-motion 可讀，且元件重建不累積 ScrollTrigger 時，才能交付。
