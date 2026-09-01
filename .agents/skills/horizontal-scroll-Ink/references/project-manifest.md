# 專案唯一真相清單

本文件定義「墨境無涯」完整復刻版的檔案、依賴與資產基準。除非使用者明確要求建立新版本，R2 完整復刻必須符合此清單。

## 1. 專案識別

| 欄位 | 基準值 |
|---|---|
| 作品中文名 | 墨境無涯 |
| 羅馬字品牌 | MÒ GUĀNG |
| 作品類型 | 單頁、單一 website Hero |
| 初始互動模式 | 無限環景 `loop` |
| 次要互動模式 | 快門成像 `capture` |
| 場景數 | 11 |
| 語言 | `zh-Hant` |
| 套件型態 | 原生 HTML、CSS、ES module JavaScript |
| 建置工具 | Vite |

## 2. Canonical 專案樹

以下為復刻所需的產品檔案；`.git/`、`node_modules/`、`dist/`、系統檔與測試截圖不屬於產品基準。

```text
project-root/
├─ index.html
├─ package.json
├─ package-lock.json
├─ public/
│  ├─ ink-landscape.webp
│  └─ scenes/
│     ├─ bamboo-rain.webp
│     ├─ cloud-temple.webp
│     ├─ desert-oasis.webp
│     ├─ lotus-marsh.webp
│     ├─ maple-gorge.webp
│     ├─ moon-waterfall.webp
│     ├─ ocean-cliff.webp
│     ├─ rain-terraces.webp
│     ├─ snow-ridge.webp
│     └─ volcanic-island.webp
├─ source-assets/
│  ├─ ink-landscape.png
│  └─ scenes/
│     ├─ bamboo-rain.png
│     ├─ cloud-temple.png
│     ├─ desert-oasis.png
│     ├─ lotus-marsh.png
│     ├─ maple-gorge.png
│     ├─ moon-waterfall.png
│     ├─ ocean-cliff.png
│     ├─ rain-terraces.png
│     ├─ snow-ridge.png
│     └─ volcanic-island.png
└─ src/
   ├─ main.js
   └─ styles.css
```

`.agents/skills/build-ink-scroll-iphone-hero/` 是復刻說明與驗證資源，不是瀏覽器執行時的一部分。

## 3. 套件宣告契約

`package.json` 的語意基準：

```json
{
  "name": "ink-shutter-hero",
  "private": true,
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "gsap": "^3.13.0",
    "lenis": "^1.3.26"
  },
  "devDependencies": {
    "vite": "^7.1.3"
  }
}
```

`package-lock.json` 的解析版本基準：

| 套件 | 宣告範圍 | 鎖定版本 | 職責 |
|---|---:|---:|---|
| GSAP | `^3.13.0` | `3.15.0` | 時間線、transform、透明度、快速 setter |
| Lenis | `^1.3.26` | `1.3.26` | 將垂直滾動輸入平滑成可讀取的位置 |
| Vite | `^7.1.3` | `7.3.6` | 開發伺服器、模組解析、正式建置 |

不得同時加入第二套 smooth-scroll 或動畫框架來重複相同職責。

## 4. Canonical 來源檔指紋

這些指紋用於 `--exact`。若刻意重排格式、補註解或升級版本，雜湊會改變；此時應建立新基準，不能暗中把舊基準視為已通過。

| 路徑 | 行數 | 位元組 | SHA-256 |
|---|---:|---:|---|
| `index.html` | 200 | 9,175 | `d4fca18c7ec5f3b4b2208b2abe5892192aac32db6f2f84f80ec0b2d41ea9f1c1` |
| `package.json` | 18 | 328 | `6a01c3b42f830d182cfeb51b1635ddf669558042d2a744eb7165d36270afe358` |
| `package-lock.json` | 1,205 | 37,809 | `aa156781a59c4a7e74a19a5dbf3098ea0aaa7e9802b6832bee31b4d86e18e81f` |
| `src/main.js` | 850 | 27,010 | `269663f5c27d9113599ca93e3f45c7e1dfd5ad44863d7242d7c07f6b50e921ba` |
| `src/styles.css` | 1,399 | 27,918 | `3225daf9772fb64903f0af125e29ce1aeb45070a3bf96399288da27ec080c7fa` |

> 行數只供人工查核；位元組數與 SHA-256 才是精確來源指紋。

## 5. 執行用 WebP 資產

瀏覽器只載入下列 11 個 WebP。第一幕比例約為 9:16；其餘十幕比例約為 9:19.5。顯示時由容器與 `object-fit: cover` 統一裁切，不得先把原檔強制拉成相同比例。

| 路徑 | 位元組 | 尺寸 | SHA-256 |
|---|---:|---:|---|
| `public/ink-landscape.webp` | 254,898 | 941×1672 | `8aa61a279653c813fa9650924db733812613356c88915bccf54cd1890f6543f6` |
| `public/scenes/bamboo-rain.webp` | 412,642 | 852×1846 | `2c6d22ec810b8eee91e27b9770231b3870b733e8d76dd540e39cade6edbd80e1` |
| `public/scenes/cloud-temple.webp` | 253,788 | 853×1844 | `9c5392fb42c6921f5f3cf53de37079e32aa102266bfec06c1f61ce320beaa667` |
| `public/scenes/desert-oasis.webp` | 239,336 | 852×1846 | `502e7b6a9853df520aadf026ed8edf05ba8d223781a60f69e45d293e7a895f55` |
| `public/scenes/lotus-marsh.webp` | 191,096 | 853×1844 | `1678727f8cdc2110ba7f715b8c06ab1c7189f43689376b6cccec35e65198e569` |
| `public/scenes/maple-gorge.webp` | 275,076 | 852×1846 | `9c95164b5380d01b854d39611151c3e3846f46a5b6b7b3314f84b5627a2f376a` |
| `public/scenes/moon-waterfall.webp` | 289,424 | 853×1844 | `e31c3bbad0d23fbc6c3dc557716b9560d024384e775eab650e81d6881967ed05` |
| `public/scenes/ocean-cliff.webp` | 280,836 | 853×1844 | `76e7950b416192bcd91d37017bce714a57f7f417ce169f3713ec482ce1c93784` |
| `public/scenes/rain-terraces.webp` | 293,586 | 852×1846 | `b1c143fd9ee224b18f14ad177ee1706b2584bff9afd086413487c963ded01e2f` |
| `public/scenes/snow-ridge.webp` | 270,884 | 853×1844 | `4d20caf6e8fb258231445e10a60fc629fc5032062ab6b016edba393fddbda5d3` |
| `public/scenes/volcanic-island.webp` | 237,522 | 853×1844 | `1cb4b628a309f155895af632e78c5b2eed243775e017ae33498381d371223c3f` |

WebP 合計：`2,999,088` 位元組。

## 6. 原始 PNG 資產

這 11 個檔案是可重新壓製 WebP、製作展示圖或進行授權稽核的原始資產。它們不由網站執行時載入，但 R2 專案交付必須保留。

| 路徑 | 位元組 | 尺寸 | SHA-256 |
|---|---:|---:|---|
| `source-assets/ink-landscape.png` | 2,752,245 | 941×1672 | `63ee481f4c0e4623508c5093d2ea5c0be090e37fe7a567913b0b39d4d2c1ea38` |
| `source-assets/scenes/bamboo-rain.png` | 3,213,859 | 852×1846 | `a168a1685c1d2a4db0ab873ace95812df8951fc90dba2404ff363111de364a8c` |
| `source-assets/scenes/cloud-temple.png` | 2,729,399 | 853×1844 | `0c46767ca6cb6b92704c0ccead1b98a71701ba486ec6b33e0f24f53e4649baa8` |
| `source-assets/scenes/desert-oasis.png` | 2,665,493 | 852×1846 | `b940f3a7fdffb54c230b3d25851c8def19d81157bb0c5e4c1312ccf2e871a467` |
| `source-assets/scenes/lotus-marsh.png` | 2,456,750 | 853×1844 | `4e476967553e5171b44bf7d69e9de896829aecccd3ec3213b16a85755d2ac4a7` |
| `source-assets/scenes/maple-gorge.png` | 2,729,593 | 852×1846 | `c9021b3dd77023647a3f6b70137ff10b9a7cac612d02f2fabec97ea58fb3652d` |
| `source-assets/scenes/moon-waterfall.png` | 2,876,888 | 853×1844 | `720f6661ff9d0a17ccd59c988b8d597374eafe0d89c025da1df0dc4c8e206eae` |
| `source-assets/scenes/ocean-cliff.png` | 2,827,217 | 853×1844 | `511d3e8b8143cadcfeb86c047e54d390fccd71512d339e2aeda8cb0113aa7d0e` |
| `source-assets/scenes/rain-terraces.png` | 2,787,413 | 852×1846 | `7440045dece671fc6bd3d8bbd5d38d5ab30c141de975de5aac406bc833e7af0e` |
| `source-assets/scenes/snow-ridge.png` | 2,798,091 | 853×1844 | `7ee8dfba65cc92c4bc4d033f591165dfcbfd3f91cf7eeaa8cedf614e1e958bdb` |
| `source-assets/scenes/volcanic-island.png` | 2,643,432 | 853×1844 | `fcc7712df1591e52676863e86c9c68eabb748d1ae8b88f7904660a51f2c289f8` |

PNG 合計：`30,480,380` 位元組。

## 7. 資產配對規則

| 場景索引 | PNG 原始檔 | WebP 執行檔 |
|---:|---|---|
| 0 | `source-assets/ink-landscape.png` | `public/ink-landscape.webp` |
| 1 | `source-assets/scenes/snow-ridge.png` | `public/scenes/snow-ridge.webp` |
| 2 | `source-assets/scenes/bamboo-rain.png` | `public/scenes/bamboo-rain.webp` |
| 3 | `source-assets/scenes/desert-oasis.png` | `public/scenes/desert-oasis.webp` |
| 4 | `source-assets/scenes/ocean-cliff.png` | `public/scenes/ocean-cliff.webp` |
| 5 | `source-assets/scenes/maple-gorge.png` | `public/scenes/maple-gorge.webp` |
| 6 | `source-assets/scenes/moon-waterfall.png` | `public/scenes/moon-waterfall.webp` |
| 7 | `source-assets/scenes/rain-terraces.png` | `public/scenes/rain-terraces.webp` |
| 8 | `source-assets/scenes/lotus-marsh.png` | `public/scenes/lotus-marsh.webp` |
| 9 | `source-assets/scenes/cloud-temple.png` | `public/scenes/cloud-temple.webp` |
| 10 | `source-assets/scenes/volcanic-island.png` | `public/scenes/volcanic-island.webp` |

檔名的字母排序不是場景順序；以 `scene-catalog.md` 與上表的索引為準。

## 8. 雜湊政策

- 以檔案原始 bytes 計算 SHA-256，不先正規化換行或 metadata。
- 圖片 hash 不符即代表資產不是 canonical，即使肉眼相似也只能是 R1。
- 來源檔 hash 不符時，先用結構驗證判斷是否為等價實作；只有 `--exact` 才要求來源逐位元組相同。
- 升級依賴、重新壓縮圖片、改文案或改動畫都會建立新版本；必須同步更新 manifest、實作藍圖、驗證器與版本說明。
- `dist/` 是可重建產物，不建立固定 hash；它由當前鎖定依賴與來源檔產生。

## 9. 不屬於完整復刻基準的內容

- 瀏覽器快取、OS 字型光柵化差異與開發伺服器埠號。
- `.git/` 歷史、分支名稱與 commit hash。
- `node_modules/` 的檔案時間戳。
- 使用者未要求納入的部署設定、分析服務、後端或 CMS。
- 由驗收過程產生的 screenshot、trace、video 與 coverage。

這些項目可以作為證據或部署附加物，但不應污染核心產品基準。
