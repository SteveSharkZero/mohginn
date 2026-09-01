# 驗證策略與可驗收行為

## 唯一最高層接縫

主要驗收接縫是「真實瀏覽器中完整渲染並可操作的單一 Hero」。

理由：

- 兩種模式跨越 HTML、CSS、JavaScript、GSAP、ScrollTrigger、Lenis、圖片解碼與 viewport 幾何。
- 只測函式或 class 名稱無法證明手機真的固定、白框真的 3px、循環真的無縫。
- 一個高層接縫可同時捕捉資產 404、套件初始化、樣式錯位、輸入映射與響應式回歸。

除非純數學函式出現反覆回歸，不新增大量低層測試接縫。若要為 modulo、最短循環距離或 scroll-to-index 增加單元測試，仍須保留瀏覽器測試作最終依據。

## 靜態復刻驗證器

先以 skill 內建的唯讀檢查器擋下缺檔、錯誤場景順序、關鍵實作遺漏、依賴漂移與資產被替換；再進入真實瀏覽器驗收。

在專案根目錄執行：

```powershell
node .agents/skills/build-ink-scroll-iphone-hero/scripts/verify-reproduction.mjs . --structural
```

`--structural` 仍會要求 22 個 canonical 圖片的路徑、位元組、尺寸與 SHA-256 相同，並檢查 HTML、CSS、JavaScript、場景資料、宣告依賴與鎖定版本。若要額外確認五個產品來源檔也逐位元組相同：

```powershell
node .agents/skills/build-ink-scroll-iphone-hero/scripts/verify-reproduction.mjs . --exact
```

靜態通過只證明「來源與已知結構沒有偏離」，不能證明渲染幾何、插值過程、效能、可操作性或輔助技術輸出，因此不得取代下列瀏覽器矩陣。

## 測試環境矩陣

最低矩陣：

| ID | Viewport | 輸入 | 目的 |
| --- | --- | --- | --- |
| D1 | 1440 × 1000 | 滑鼠滾輪、點擊、鍵盤 | 桌面主版面、手機固定、左右場景帶 |
| D2 | 1280 × 720 | 滑鼠滾輪 | 較矮桌面、sticky 舞台與文案碰撞 |
| M1 | 390 × 844 | 觸控等效滾動、點擊、鍵盤模擬 | 直向手機、底部文案卡、中央手機 |
| M2 | 320 × 700 | 滾動、點擊 | 最小支援寬度、無水平溢位 |
| L1 | 844 × 390 | 載入 | 矮橫向轉向提示 |
| R1 | 1440 × 1000 + reduced motion | 點擊、鍵盤 | capture 靜態完成狀態與 loop 退化 |

## 建置與載入

### BUILD-01

- 執行 production build。
- 期望：exit code 0；沒有 unresolved import、CSS parse error 或 missing asset。

### LOAD-01

- 打開 build 或 dev server 根路徑。
- 期望：document、JavaScript、CSS 與 11 個唯一 WebP 均為成功回應。

### LOAD-02

- 監聽 console error、page error 與 failed request。
- 期望：三者皆為零。

### LOAD-03

- 等候 load 與下一個 animation frame。
- 期望：Hero 已初始化，手機與第一場景可見；不依賴使用者先 resize。

## Capture 模式

### CAP-01 初始

- 切到快門模式並回到頁面頂端。
- 期望：完整 iPhone 外殼置中；單張目前照片對齊螢幕；相機 UI 可見；左下相紙與捕捉文字未顯示。

### CAP-02 快門

- 緩慢滾過快門點。
- 期望：對焦框先有短脈衝；整個舞台只短促閃白一次；手機有極輕微壓縮回彈。
- 不接受：長時間白畫面、每次微小 scroll 重播獨立閃光、只有照片區閃而舞台不閃。

### CAP-03 相紙連續性

- 從快門前逐步捲到完成狀態。
- 期望：同一照片卡從手機螢幕矩形連續移到左下；中途沒有來源圖片跳換或瞬間消失。

### CAP-04 白框

- 在完成狀態讀取相紙四側 computed border width 與 color。
- 期望：四側均為 3px，顏色為不透明白色。

### CAP-05 最終構圖

- 期望：相紙位於左下安全距離內並略逆時針旋轉；手機位於右側但完全留在 viewport；拍攝後題句、相紙圖說與捕捉說明可讀。

### CAP-06 可逆

- 從完成狀態捲回頂端。
- 期望：相紙回到手機螢幕且邊框回到 0；閃光、暗角、旋轉與文字沒有殘留。

### CAP-07 場景切換

- 快速連點三個非相鄰場景。
- 期望：最後一次選擇獲勝；所有圖層與文字一致；較慢的早期圖片載入不得覆蓋最後選擇。

### CAP-08 reduced motion

- 啟用 reduced motion 後載入 capture。
- 期望：Hero 不提供長滾動動畫；直接顯示可讀的捕捉完成狀態；3px 白框與場景操作仍存在。

## Infinite-scroll 模式

### LOOP-01 初始 DOM

- 切到無限長卷模式。
- 期望：33 張 loop card；每個場景索引出現三次；只有 11 個唯一 src。

### LOOP-02 手機固定

1. 在初始狀態記錄手機外框 `getBoundingClientRect()`。
2. 捲動超過三個場景步距。
3. 再記錄矩形。
4. 比較 x、y、width、height。

期望：每個差異不超過 0.5px。不得只檢查 CSS class；必須讀取實際矩形。

### LOOP-03 垂直到水平

- 發出正向垂直 wheel。
- 期望：文件垂直 scroll 狀態改變；loop track X 單調向左；手機 X 不變。
- 發出反向 wheel。
- 期望：track X 反向移動；場景順序反轉。

### LOOP-04 整齊排列

- 取可視的至少五張卡片。
- 期望：top/center 基線一致；width、height 相同；相鄰 `offsetLeft` 差相同。

### LOOP-05 場景聚焦

- 每跨過半個 step 記錄 active scene。
- 期望：active scene 是距離手機中央最近的卡片；手機照片、名稱、code、time、quote、statement、accent 同步。

### LOOP-06 無限接縫

- 持續滾動超過一個完整 11 場景週期。
- 期望：11 接 1 時沒有空白、突然反向、卡片重疊、文案停留在 11 或一次跳過兩個索引。

### LOOP-07 最短直接導覽

- 從場景 11 選擇場景 1，再從場景 1 選擇場景 11。
- 期望：每次只跨一個循環 step 的最短方向，不走完整十個 step。

### LOOP-08 重複資產傳輸

- 清空網路紀錄後載入循環。
- 期望：11 個唯一 WebP URL 成功；三份 DOM 副本依瀏覽器快取重用 URL，不生成 33 個檔案。

### LOOP-09 reduced motion

- 啟用 reduced motion。
- 期望：裝飾性軸線 keyframe 停止；場景仍可用按鈕與鍵盤離散切換。
- 若目前版本仍使用慣性 loop，測試應明確標成待修，而不是略過後宣稱通過。

## 模式切換

### MODE-01 語意

- 點選兩個模式按鈕。
- 期望：只有一個 `aria-selected=true`；只有 active tab 的 `tabIndex=0`。

### MODE-02 清理

- loop → capture → loop 重複三次，再發出一個固定 wheel delta。
- 期望：位移量不隨切換次數倍增；代表舊 Lenis listener 與 ticker 已清理。

### MODE-03 狀態延續

- 在任一模式選擇非第一場景後切換模式。
- 期望：新模式保留同一場景內容，但將 scroll 回到該模式的合法起始狀態。

### MODE-04 樣式隔離

- Capture 不顯示 loop gallery/copy/cue。
- Loop 不顯示 scene archive、capture hero copy、capture meta、camera UI、flash、vignette 與 capture progress。
- 不接受兩模式文字、提示或動畫圖層同時可見。

## 響應式、溢位與無障礙

### UI-01

- 每個矩陣 viewport 比較 `documentElement.scrollWidth` 與 `clientWidth`。
- 期望：相等，或只存在無法形成可操作橫向捲軸的次像素差。

### UI-02

- 320px 直向：模式切換、場景膠囊、手機與底部文案互不遮住主要文字。

### UI-03

- 使用 Tab、Shift+Tab、Enter、Space 與左右鍵操作。
- 期望：焦點可見；模式與場景都能選擇；左右鍵不在表單內被攔截。

### UI-04

- 以 accessibility tree 檢查。
- 期望：只暴露一組 11 場景控制；不朗讀 33 張裝飾副本；主照片 alt 隨場景更新。

### UI-05

- 切換場景並監聽 live region。
- 期望：每個索引只宣告一次穩定內容，不在每個 scroll frame 連續宣告。

## 效能觀察

- 連續滾動 10 秒，確認沒有每 frame 新建 timeline 或 DOM node。
- 觀察 track transform 是否走合成層，避免 layout thrashing。
- 快速 resize 期間只在 debounce 後重建。
- 多次場景切換後 Image Promise cache 大小最多等於 11。
- mode switch 後 GSAP ticker 中只保留一個 Lenis callback。

## 現有基準紀錄

2026-08-25 的既有瀏覽器檢查紀錄：

- Desktop 1440 × 1000：loop 捲動前後手機矩形皆約 x 537.8047、y 105、width 364.3906、height 790。
- Mobile 390 × 844：loop 捲動前後手機矩形皆約 x 54.8516、y 118.1641、width 280.2969、height 607.6719。
- Loop card：33 張。
- 唯一 runtime WebP：11 張，當時均成功載入。
- Runtime WebP 合計：2,999,088 bytes。
- 原始 PNG 合計：30,480,380 bytes。
- Desktop 與 mobile 當時未觀察到水平溢位。
- Capture 完成狀態曾驗證 computed border 為 3px。

這些數字是回歸基準，不是跨 viewport 的硬編碼。若樣式合理改版，手機尺寸可以變，但同一 viewport 的滾動前後矩形仍須不變。

## 既有測試先例

目前 repository 有唯讀的復刻結構／資產檢查器，但尚未提交自動化瀏覽器回歸測試；先前使用 Playwright 做桌面與手機的瀏覽器行為檢查。新增測試時沿用上述外部行為與矩形量測，不以原始碼字串比對代替驗收。
