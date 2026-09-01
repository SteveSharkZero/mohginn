# 《墨境無涯》iPhone 潑墨山水雙模式 Hero 規格

| 項目 | 值 |
| --- | --- |
| 文件狀態 | Ready for agent |
| 文件日期 | 2026-08-25 |
| 專案名稱 | 墨境無涯 |
| 英文轉寫 | MÒ JÌNG WÚ YÁ |
| 專案副題 | 一卷山水，無盡遊觀。 |
| 現行視覺署名 | 墨光・MÒ GUĀNG VISUAL STUDY |
| Capture 主標 | 一瞬入山水 |
| 交付範圍 | 只做一個網站 Hero 區塊 |
| 預設呈現 | 固定手機的水平無限長卷模式 |
| 可切換呈現 | 快門捕捉模式 |
| 唯一場景數 | 11 |
| 主要驗收接縫 | 真實瀏覽器中完整渲染、可操作的 Hero |

## Problem Statement｜問題陳述

使用者需要的不是一個一般輪播或長頁網站，而是一個單一 Hero 區塊，讓 iPhone 成為觀看十一幅當代潑墨山水的固定「畫框」，並同時提供兩種具有不同敘事目的的滾動方式：

1. 快門捕捉模式要從完整手機取景開始，經過短促閃白，把同一張照片連續移成左下角帶 3px 白框的實體相紙。
2. 水平無限長卷模式要讓手機永遠固定在 viewport 中央，讓十一景以整齊水平場景帶穿過手機左右；自然的垂直滾動輸入要被轉譯成無縫水平循環，手機內照片與說明文字則跟著最近場景更新。

兩種呈現方式共享 iPhone、場景資產、內容資料與東方美術語言，但在空間、時間、捲動邏輯與完成狀態上互相衝突。若把兩套規則混在同一時間軸，會產生手機既要固定又要位移、照片既要留在手機內又要飛到左下、有限進度與無限相位互相競爭等問題。

此外，十一張圖片必須像同一套作品，又要在地貌、時辰、色彩與導視線上清楚不同；來源影像的數位水墨技法也必須和瀏覽器的 CSS 氛圍後製分開描述。互動還要兼顧手機尺寸、鍵盤操作、替代文字、減少動態偏好、資產體積、圖片載入競態、模式切換清理與真實瀏覽器效能。

## Solution｜解決方案

建立名為《墨境無涯》的單頁單 Hero 體驗，以「墨光」作現行視覺研究署名，以「一瞬入山水」作 Capture 模式主標。整體只保留一個 Hero 與一個共享場景資料來源，但把兩種呈現拆成兩個互斥的運行生命週期：

### 呈現 A：快門捕捉

- 使用有限垂直跑道與 sticky 舞台。
- 初始以完整 iPhone、相機 UI 與單張照片呈現。
- 垂直捲動 scrub 一條確定性時間軸。
- 對焦脈衝後只短促閃白一次。
- 同一照片卡由手機螢幕幾何連續移到左下。
- 完成照片具有計算後精確 3px 白框、微旋轉與陰影。
- 手機可在後半段略向右移，形成編輯式雙焦點構圖。
- reduced motion 時直接顯示靜態完成狀態。

### 呈現 B：固定手機的水平無限長卷

- 使用 Lenis 接收自然垂直輸入並啟用 infinite scroll。
- iPhone 外框始終固定在 viewport 中央，任何 scroll frame 都不改寫手機 transform。
- 十一景重複三份形成 33 張等距水平卡片。
- 一個垂直捲動週期映射到一個十一景水平週期。
- 前後副本讓 Lenis 的尾端環回起點時像素排列一致，形成無縫接續。
- 最近手機中央的場景決定手機內照片、場景名稱、code、時刻、題句、敘事與主題色。
- 場景頁籤、前後按鈕與鍵盤左右鍵走最短循環路徑。
- 小螢幕仍維持手機中央，文案改成底部半透明卡片。

### 共享基礎

- 一份十一景資料契約。
- 一組 iPhone 外殼與手機螢幕。
- 一套當代潑墨山水影像家族。
- 一套暖紙、墨色、印章紅、墨暈、紙紋與宋體調性的視覺系統。
- HTML 提供語意；CSS 提供版面、材質與響應式；JavaScript 提供狀態與同步；GSAP 提供 tween；ScrollTrigger 只處理有限 capture；Lenis 提供輸入與無限相位；Vite 提供開發與建置；WebP 提供 runtime 圖片；Playwright 驗證外部行為。
- 所有模式切換先清理舊生命週期，再初始化新生命週期。

## User Stories｜使用者故事

### 專案識別與單 Hero 範圍

1. 作為首次進站的訪客，我希望立即看到一個完整且自成世界的 Hero，以便不需要先理解網站其他區塊就能進入作品。
2. 作為藝術導向的訪客，我希望專案名「墨境無涯」具有古典東方氣息，以便名稱與潑墨山水內容一致。
3. 作為品牌擁有者，我希望「墨境無涯」、現行「墨光」視覺署名與 Capture 標題「一瞬入山水」各有清楚層級，以便它們不被誤認為三個不同產品。
4. 作為品牌擁有者，我希望副題「一卷山水，無盡遊觀。」可概括無限長卷體驗，以便文案支撐互動概念。
5. 作為訪客，我希望頁面只聚焦此 Hero，以便視覺敘事不被導覽列、產品卡或頁尾內容打斷。
6. 作為設計師，我希望暖紙、深墨、礦物青綠與少量柿紅形成穩定視覺家族，以便十一景雖不同仍像同一展覽。
7. 作為訪客，我希望品牌與控制始終可辨識但不壓過手機與山水，以便主視覺保有安靜感。
8. 作為維護者，我希望名稱、模式與場景術語在設計、程式與測試中一致，以便討論時不需要猜測同義詞。

### 共享場景內容

9. 作為訪客，我希望可觀看十一個不同類型場景，以便體驗不只重複同一種山湖構圖。
10. 作為訪客，我希望十一景依序為湖山、雪嶺、竹雨、沙海、海崖、楓谷、月瀑、春畦、蓮池、雲寺與火島，以便形成清楚的遊觀旅程。
11. 作為訪客，我希望每景都有中文名稱，以便快速辨識情境。
12. 作為喜歡編輯式設計的訪客，我希望每景都有 Romanized code 與時刻，以便畫面像策展影像檔案。
13. 作為訪客，我希望每景都有短題句，以便在極短閱讀時間內抓住意境。
14. 作為訪客，我希望每景都有兩行敘事句，以便場景切換不只換圖，也換情緒。
15. 作為使用螢幕閱讀器的訪客，我希望每張手機主照片都有場景專屬替代文字，以便知道地貌、天氣與主要物件。
16. 作為設計師，我希望每景都有獨立 accent 與兩個 wash 色，以便 UI 色彩隨圖變化而不需要改寫樣式表。
17. 作為設計師，我希望每景都有獨立環境背景濾鏡，以便背景支持主照片而不搶焦點。
18. 作為訪客，我希望場景照片、背景、名稱、題句、敘事、色彩與頁籤同時切換，以便不會看到內容錯配。
19. 作為訪客，我希望場景切換時先有短暫柔和過渡，以便新圖片不突兀跳出。
20. 作為快速操作的訪客，我希望連續選多個場景時最後一次選擇一定獲勝，以便較慢的舊圖片載入不會把畫面倒退。
21. 作為回訪者，我希望已看過的圖片能由瀏覽器與應用快取重用，以便切回場景時不必重新等待。
22. 作為行動網路使用者，我希望頁面服務壓縮後 WebP 而不是全部原始 PNG，以便降低下載量。
23. 作為美術維護者，我希望保留原始 PNG 母檔，以便未來能重新裁切或用不同品質輸出。
24. 作為維護者，我希望十一景順序只由一份資料契約決定，以便導覽、文案、循環與測試不會各自漂移。

### 呈現 A：快門捕捉

25. 作為切到 Capture 的訪客，我希望頁面頂端先看到完整 iPhone 外殼，以便理解這是一個相機取景敘事。
26. 作為訪客，我希望初始只看到一張完整填滿手機取景區的照片，以便焦點明確。
27. 作為訪客，我希望相機 UI、對焦框與焦距提示在快門前可見，以便照片看起來真的正在被取景。
28. 作為訪客，我希望開始滾動時照片只有極輕微放大與增強，以便產生按快門前的吸氣感。
29. 作為訪客，我希望對焦框先縮小再回復，以便理解相機已鎖定焦點。
30. 作為訪客，我希望快門只造成短促而輕微的全舞台閃白，以便像真實快門而不是頁面載入閃爍。
31. 作為容易被強光刺激的訪客，我希望閃白時間很短且不重複頻閃，以便降低不適。
32. 作為訪客，我希望快門瞬間手機只有微小壓縮與回彈，以便增添觸感但不形成誇張彈跳。
33. 作為訪客，我希望相機 UI 在快門後淡出，以便手機畫面轉成已拍攝狀態。
34. 作為訪客，我希望同一張照片從手機內連續飛向左下角，以便視覺上像照片被沖印出來。
35. 作為訪客，我希望照片移動過程不中斷、不瞬間換 DOM，也不換成不同裁切，以便保持物件恆常性。
36. 作為訪客，我希望左下照片最後有精確 3px 白框，以便符合指定的相紙質感。
37. 作為訪客，我希望左下照片具有少量逆時針旋轉與自然陰影，以便像放在紙面上的實體相片。
38. 作為訪客，我希望手機在照片落位後略向右移，以便左下相紙與手機形成平衡構圖。
39. 作為訪客，我希望手機內在快門後顯示影格編號與題句，以便知道捕捉已完成。
40. 作為訪客，我希望相紙顯示場景 code、時間與 frame 編號，以便延續策展檔案語言。
41. 作為訪客，我希望左下敘事文字在照片落位後出現，以便完成這一幀的情緒收束。
42. 作為反向滾動的訪客，我希望整段捕捉動畫可逆，以便照片能精準回到手機螢幕而沒有殘留白框或閃光。
43. 作為手機使用者，我希望左下相紙尺寸、邊距與旋轉自動縮小，以便它與手機都留在可視範圍。
44. 作為偏好減少動態的訪客，我希望 Capture 直接顯示靜態完成狀態，以便仍看見內容而不經歷閃光與長捲動動畫。

### 呈現 B：固定手機的水平無限長卷

45. 作為首次進站的訪客，我希望預設進入無限長卷模式，以便立即體驗十一景的核心遊觀方式。
46. 作為訪客，我希望 iPhone 從開始到持續滾動都固定在 viewport 正中央，以便它像不動的取景窗。
47. 作為訪客，我希望手機不隨滑鼠滾動產生任何水平、垂直、旋轉或縮放位移，以便中央焦點穩定。
48. 作為訪客，我希望手機內始終顯示目前聚焦場景的完整照片，以便場景帶與中央觀看結果一致。
49. 作為訪客，我希望場景縮圖在手機左右側水平整齊排列，以便畫面像展開的長卷。
50. 作為訪客，我希望所有縮圖使用相同寬度、高寬比、基線與間距，以便不出現跳動或凌亂節奏。
51. 作為使用滑鼠的訪客，我希望垂直滾輪自然驅動場景帶水平移動，以便不需要操作不熟悉的水平捲軸。
52. 作為使用觸控板的訪客，我希望垂直手勢也以相同速度邏輯驅動水平場景，以便跨輸入裝置一致。
53. 作為使用觸控螢幕的訪客，我希望直向滑動能帶有受控慣性地瀏覽長卷，以便手機體驗流暢。
54. 作為訪客，我希望水平移動具有柔和黏性但不延遲太久，以便既有質感又能精準停在場景。
55. 作為訪客，我希望十一景之後無縫回到第一景，以便可以一直遊觀而不遇到終點。
56. 作為訪客，我希望第一景與第十一景接縫沒有空白、逆跳或突然重新載入，以便無限感可信。
57. 作為訪客，我希望場景經過手機中央一半步距時才切換聚焦，以便文案不在邊界抖動。
58. 作為訪客，我希望聚焦改變時手機照片以短暫柔焦淡入，以便看見切換但手機本體不動。
59. 作為訪客，我希望場景名稱、code、時間、題句與敘事隨聚焦景更新，以便每幅作品有自己的故事。
60. 作為訪客，我希望主題印章色、墨暈與 active 邊框隨場景更新，以便整個 Hero 與當前圖像和諧。
61. 作為訪客，我希望目前場景卡相對其他卡更清楚、略放大或有主題色邊框，以便知道哪張被聚焦。
62. 作為訪客，我希望水平畫廊左右邊緣自然淡出，以便卡片像從紙霧中進出。
63. 作為訪客，我希望點任何場景頁籤就能平滑移到該景，以便不必手動滾過所有中間場景。
64. 作為訪客，我希望直接選擇場景時走最短循環方向，以便從十一到一不需要繞完整一圈。
65. 作為鍵盤使用者，我希望左右方向鍵選擇前後場景，以便不用滑鼠也能遊觀。
66. 作為訪客，我希望持續滾過一個以上完整週期時速度與間距不變，以便看不出 DOM 副本邊界。
67. 作為效能敏感的訪客，我希望三份視覺卡片只重用十一個圖片 URL，以便無限畫廊不造成三倍資產體積。
68. 作為偏好減少動態的訪客，我希望能用離散控制切換場景並停用裝飾性持續動畫，以便內容仍可使用。

### 模式切換與控制

69. 作為訪客，我希望看見「01 快門」與「02 無限長卷」兩個清楚模式按鈕，以便理解存在兩種不同體驗。
70. 作為訪客，我希望任何時間只有一個模式按鈕呈現 active，以便不會誤認兩種動畫同時運作。
71. 作為鍵盤使用者，我希望 active 模式具有正確 tab 語意與 roving tab order，以便控制狀態可被輔助技術理解。
72. 作為訪客，我希望切換模式時保留目前選擇的場景，以便比較同一張作品在兩種呈現中的差異。
73. 作為訪客，我希望切換模式後捲動位置回到新模式的合法起點，以便不會一進入就卡在時間軸中段。
74. 作為訪客，我希望 Capture 的提示、文字與閃光不出現在 Loop，以便兩種呈現不混淆。
75. 作為訪客，我希望 Loop 的畫廊、無限符號與場景說明不出現在 Capture，以便快門敘事保持單純。
76. 作為反覆比較模式的訪客，我希望切換多次後一次滾輪仍只產生一次移動，以便舊的 Lenis 或 ticker 不會累積。

### 響應式與無障礙

77. 作為 320px 寬裝置使用者，我希望 Hero 沒有可操作的水平頁面捲軸，以便不會被場景帶拖離版面。
78. 作為直向手機使用者，我希望 iPhone 在 Loop 仍保持可視中央，以便左右場景與下方文字都有空間。
79. 作為直向手機使用者，我希望場景導航縮成可讀膠囊，以便十一個桌面頁籤不擠壓畫面。
80. 作為直向手機使用者，我希望 Loop 說明改成底部半透明卡片，以便文字能在複雜背景上保持清楚。
81. 作為矮橫向裝置使用者，我希望看到直向瀏覽提示，以便不必面對無法成立的極矮構圖。
82. 作為鍵盤使用者，我希望所有模式、場景與前後按鈕都有可見 focus 狀態，以便知道目前焦點。
83. 作為使用輔助技術的訪客，我希望 33 張裝飾副本不被重複朗讀，以便不必聽三次十一景。
84. 作為使用輔助技術的訪客，我希望場景名稱 live region 只在索引真正改變時更新，以便不在每個 scroll frame 被打擾。
85. 作為使用表單或系統快捷鍵的訪客，我希望 Hero 不攔截含修飾鍵或輸入欄內的左右鍵，以便既有操作不被破壞。
86. 作為偏好減少動態的訪客，我希望頁面保留所有文字、圖片與控制，以便減少動畫不等於減少內容。
87. 作為使用窄螢幕的訪客，我希望文字不與 Dynamic Island、home indicator、模式切換或場景導航重疊，以便內容仍可讀。

### 效能、可靠性與維護

88. 作為訪客，我希望滾動時維持穩定幀率，以便水平長卷不因卡頓破壞沉浸感。
89. 作為訪客，我希望頁面初始不用下載三份相同圖片，以便 33 張卡片不造成 33 份網路資產。
90. 作為訪客，我希望切換到尚未載入的場景時有短暫 loading 狀態而不是破圖，以便知道系統仍在處理。
91. 作為訪客，我希望圖片載入失敗時保留上一個完整場景，以便不出現空白手機。
92. 作為維護者，我希望高頻 scroll handler 只做常數時間數學與 transform 寫入，以便避免 layout thrashing。
93. 作為維護者，我希望場景索引未改變時不重播照片與文字動畫，以便降低不必要工作。
94. 作為維護者，我希望 resize 經過 debounce 後才重新量測，以便拖曳視窗時不連續重建。
95. 作為維護者，我希望模式離開時清理 timeline、ScrollTrigger、Lenis 與 ticker callback，以便避免記憶體與輸入倍率累積。
96. 作為維護者，我希望 production build 能在沒有資產缺失或模組解析錯誤的情況完成，以便可穩定部署。
97. 作為測試者，我希望用真實瀏覽器比較 Loop 滾動前後的手機矩形，以便證明「固定置中」而不是只相信 class 名稱。
98. 作為測試者，我希望讀取 Capture 完成狀態的 computed border，以便證明白框精確為 3px。
99. 作為測試者，我希望同時監聽失敗 request、console error 與 page error，以便資產與 runtime 問題不被視覺快照掩蓋。
100. 作為未來的 Codex agent，我希望專案級 SKILL 把兩種模式、繪畫、技術責任、場景資料與驗證分流，以便只讀取當前任務需要的規則而不混淆。

## Implementation Decisions｜實作決策

### 1. 名稱與術語

- **專案／體驗名稱**：墨境無涯。
- **英文轉寫**：MÒ JÌNG WÚ YÁ。
- **副題**：一卷山水，無盡遊觀。
- **現行畫面署名**：墨光・MÒ GUĀNG VISUAL STUDY；它是視覺研究標記，不取代專案名。
- **Capture 主標**：一瞬入山水；它只描述快門敘事，不取代專案名。
- **Scene**：十一個唯一內容單位之一。
- **Loop card**：水平場景帶中的裝飾卡片；一個 Scene 在三份循環副本中會有三張 Loop card。
- **Active scene**：目前最接近手機中央、驅動手機照片與文案的唯一 Scene。
- **Capture card**：Capture 中從手機螢幕移到左下角的單一照片元素。
- **Runtime asset**：production 直接載入的 WebP。
- **Source asset**：保留供再編輯的 PNG。

### 2. 呈現方式嚴格分流

| 決策面 | Capture｜快門捕捉 | Loop｜水平無限長卷 |
| --- | --- | --- |
| 敘事目的 | 捕捉一幀、把數位取景變成實體相紙 | 持續遊觀十一景、沒有終點 |
| Scroll 範圍 | 有限 | 無限環回 |
| 文件跑道 | 約 300svh，最低約 1800px | 約 500svh，最低約 3000px |
| 手機初始 | viewport 中央 | viewport 中央 |
| 手機捲動後 | 可向右位移、略縮小與傾斜 | 矩形完全固定，不得隨 scroll 位移 |
| 手機內照片 | 先是 Capture card 視覺來源，之後露出拍攝後畫面 | 永遠是 active scene 完整照片 |
| 場景帶 | 不存在 | 11 景 × 3 份，共 33 張 |
| 閃光 | 一次短促全舞台白閃 | 不存在 |
| 左下相紙 | 必須存在，白框精確 3px | 不存在 |
| 核心驅動 | ScrollTrigger scrub GSAP timeline | Lenis scroll/limit 映射 track X |
| Active scene | 由直接控制切換，不由捲動時間軸改變 | 由最近水平卡片與直接控制共同決定 |
| 完成狀態 | 相紙左下、手機右移、拍攝後文字出現 | 沒有完成狀態，持續循環 |
| reduced motion | 直接顯示靜態完成狀態 | 停止裝飾動畫，提供離散場景切換 |

模式 class 只控制互斥圖層可見性。模式控制器負責銷毀舊 runtime、回到合法 scroll 起點、同步 tab 語意，再建立新 runtime。任何視覺需求都先判斷屬於哪一欄；不得以「共用比較方便」為由跨欄搬運。

### 3. 單一 Hero 與圖層結構

Hero 由一個長文件跑道與一個 sticky 可視舞台組成。舞台建立獨立 stacking context，內部圖層由後往前如下：

1. 暖紙基底與柔光漸層。
2. 目前場景放大後的環境風景。
3. 兩團場景色墨暈。
4. 水平場景帶，只在 Loop 顯示。
5. 共用或模式專屬文字。
6. iPhone 陰影。
7. iPhone 外殼與螢幕。
8. Capture card；Capture 初始覆蓋手機螢幕，Loop 則成為手機內主照片的承載。
9. 快門暗角與白閃，只在 Capture 顯示。
10. 模式切換與場景控制。
11. 紙紋覆蓋層；只提供材質，禁止攔截操作。
12. 矮橫向轉向提示；顯示時覆蓋其他圖層。

手機螢幕、Capture card 與環境背景必須是不同元素，因為三者的裁切、濾鏡、動畫與語意責任不同。Loop track 與手機必須是兄弟圖層，避免 track transform 把手機一起移走。

### 4. 場景資料模型

每個 Scene 記錄包含十一個必填欄位：

| 欄位 | 內容 | 消費者 |
| --- | --- | --- |
| source | Runtime WebP URL | 主照片、拍攝後背景、環境背景、loop cards、預載 |
| name | 中文場景名稱 | 場景導覽、Loop 標題、document title |
| code | Romanized 大寫代碼 | Capture 圖說、Loop metadata |
| time | 24 小時 HH:MM | Capture 圖說、Loop metadata |
| alt | 場景替代文字 | 唯一有語意的手機主照片 |
| quote | 單行短題句 | 手機拍攝後畫面、Loop 標題列 |
| statement | 一個換行分隔的兩行敘事 | Capture 完成文案、Loop 說明 |
| accent | 主題強調色 | 印章、active 線、active 邊框、強調字 |
| washOne | 第一墨暈色 | 第一背景墨暈 |
| washTwo | 第二墨暈色 | 第二背景墨暈 |
| ambientFilter | CSS filter 組合 | 只套在環境風景 |

資料層的 statement 保持純文字與單一換行；渲染層才把換行轉成視覺換行。不得把 HTML 儲存在場景資料。索引一律先以正 modulo 正規化到 0–10。

### 5. 十一景內容順序

| # | 名稱 | Code | 時刻 | 題句 | 主色性格 |
| ---: | --- | --- | --- | --- | --- |
| 01 | 湖山晨光 | HUSHAN | 06:42 | 山色有無中 | 柿紅、礦物青綠、暖紙 |
| 02 | 雪嶺無聲 | XUELING | 05:58 | 雪盡見青山 | 藍灰、雪白、冷墨 |
| 03 | 竹雨清響 | ZHUYU | 15:16 | 雨入竹聲深 | 墨綠、濕灰、淡赭 |
| 04 | 沙海孤光 | SHAHAI | 17:43 | 大漠起微瀾 | 赭金、沙色、綠洲藍綠 |
| 05 | 海崖聽潮 | HAIYA | 16:08 | 潮生萬壑間 | 青黑、鉛灰、浪花白 |
| 06 | 楓谷晚照 | FENGGU | 09:21 | 霜葉照秋水 | 深墨、柿紅、秋水灰 |
| 07 | 月瀑寒聲 | YUEPU | 23:47 | 明月照飛泉 | 靛青、冷灰、月白 |
| 08 | 春畦新雨 | CHUNQI | 07:12 | 新雨滿春畦 | 青綠、晨白、土灰 |
| 09 | 蓮池初曉 | LIANCHI | 05:31 | 荷香渡水來 | 煙粉、灰綠、水霧白 |
| 10 | 雲寺天門 | YUNSI | 06:18 | 雲深不知處 | 藍灰、赭金、石階墨 |
| 11 | 火島暮潮 | HUODAO | 18:56 | 燼火映滄海 | 炭黑、冷青、熔岩硃紅 |

新增或刪除 Scene 是資料模型變更，不是只多放一張圖。必須同步總數、三份卡片總量、分母、modulo、最短路徑、alt、文案、色彩、原始與 runtime 資產及測試預期。

### 6. Capture 幾何與時間軸

#### 6.1 初始幾何

- Capture card 是舞台級絕對定位元素。
- 初始化與每次有效 resize 後，量測舞台矩形與手機螢幕矩形。
- 起始 X/Y 為手機螢幕相對舞台的左上座標。
- 起始寬高與手機螢幕實際寬高一致。
- 起始圓角讀取手機螢幕 computed radius。
- 起始 border width 為 0、border color 透明、rotation 為 0、shadow 透明。

使用實際量測而非硬編碼，確保手機高度由 svh、clamp 或 breakpoint 改變時照片仍精準覆蓋螢幕。

#### 6.2 左下目標

桌面目標寬約為 viewport width 的 17%，限制 178–254px；左距約為 viewport width 的 5.5%，限制 34–96px；底距約為 viewport height 的 5.5%，限制 36–72px。手機目標高度沿用螢幕高寬比。rotation 約 -4.25 度，radius 約 4px。

720px 以下目標寬約為 viewport width 的 34%，限制 126–165px；左距約 20px；底距約 24px；rotation 約 -3.5 度，radius 約 3px。

兩種尺寸的 border computed width 都必須是 3px。白框由真正 border 形成，不以 box-shadow、outline 或圖檔內白邊替代。

#### 6.3 時間順序

GSAP timeline 使用無預設 easing 的 scrub 基礎，再為個別事件指定 ease：

1. 起始 0.18 相對時間內，照片放大到約 1.055 並略增飽和與對比。
2. 0.06 起對焦框縮小，0.19 起回復。
3. 約 0.245 產生 0.028 相對時間的高峰白閃、暗角與手機壓縮。
4. 約 0.273 起在 0.075 相對時間內消退並回彈。
5. 約 0.27–0.45 淡出 Capture 主標與相機 UI。
6. 約 0.315–0.745 移動 Capture card、改尺寸、3px border、rotation 與 shadow。
7. 約 0.33–0.83 放大環境背景並擴張兩團墨暈。
8. 約 0.34–0.76 讓手機桌面向右約 11vw、mobile 向右約 8vw，並略縮小與傾斜。
9. 約 0.52–0.72 顯示手機拍攝後編號與題句。
10. 約 0.64–0.78 顯示相紙圖說。
11. 約 0.68–0.88 顯示 Capture 完成文案。

ScrollTrigger 把 Hero top-to-top 到 bottom-to-bottom 的有限區間映射到完整 timeline，scrub 約 0.75 並在 refresh 時重新量測。時間軸不負責更改 Scene 索引。

### 7. Loop 場景帶與無限公式

#### 7.1 三份副本

- 唯一 Scene 集合 N 固定為 11。
- 依相同順序建立三份，共 33 張 loop card。
- 中間副本 eager，外側副本 lazy。
- 卡片等寬、9:16、同一 flex baseline、同一 gap。
- 每張卡片對輔助技術隱藏；手機主照片是唯一圖片語意來源。
- active scene 的三張同索引卡可一起取得 active 視覺，確保接縫兩側一致。

#### 7.2 尺寸

桌面卡寬約 11.6vw，限制 142–190px；gap 約 4.3vw，限制 36–70px。Mobile 卡寬約 26vw，限制 92–108px；gap 約 15vw，限制 52–66px。

#### 7.3 相位

- Step 是相鄰卡片左緣距離。
- Cycle width 是 step 乘以 11。
- Base X 先把第二份副本中目前 start scene 的卡片置於 viewport 中央。
- Scroll phase 是 Lenis 目前 scroll 占 limit 的比例乘以 cycle width。
- Track X 是 base X 減去 phase。
- Scene position 是 start index 加上 phase 除以 step。
- Active index 是 scene position 四捨五入後對 11 做正 modulo。

一個 Lenis 垂直週期精確對應一個水平 Scene 集合。Lenis 從 limit 回到 0 時，track 的像素配置從某份副本切到相同的另一份副本，因此畫面連續。

#### 7.4 固定手機

- 手機由 CSS 中央定位，Loop render 不取得其 setter，也不寫入其 transform。
- 進入 Loop 前清除 Capture 殘留的 device transform、phone transform、image filter 與 opacity。
- 同一 viewport 捲動前後，手機實際矩形 x/y/width/height 差異不得超過 0.5px。
- 主照片可做內容淡入，但不得改變手機外框矩形。

### 8. 模式狀態機

| 當前狀態 | 事件 | 清理 | 下一狀態初始化 |
| --- | --- | --- | --- |
| 未初始化 | window load | 無 | 建立場景帶、控制、預設 Loop |
| Capture | 選 Loop | kill scene transition；kill ScrollTrigger 與 timeline；destroy Lenis；移除 ticker；scroll top | 套 Loop class；建 infinite Lenis；下一 frame 量測與 render |
| Loop | 選 Capture | kill scene transition；destroy infinite Lenis；移除 ticker；scroll top | 移除 Loop class；建 finite Lenis；下一 frame 建 capture timeline 或 reduced state |
| Capture | resize debounce 完成 | kill 舊 capture timeline | 重新量測並重建 timeline，再 refresh ScrollTrigger |
| Loop | resize debounce 完成 | 保留目前 scroll 讀值 | Lenis resize；重算 step/cycle/base；以目前 scroll render |
| 任一模式 | beforeunload | kill timeline/ScrollTrigger；destroy Lenis；remove ticker | 無 |

模式切換保留 active Scene，不保留舊模式的進度。scroll restoration 設為 manual，避免重新載入時 DOM 還沒初始化就落在中段。

### 9. 圖片載入與競態

- Scene 0 視為初始已可用。
- 每個 source URL 在 Image Promise cache 中最多一筆。
- 切換場景前先遞增 token，再等待該圖載入。
- 載入成功後比較 token；若不是最新請求，直接丟棄該回應。
- 載入失敗時移除 loading state 並保留原 Scene，不把 src 指到壞圖。
- 成功切換後，在 idle time 預載前一景與後一景。
- requestIdleCallback 是漸進增強；缺少支援時不得阻止主切換。

### 10. 聚焦內容的原子同步

一次 Scene commit 必須同步：

1. 手機主照片 source。
2. 手機主照片 alt。
3. 手機拍攝後背景。
4. 環境背景與 filter。
5. Accent、wash one、wash two CSS 變數。
6. Quote、statement、code、time、frame。
7. Scene index 與中文名。
8. Capture 圖說。
9. Loop metadata、標題與敘事。
10. 場景 tabs 的 class、aria-selected 與 tabIndex。
11. document title。

不得先更新標題、隔一個非同步回合才換圖片。視覺淡出可以先發生，但資料 commit 必須原子。

### 11. 繪畫風格

#### 11.1 來源 Raster

來源圖是受中國潑墨山水啟發的當代數位繪畫，使用：

- 潑墨大塊定勢。
- 濕墨暈染表現霧、水氣與遠山。
- 破墨建立濃淡交錯。
- 積墨建立主峰、森林、海崖與火山的深部重量。
- 乾筆皴擦與飛白建立岩理、浪花、雪線與瀑布速度。
- 墨分五色建立前中遠景。
- 留白承擔天空、水、霧與視覺呼吸。
- 點苔、點染建立樹叢、花葉、燈火或鳥群尺度。
- 散點透視與分段導視建立可遊可觀的卷軸感。
- 克制礦物色區分季節與時刻。
- 細微宣紙纖維與吸水邊統一材質。

所有表述使用「數位模擬」或「受技法啟發」，不把生成影像誤稱為實體宣紙原作。

#### 11.2 構圖

- 母圖直式約 9:16；iPhone 顯示更狹長，約 9:19.5。
- 重要主體保留在中央約 70% 寬度。
- 左右各約 9% 視為可能被手機 cover 裁掉的非關鍵區。
- 每張至少有前景框景、中景敘事與遠景空氣三層。
- 每張具有不同地貌輪廓、導視線、時間與色彩焦點。
- 不允許十一張都使用中央主峰加鏡面湖泊模板。

#### 11.3 負面限制

來源圖不得包含文字、書法、Logo、浮水印、手機 mockup、UI、border 或 frame。圖中不可預先畫入相紙白框，因為 3px 白框是 Capture runtime UI。

#### 11.4 CSS 氛圍後製

CSS 可用同圖放大背景、暖紙遮罩、場景 filter、兩團 radial ink wash、SVG fractal noise、multiply、screen 與邊緣 mask。這些只提供頁面氛圍，不得稱為來源圖的潑墨、破墨或宣紙實作。

### 12. 前端技術各司其職

| 技術 | 負責 | 明確不負責 |
| --- | --- | --- |
| Semantic HTML5 | 一個 Hero 骨架、閱讀順序、button、tablist/tab、figure、img alt、live region、status | 動畫數值、場景循環、幾何計算 |
| CSS | sticky 舞台、iPhone 外觀、圖層、33 卡排列、材質、色彩變數、breakpoints、orientation、reduced-motion 視覺 | Active index、圖片預載、模式生命週期 |
| JavaScript ES Modules | Scene 資料、DOM 生成、狀態機、modulo、幾何量測、圖片 cache/token、內容原子同步、事件與清理 | 靜態美術排版、逐幀 tween 插值 |
| GSAP Core | set、to、fromTo、timeline、easing、stagger、overwrite、kill、quickSetter | 原生 wheel、scroll limit、語意 DOM、資產壓縮 |
| ScrollTrigger | Capture 的 trigger/start/end/scrub/refresh 與進度轉譯 | Loop 軌道相位、Scene 資料、無限 modulo |
| Lenis | 平滑垂直 wheel/touch、scroll/limit、infinite、programmatic scrollTo、anchor、GSAP ticker 時鐘 | 寫水平 transform、選 active scene、播放快門 |
| Vite | Dev server、HMR、ES module 解析、production bundle、public asset copy | 圖片生成、互動正確性、瀏覽器驗收 |
| WebP | Runtime 十一景的低體積傳輸 | 編輯母檔、UI 文字、相紙白框 |
| PNG | 原始可再製母檔 | Production 直接大量服務 |
| Browser APIs | animation frame、idle preload、Image Promise、DocumentFragment、geometry、computed style、matchMedia、scroll restoration | 替代 GSAP/Lenis 的完整動畫系統 |
| Playwright | 真實瀏覽器操作、矩形、computed border、network、console、mobile/desktop 驗收 | Production runtime、視覺設計決策 |

### 13. 套件版本

目前 lockfile 解析 GSAP 3.15.0、Lenis 1.3.26、Vite 7.3.6。版本範圍分別以 GSAP 3.13 起、Lenis 1.3.26 起、Vite 7.1.3 起記錄。

升級任一套件前先用官方文件確認：

- Lenis constructor options、infinite scroll、raf 與 destroy 行為。
- GSAP ticker 時間單位。
- ScrollTrigger 與自訂 smooth scroll 的 update/refresh 整合。
- Vite 的 Node 相容性與 public asset 行為。

升級後必須重新跑完整瀏覽器驗收，不以 build 成功代替。

### 14. Lenis 與 GSAP 同一影格時鐘

- Lenis autoRaf 關閉。
- GSAP ticker 每影格把秒轉成毫秒後餵給 Lenis raf。
- Lenis scroll event 先通知 ScrollTrigger update，再由當前模式決定是否 render Loop。
- GSAP ticker lag smoothing 關閉，避免掉幀後相位突跳。
- destroy 時先移除 ticker callback，再 destroy Lenis。

Loop 的基準參數為 infinite true、lerp 0.085、smoothWheel true、syncTouch true、syncTouchLerp 0.08、touchInertiaExponent 1.65、wheelMultiplier 0.82、touchMultiplier 0.9、gesture/orientation vertical、anchors true、overscroll false。Capture 改用 infinite false、wheelMultiplier 約 0.92、overscroll true。

### 15. 高頻效能

- Scroll frame 只讀 Lenis 已提供的 scroll/limit，不做新 DOM query。
- Track 使用 quickSetter 寫 transform，不在每 frame 建 tween。
- Active index 未改變時不更新圖片或文案。
- 33 張卡片用 DocumentFragment 一次建立。
- Resize 約 180ms debounce 後才量測。
- 環境濾鏡與紙紋是低更新頻率圖層；不逐幀改變昂貴 filter。
- 只有長期移動的 track、device 或單一 Capture card 使用 will-change。
- Runtime 11 張 WebP 合計基準約 2,999,088 bytes；11 張 PNG 母檔約 30,480,380 bytes。

### 16. 響應式

- 最小支援寬度 320px。
- 1050px 以下縮小 Capture 大標，隱藏次要 body copy。
- 720px 以下：模式 switch 移到右上；場景導航變膠囊；Capture 標題移到右下；手機以 svh 限制；Loop copy 變底部半透明卡；statement 可隱藏；卡寬與 gap 改 mobile 值。
- 560px 高以下的 landscape 顯示直向提示。
- 使用 svh 而不是只用 vh，降低手機瀏覽器動態工具列造成的跳動。
- 任一 breakpoint 都不得讓 document 形成可操作的水平 scroll。

### 17. 無障礙

- 模式與 Scene 控制皆用原生 button。
- Mode 與 Scene tabs 同步 aria-selected。
- 每組 tabs 使用 roving tabIndex；只讓 active tab 為 0。
- Focus-visible 不得被 outline none 後無替代。
- 手機主照片 alt 隨 Scene 更新。
- Loop 的 33 張裝飾圖 alt 為空且 aria-hidden。
- Scene 與 Loop copy 使用 polite、atomic live region，但只在 active index 變化時更新。
- 不攔截 Alt、Ctrl、Meta 組合鍵，也不攔截 INPUT、TEXTAREA、SELECT 內左右鍵。
- Reduced motion 不移除內容，只替換動態呈現。

### 18. 錯誤與退化

| 狀況 | 行為 |
| --- | --- |
| 新圖載入失敗 | 保留舊 Scene；移除 loading；不 commit 半套文字 |
| requestIdleCallback 不支援 | 略過閒置預載，不影響直接選擇 |
| Lenis limit 為 0 或未就緒 | 計算時至少使用 1；render 早退 |
| Loop cards 尚未量測 | 不 render；下一 animation frame 或 load 後重試 |
| Resize 發生於初始化前 | 早退 |
| 快速模式切換 | Kill scene transition；舊 token 不得 commit |
| Reduced motion | Capture 顯示靜態完成；Loop 改離散控制並停止裝飾 keyframe |
| 矮橫向 | 顯示轉向提示，不嘗試壓縮全部內容 |

### 19. 本次使用的 SKILL 與責任

| SKILL | 觸發階段 | 具體影響 | 邊界 |
| --- | --- | --- | --- |
| scrolltrigger-image-zoom | 初始 Hero 與有限滾動敘事 | sticky stage、scroll scrub、可逆圖層時間軸、幾何轉場思考 | 最終不是一般 3D zoom；只直接對應 Capture |
| imagegen | 第一張主圖與另外十景 | 直式資產、潑墨風格家族、reference-image 變體、負面限制 | 不生成 UI、手機、文案或 CSS 墨暈 |
| find-docs | 加入 Lenis | 取得當前 Lenis API 與 GSAP ticker 整合資訊 | 文件不替代專案循環公式或測試 |
| gsap-skills:gsap-scrolltrigger | Capture timeline 與 Lenis 同步 | plugin 註冊、scrub、refresh、update、kill 生命週期 | Loop track 不由 ScrollTrigger 控制 |
| mattpocock-skills:to-spec | 本規格 | 從對話與 repository 綜合問題、解法、原子 stories、決策與測試接縫 | 未經授權不發布外部 issue |
| skill-creator | 專案級技能 | 精簡入口、自動觸發、Capture/Loop 分流、按需 references、驗證結構 | 不建立無用 scripts/assets/README |

Lenis、GSAP、Vite、Playwright、WebP、HTML、CSS 與 JavaScript 是技術或工具，不另冒充 SKILL。

### 20. 模組責任

實作維持下列概念模組，即使目前以少量檔案承載也不混責：

- Hero semantic shell。
- Scene catalog 與 validation。
- Theme/content synchronizer。
- Image preload cache 與 race guard。
- Capture geometry calculator。
- Capture timeline lifecycle。
- Infinite track builder。
- Infinite layout measurement。
- Infinite phase renderer。
- Lenis lifecycle adapter。
- Mode controller。
- Scene navigator。
- Responsive/reduced-motion adapter。
- Browser acceptance suite。

不因模組概念而強迫拆成大量檔案；界線的目的在於讓資料、幾何、動畫、輸入與語意有單一責任。

## Testing Decisions｜測試決策

### 1. 什麼是好測試

好測試只驗證使用者、瀏覽器或輔助技術可觀察的結果：

- 手機實際矩形是否固定。
- 相紙實際 computed border 是否為 3px。
- 垂直輸入是否造成水平場景帶移動。
- 11 接 1 是否沒有可見空白或逆跳。
- 手機照片與文案是否同步。
- 圖片、JavaScript 與 CSS 是否成功載入。
- 模式反覆切換後是否只有一個 runtime 回應輸入。
- 鍵盤、ARIA、alt 與 reduced motion 是否保留內容。

下列不是充分測試：

- 搜尋程式碼是否包含 `new Lenis`。
- 搜尋 CSS 是否有 `position: sticky`。
- 搜尋 GSAP timeline 是否把 borderWidth 設為 3。
- 只截一張初始畫面。
- 只確認 production build exit code 0。

它們可以作靜態輔助檢查，但不能取代瀏覽器外部行為。

### 2. 測試接縫

主要且理想上唯一的高層接縫是：啟動網站後，由真實瀏覽器載入根頁面，操作完整 Hero。

這個接縫覆蓋：

- Hero semantic shell。
- CSS stacking、responsive 與材質。
- Scene catalog/content synchronizer。
- 圖片載入 cache 與 race guard。
- Capture geometry/timeline/ScrollTrigger。
- Loop builder/layout/phase renderer。
- Lenis/GSAP ticker adapter。
- Mode controller/cleanup。
- Keyboard/ARIA。
- Vite asset resolution。

只有當 modulo、最短循環距離或 scroll-to-index 的純數學反覆出錯，而且瀏覽器測試難以定位時，才新增少量單元接縫。低層測試不能移除高層瀏覽器測試。

### 3. 測試模組

雖以一個高層接縫執行，報告仍按下列外部子系統分類：

1. Build and load。
2. Capture initial/focus/shutter/flight/final/reverse。
3. Loop initial/fixed-phone/input/spacing/focus/seam/direct navigation。
4. Mode semantics/state retention/lifecycle cleanup。
5. Scene content and asset integrity。
6. Responsive/orientation/overflow。
7. Keyboard/accessibility/reduced motion。
8. Performance indicators and resource reuse。

### 4. 既有先例

Repository 目前沒有提交中的自動化測試檔。既有驗證先例是在開發過程使用 Playwright：

- Desktop viewport 1440 × 1000。
- Mobile viewport 390 × 844。
- 讀取 page error、console error、HTTP 狀態。
- 比較 Loop 滾動前後的手機 `getBoundingClientRect()`。
- 計數 33 張 loop cards。
- 驗證 11 個唯一 WebP。
- 驗證沒有 document 水平溢位。
- 驗證 Capture 完成照片 computed border 為 3px。

新增正式測試時沿用這些外部觀察方式，不以原始碼字串比對取代。

### 5. Viewport 與偏好矩陣

| ID | Viewport／偏好 | 必測重點 |
| --- | --- | --- |
| D-1440 | 1440 × 1000 | 完整桌面構圖、兩側場景、手機固定、Capture 最終雙焦點 |
| D-1280 | 1280 × 720 | 矮桌面文字碰撞、sticky、模式控制 |
| M-390 | 390 × 844 | 中央手機、膠囊導航、底部 Loop copy、Capture 相紙 |
| M-320 | 320 × 700 | 最小寬度、控制可操作、無水平溢位 |
| L-844 | 844 × 390 | 直向提示完全覆蓋且可讀 |
| R-D | 1440 × 1000 + reduced motion | Capture 靜態完成、Loop 離散操作 |
| R-M | 390 × 844 + reduced motion | 手機內容保留、無裝飾性持續動畫 |

### 6. Build and load

| ID | 動作 | 期望 |
| --- | --- | --- |
| BUILD-01 | 執行 production build | Exit 0；無 unresolved module、CSS parse error、missing asset |
| LOAD-01 | 載入根頁 | Document、bundle、CSS 與初始 WebP 成功 |
| LOAD-02 | 監聽 console/page error | 皆為零 |
| LOAD-03 | 監聽 failed response | 11 個 Scene URL 皆成功 |
| LOAD-04 | 等待 load + animation frame | Hero 完成初始化，無需 resize |

### 7. Capture

| ID | 動作 | 期望 |
| --- | --- | --- |
| CAP-01 | 切 Capture 並 scroll top | 完整 iPhone 中央、照片覆蓋螢幕、相機 UI 可見 |
| CAP-02 | 慢慢滾過 focus | 對焦框縮放一次；照片只輕微放大 |
| CAP-03 | 滾過 shutter | 全舞台短閃一次；手機微壓縮回彈 |
| CAP-04 | 逐幀觀察相紙 | 同一元素連續從螢幕移到左下，沒有來源跳換 |
| CAP-05 | 到完成狀態 | Border 四側 computed width 皆 3px 且白色 |
| CAP-06 | 到完成狀態 | 相紙在左下安全區；手機右移但不出 viewport |
| CAP-07 | 到完成狀態 | 手機拍攝後文字、相紙圖說、完成文案都可讀 |
| CAP-08 | 反向 scroll top | Border 回 0；相紙對齊螢幕；flash/vignette/文字無殘留 |
| CAP-09 | 快速點三個 Scene | 最後一個 Scene 的圖、文、色、alt 一致 |
| CAP-10 | Reduced motion 載入 | 無快門 scrub；直接顯示靜態完成且控制可用 |

### 8. Infinite Loop

| ID | 動作 | 期望 |
| --- | --- | --- |
| LOOP-01 | 進入預設 Loop | 手機正中央；Loop gallery/copy/cue 可見；Capture-only 圖層隱藏 |
| LOOP-02 | 計數 cards | 33 張，11 個索引各三張 |
| LOOP-03 | 計數 unique src | 11 個，不是 33 個 |
| LOOP-04 | 記錄手機矩形、滾三景、再記錄 | x/y/width/height 差各不超過 0.5px |
| LOOP-05 | 發正向 vertical wheel | Track X 向左；手機 X 不變 |
| LOOP-06 | 發反向 vertical wheel | Track X 向右；Scene 順序反轉 |
| LOOP-07 | 取五張可視 cards | 寬高、中心基線與 step 一致 |
| LOOP-08 | 緩慢跨半個 step | 最近 card 成為 active，不在邊界反覆抖動 |
| LOOP-09 | Active 改變 | 手機圖、name、code、time、quote、statement、accent 同步 |
| LOOP-10 | 滾超過 11 景 | 11→1 無空白、逆跳、重疊或文案停留 |
| LOOP-11 | 11 選 1、1 選 11 | 各走一個 step 的最短方向 |
| LOOP-12 | 持續滾兩週期 | 速度、gap、active 節奏不隨週期改變 |
| LOOP-13 | Reduced motion | 軸線 keyframe 停止；按鈕與鍵盤離散切換可用 |

### 9. Mode lifecycle

| ID | 動作 | 期望 |
| --- | --- | --- |
| MODE-01 | 切兩模式 | 任何時刻只有一個 aria-selected true |
| MODE-02 | 選 Scene 7 後換模式 | 新模式仍顯示 Scene 7 |
| MODE-03 | Loop→Capture | Infinite track 不再回應；Capture timeline 唯一 |
| MODE-04 | Capture→Loop | ScrollTrigger 不再改 device；手機固定 |
| MODE-05 | Loop↔Capture 三輪後發固定 wheel | 位移量不倍增 |
| MODE-06 | 快速連續切模式 | 無 page error；最後模式獲勝 |

### 10. Responsive and accessibility

| ID | 動作 | 期望 |
| --- | --- | --- |
| UI-01 | 每個 viewport 比較 scrollWidth/clientWidth | 無可操作水平頁面捲軸 |
| UI-02 | 390/320 直向 | Mode switch、Scene nav、手機、copy 不遮主要內容 |
| UI-03 | 844×390 | 只顯示可讀的直向提示 |
| A11Y-01 | Tab/Shift+Tab | 所有控制可達且 focus 可見 |
| A11Y-02 | Enter/Space | Mode 與 Scene button 可啟用 |
| A11Y-03 | ArrowLeft/ArrowRight | Scene 依模式正確切換 |
| A11Y-04 | 在 INPUT 內按方向鍵 | Hero 不攔截 |
| A11Y-05 | 檢查 accessibility tree | 33 cards 不重複暴露；主照片有正確 alt |
| A11Y-06 | 監聽 live region | 每次 active index 只宣告一次穩定內容 |

### 11. Performance

| ID | 觀察 | 通過條件 |
| --- | --- | --- |
| PERF-01 | 連續滾動 10 秒 | 無每 frame 新增 DOM；無持續 console warning |
| PERF-02 | Performance trace | Track 主要由 transform 合成；無每 frame layout thrash |
| PERF-03 | Active index 未改變 | 不重播手機圖與文案 tween |
| PERF-04 | 快速 resize | 只在 debounce 後量測／重建 |
| PERF-05 | 看完 11 景 | Image Promise cache 不超過 11 個 URL |
| PERF-06 | 多次 mode switch | GSAP ticker 只保留一個 Lenis callback |

### 12. 回歸基準

2026-08-25 已觀察到：

- Desktop 1440 × 1000 的 Loop 手機矩形在滾動前後皆約 x 537.8047、y 105、width 364.3906、height 790。
- Mobile 390 × 844 的 Loop 手機矩形在滾動前後皆約 x 54.8516、y 118.1641、width 280.2969、height 607.6719。
- Loop cards 為 33。
- 11 個 runtime WebP 均成功載入。
- Desktop 與 Mobile 當時沒有水平溢位。
- Capture 完成照片 computed border 為 3px。

這些是同 viewport 的回歸參考，不是要求未來永遠硬編碼相同手機尺寸。核心不變量是 scroll 前後矩形相等。

## Out of Scope｜不在本規格範圍

- Hero 以外的導覽列、內容章節、作品詳情、頁尾或多頁網站。
- 後端、資料庫、CMS、登入、收藏、留言、購物、付款或會員功能。
- 上傳使用者照片或讓使用者自行產生新場景。
- 音效、背景音樂、Spotify 或 Apple Music 整合。
- WebGL、Three.js、真實 3D iPhone 模型、陀螺儀或裝置姿態控制。
- 真實相機 API、相機權限、拍照、下載相紙或分享功能。
- 對所有 iPhone 型號做硬體級精準 mockup；外殼是編輯式視覺近似。
- 自訂字型檔授權與託管；現階段使用可用的系統 sans/serif fallback。
- 將 PNG 母檔由版本庫外搬到 DAM。
- CDN、圖片轉換服務、service worker 或離線快取。
- SEO 長內容、結構化資料、社群分享圖與多語系。
- 分析追蹤、A/B test、Sentry 或 production observability。
- 部署、網域、Vercel／Cloudflare 設定與 CI/CD。
- 建立或發布 GitHub issue、PR、release 或 `ready-for-agent` 外部 label。
- 重畫既有十一景；本規格只定義重畫時應遵守的風格與驗收。
- 把兩種呈現合併成同一個混合時間軸。

## Further Notes｜補充

### 1. 本地規格而非外部 Issue

`mattpocock-skills:to-spec` 的一般流程包含把規格發佈到 issue tracker 並加 `ready-for-agent`。本次使用者明確要求「SKILL 與規格文件」，沒有要求或授權對 GitHub 進行外部寫入，因此成果只存在專案內，沒有建立 issue 或 label。

### 2. 現有實作與目標規格的差異

目前基線已具備兩模式、11 景、Lenis 無限相位、33 張 cards、固定 Loop 手機、Capture 3px 相紙、場景同步與基本 responsive。仍有三項文件化差距，後續若要求「完全依規格實作」應優先處理：

1. **名稱尚未全面套用**：現有畫面與 document metadata 主要使用「墨光」與「一瞬入山水」；「墨境無涯」目前是本規格定義的專案名，尚未要求改動 runtime 文案。
2. **Loop reduced motion 尚未完整**：現有 reduced-motion 規則主要處理 Capture 與部分提示；Loop 仍可能保留 Lenis 慣性與裝飾性軸線動畫。本規格把離散切換列為目標要求。
3. **Loop 的直接 Scene tabs 目前在視覺上隱藏**：鍵盤左右鍵與滾動可用；若要完全滿足 User Story 63，需為 Loop 提供可見但不干擾畫面的直接 Scene 控制，或明確把該 Story 降為非必要。

這些差距不應在文件中偽裝成已完成，也不在本次純文件任務中自動改動程式。

### 3. 技法命名

潑墨、破墨、積墨、飛白、皴擦、留白與墨分五色在本專案是數位視覺模擬的描述框架。CSS blur、filter、gradient、mix-blend-mode 與 fractal noise 是 browser post-treatment。兩者在簡報、註解與提示詞中都應分開命名。

### 4. 依賴與文件

Lenis 與 GSAP 的整合依賴具體版本行為。升級前需重新查閱官方 Lenis 與 GSAP ScrollTrigger 文件，特別是 raf 時間單位、infinite scroll、syncTouch、destroy、ticker 與 refresh。

### 5. 驗收責任

本規格把真實瀏覽器視為最高層接縫。即使所有 lint、型別檢查與 build 都成功，只要手機在 Loop 中移動、Capture 白框不是 3px、11→1 有接縫、文案錯配或 mobile 溢位，都不能視為完成。
