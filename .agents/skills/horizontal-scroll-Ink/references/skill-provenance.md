# 本專案使用過的 SKILL

本文件只列實際在這次專案過程中被載入並影響決策的技能。Lenis、GSAP、Vite、Playwright、WebP、Context7 與 image generation tool 是套件或工具；除非對應技能真的被載入，不把它們偽列成 SKILL。

## 1. scrolltrigger-image-zoom

### 使用時機

建立最初的單 Hero、iPhone 螢幕影像與滾動敘事時使用。

### 實際貢獻

- 建立「長文件跑道＋sticky 可視舞台＋scroll-scrubbed timeline」的基本思考。
- 促使照片、裝置、背景與閃光拆成可獨立動畫圖層。
- 以實際幾何量測處理圖片從螢幕尺寸轉成另一個畫面位置。
- 強調 transform、opacity、可逆捲動與 resize 後重算。

### 未延續或不可誤用

- 最終核心效果不是一般 3D image zoom。
- 此技能的有限 ScrollTrigger 敘事只直接對應 capture 模式。
- 不得把 capture 的裝置位移帶進固定手機的 infinite-scroll 模式。

## 2. imagegen

### 使用時機

生成第一張潑墨山水主圖，以及以第一張為風格參考生成另外十個不同場景時使用。

### 實際貢獻

- 把資產定義成直式網站 Hero artwork，而不是完整 UI 截圖。
- 第一張建立共享畫風：潑墨大勢、濕墨暈染、乾筆岩理、宣紙感、暖紙、礦物青綠與少量柿紅。
- 十張變體使用既有圖像作風格參考，只繼承材質與色彩克制，不複製構圖。
- 以負面限制排除文字、書法、Logo、浮水印、手機 mockup、UI、邊框與相框。
- 保留原始 PNG，再另做 runtime WebP。

### 未延續或不可誤用

- 圖像生成只產生 raster artwork，不負責 iPhone 外殼、場景文案、無限滾動或 CSS 墨暈。
- CSS 濾鏡不是 imagegen 的繪畫步驟。

## 3. find-docs

### 使用時機

加入 Lenis 並確認當前 API、設定與 GSAP 整合方式時使用。

### 實際貢獻

- 以文件檢索取得 Lenis 當前官方說明，而不是依賴可能過時的記憶。
- 確認 `autoRaf: false` 後由外部 animation ticker 呼叫 `lenis.raf(time)`。
- 確認 scroll event 可通知 ScrollTrigger 更新。
- 確認 `infinite`、`lerp`、`smoothWheel`、`syncTouch`、`wheelMultiplier`、`anchors` 與 `overscroll` 等選項的責任。

### 未延續或不可誤用

- 文件檢索不決定本專案的視覺公式；三份場景帶與 phase 映射是專案設計決策。
- 找到 API 不等於驗證瀏覽器行為。

## 4. gsap-skills:gsap-scrolltrigger

### 使用時機

建立與修正 capture 的 ScrollTrigger 時間軸，以及整合 Lenis scroll 更新時使用。

### 實際貢獻

- 明確註冊 ScrollTrigger plugin。
- 使用 trigger/start/end/scrub/invalidateOnRefresh 建立有限捲動映射。
- 在 Lenis scroll 事件中呼叫 ScrollTrigger update。
- 模式切換與重建前 kill 舊 ScrollTrigger，避免重複控制。
- 將 responsive 幾何量測與 refresh 放在正確生命週期。

### 未延續或不可誤用

- Infinite-scroll 軌道不由 ScrollTrigger scrub 控制；它直接取 Lenis phase。
- ScrollTrigger 不負責圖片預載、場景文案或無限 modulo。

## 5. mattpocock-skills:to-spec

### 使用時機

把完整對話與現有程式整理成本規格文件時使用。

### 實際貢獻

- 不重新訪談，直接綜合已確定需求與 repository 現況。
- 使用使用者視角的 Problem Statement、Solution 與大量原子 User Stories。
- 把實作決策、測試決策、Out of Scope 與 Further Notes 分開。
- 選擇「真實瀏覽器中的完整 Hero」作唯一最高層主要驗收接縫。
- 規格本體避免依賴易過時的特定程式檔路徑與大段程式碼。

### 這次的範圍調整

原技能預設把規格發佈到 issue tracker 並加 `ready-for-agent`。使用者本次明確要求的是專案內「規格文件」，沒有授權建立外部 GitHub issue，因此只產生本地文件，不執行外部發布。

## 6. skill-creator

### 使用時機

把本專案可重複的設計、動畫、繪畫與驗證方法封裝成專案級 SKILL 時使用。

### 實際貢獻

- 建立小而可辨識的 SKILL 入口與自動觸發描述。
- 把 capture 與 infinite-scroll 拆成不同參考文件，避免一次載入兩套互斥規則。
- 把繪畫、前端責任、場景資料、驗證與技能沿革拆成按需讀取的參考。
- 第二次改寫新增完整復刻路由、canonical manifest、共享實作藍圖、從零建置順序，以及只在復刻模式使用的 deterministic verifier。
- 透過 `agents/openai.yaml` 提供 UI 名稱、短描述、預設提示與 implicit invocation。
- 要求移除 TODO、驗證 frontmatter、名稱與引用路由。

### 未採用的選項

- 沒有把整個網站或 33MB 影像複製進技能 assets，因為 canonical 檔案已存在專案內；改用 manifest 與校驗腳本證明來源一致。
- 沒有新增 assets，因為圖片已屬於專案，不應複製進技能套件。
- 沒有建立 README、changelog 或重複快速參考。

## 技能與成果對照

| 成果 | 主導 SKILL | 輔助 SKILL |
| --- | --- | --- |
| 快門有限滾動、照片飛到左下 | scrolltrigger-image-zoom | gsap-skills:gsap-scrolltrigger |
| 第一張與十張潑墨場景圖 | imagegen | 無 |
| Lenis 最新 API 與 ticker 接法 | find-docs | gsap-skills:gsap-scrolltrigger |
| 固定手機、水平無限長卷 | find-docs | gsap-skills:gsap-scrolltrigger |
| 詳細產品與技術規格 | mattpocock-skills:to-spec | 無 |
| 可自動套用的專案級技能 | skill-creator | mattpocock-skills:to-spec 提供已定義規格 |

## 不應列為 SKILL 的項目

- Lenis：runtime smooth-scroll library。
- GSAP Core、ScrollTrigger：runtime animation library/plugin；本次另有對應 GSAP skill 指引。
- Vite：build tool。
- Playwright：browser verification tool。
- WebP、PNG：影像格式。
- CSS、HTML、JavaScript、Browser APIs：前端技術。
- Context7：由 find-docs 流程使用的文件來源工具。
