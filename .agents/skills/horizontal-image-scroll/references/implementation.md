# 既有圖片水平捲動實作參考

本文件只服務有限、按序的水平圖片軌道。它不處理無限循環、生圖、圖片編輯、產品文案或複合場景系統。

## 1. 可觀察契約

給定 `N` 張既有圖片：

- 初始位置顯示輸入序列的第 1 張。
- 向下捲動時，軌道向負 X 移動，依序經過第 2 張至第 N 張。
- ScrollTrigger 結束時，第 N 張可完整到達 viewport 的可視區域。
- 向上捲回時使用同一條 tween 反向播放，不交換節點、不重建序列。
- 沒有內容溢出時保持普通靜態區段，不建立沒有作用的 pin。

「按序」指資料或 DOM 的顯式順序，不是檔案系統回傳順序。若來源只有檔名，使用具數字感知的自然排序：

```js
files.sort((a, b) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }),
);
```

只有在使用者沒有提供清單、資料陣列或 DOM 順序時才使用此 fallback，並在交付時說明。

## 2. 最小 HTML

既有 DOM 符合相同責任時直接沿用，不要為了套用範例而重寫語意結構。

```html
<section class="horizontal-gallery" data-horizontal-gallery aria-label="圖片集">
  <div class="horizontal-gallery__viewport">
    <div class="horizontal-gallery__track">
      <figure class="horizontal-gallery__item">
        <img src="/images/01.webp" alt="第一張圖片的既有替代文字" />
      </figure>
      <figure class="horizontal-gallery__item">
        <img src="/images/02.webp" alt="第二張圖片的既有替代文字" />
      </figure>
      <figure class="horizontal-gallery__item">
        <img src="/images/03.webp" alt="第三張圖片的既有替代文字" />
      </figure>
    </div>
  </div>
</section>
```

規則：

- 圖片是內容時保留原有 alt；不知道內容時不要從檔名虛構描述。
- 圖片純裝飾時使用 `alt=""`。
- 不為了動畫加上虛假的 button、tab、carousel 或 live region 語意。
- 不複製首尾 item；有限序列只需要 N 個節點。

## 3. 最小 CSS

```css
.horizontal-gallery {
  position: relative;
  height: 100svh;
}

.horizontal-gallery__viewport {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.horizontal-gallery__track {
  display: flex;
  width: max-content;
  height: 100%;
  align-items: center;
  gap: clamp(16px, 3vw, 48px);
  padding-inline: clamp(20px, 6vw, 96px);
  will-change: transform;
}

.horizontal-gallery__item {
  flex: 0 0 min(78vw, 960px);
  margin: 0;
}

.horizontal-gallery__item img {
  display: block;
  width: 100%;
  height: auto;
}

@media (max-width: 720px) {
  .horizontal-gallery__item {
    flex-basis: min(86vw, 620px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .horizontal-gallery {
    height: auto;
  }

  .horizontal-gallery__viewport {
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: thin;
  }

  .horizontal-gallery__track {
    height: auto;
    transform: none !important;
  }

  .horizontal-gallery__item {
    scroll-snap-align: start;
  }
}
```

`object-fit: cover` 只在產品已指定統一畫框比例時使用。若需求只是展示既有圖片，預設保留原比例，避免把「未修改圖片」偷偷變成視覺裁切。

## 4. 圖片就緒

在圖片解碼前讀取 `scrollWidth` 可能得到錯誤距離。使用不會因單張圖片失敗而永久等待的流程：

```js
function waitForImage(image) {
  if (image.complete) {
    return image.decode?.().catch(() => {}) ?? Promise.resolve();
  }

  return new Promise((resolve) => {
    image.addEventListener("load", resolve, { once: true });
    image.addEventListener("error", resolve, { once: true });
  }).then(() => image.decode?.().catch(() => {}));
}

async function waitForGalleryLayout(section) {
  const images = [...section.querySelectorAll("img")];
  await Promise.all(images.map(waitForImage));
  await document.fonts?.ready;
}
```

錯誤圖片仍要在驗收時回報；此處只避免初始化 Promise 卡死。

## 5. 原生 JavaScript 基準模式

```js
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export async function mountHorizontalImageScroll(section) {
  const viewport = section.querySelector(".horizontal-gallery__viewport");
  const track = section.querySelector(".horizontal-gallery__track");

  if (!viewport || !track) {
    throw new Error("Horizontal gallery requires a viewport and a track.");
  }

  await waitForGalleryLayout(section);

  const distance = () =>
    Math.max(0, track.scrollWidth - viewport.clientWidth);
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  let context;
  let isAnimated = false;
  let resizeFrame = 0;

  const destroyAnimation = () => {
    context?.revert();
    context = undefined;
    isAnimated = false;
    gsap.set(track, { clearProps: "transform" });
  };

  const build = () => {
    destroyAnimation();

    if (reduceMotion.matches || distance() <= 1) {
      ScrollTrigger.refresh();
      return;
    }

    context = gsap.context(() => {
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          id: "horizontal-image-scroll",
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    isAnimated = true;
    ScrollTrigger.refresh();
  };

  const scheduleLayoutCheck = () => {
    window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(() => {
      const shouldAnimate = !reduceMotion.matches && distance() > 1;

      if (shouldAnimate !== isAnimated) build();
      else if (isAnimated) ScrollTrigger.refresh();
    });
  };

  const resizeObserver = new ResizeObserver(scheduleLayoutCheck);
  resizeObserver.observe(viewport);
  resizeObserver.observe(track);
  reduceMotion.addEventListener("change", build);
  build();

  return () => {
    resizeObserver.disconnect();
    reduceMotion.removeEventListener("change", build);
    window.cancelAnimationFrame(resizeFrame);
    destroyAnimation();
  };
}
```

使用方式：

```js
const section = document.querySelector("[data-horizontal-gallery]");
const unmount = section
  ? await mountHorizontalImageScroll(section)
  : () => {};

window.addEventListener("beforeunload", unmount, { once: true });
```

### 為什麼使用像素 x，而不是固定 xPercent

`track.scrollWidth - viewport.clientWidth` 可直接處理：

- 不同寬度圖片。
- clamp 尺寸。
- gap 與 inline padding。
- 手機與桌面共用結構。
- 圖片總寬小於 viewport 的情況。

只有每張 panel 都精確等於 viewport 寬度、沒有不等間距時，才考慮以 item 數量推算 xPercent。

### 捲動距離

預設 `end = +=distance`，代表約 1px 垂直進度對應 1px 水平位移。如果使用者明確要求較慢節奏，可以引入具名倍率：

```js
const scrollRatio = 1.25;
end: () => `+=${distance() * scrollRatio}`;
```

倍率只改變垂直跑道長度，不改變最終 X；不得為了變慢而讓最後一張無法到達。

## 6. Resize、動態內容與重建

基準模式用 `ResizeObserver` 處理一般 resize，以及 distance 在 `0` 與正數間切換。仍需在內容更新完成後主動確認的情況：

- 圖片在初始化後被替換。
- CMS 或資料請求新增、刪除 item。
- web font 載入後 caption 寬度改變。
- accordion、sidebar 或 layout mode 改變 viewport 寬度。

更新 DOM 後：

```js
await waitForGalleryLayout(section);
ScrollTrigger.refresh();
```

若一次更新會替換整個 viewport 或 track 節點，先執行舊 cleanup，再以新 section 重新呼叫 mount；不要在同一 section 疊加第二個 trigger。

## 7. React 整合

若專案已使用 React 與 `@gsap/react`：

- 以 section ref 作 `scope`。
- 使用 `useGSAP()` 建立動畫。
- 圖片資料改變時採 `revertOnUpdate: true`。
- cleanup 交給 GSAP context；不要以全域 `ScrollTrigger.getAll().forEach(kill)` 破壞頁面其他區段。

若專案沒有 `@gsap/react`，可以在 `useLayoutEffect` 內建立 `gsap.context()`，並在 return 中 `context.revert()`。不要只因本技能而替換專案框架或大量新增依賴。

## 8. containerAnimation 的界線

單純移動 track 不需要 `containerAnimation`。只有使用者另外要求「某張圖片到達水平中央時觸發它自己的動畫」才建立子 ScrollTrigger：

```js
const scrollTween = gsap.to(track, {
  x: () => -distance(),
  ease: "none",
  scrollTrigger: horizontalConfig,
});

gsap.to(item, {
  opacity: 1,
  scrollTrigger: {
    trigger: item,
    containerAnimation: scrollTween,
    start: "left center",
    toggleActions: "play none none reverse",
  },
});
```

限制：

- `containerAnimation` 所依賴的水平 tween 必須 `ease: "none"`。
- 子 trigger 不能使用 pin 或 snap。
- 不要水平移動作為子 trigger 的 item 本身，否則 start/end 量測會偏移。
- 純水平位移需求不要加入上述子動畫。

## 9. 常見失敗與修正

| 症狀 | 原因 | 修正 |
|---|---|---|
| 最後一張到不了 | 以 item 數量猜距離 | 使用 `scrollWidth - clientWidth` |
| 結尾露出大片空白 | X 超過實際 overflow | 將終點限制為 `-distance` |
| 第一次載入距離錯誤 | 圖片尚未 decode | 等圖片後建立並 refresh |
| Pin 時內容抖動 | 同時 pin 與動畫同一元素 | Pin section，動畫 child track |
| 捲動與位移不同步 | 水平 tween 使用 ease | 固定 `ease: "none"` |
| Resize 後卡住 | end 是舊固定數字 | end 與 x 使用函式，啟用 invalidate |
| 切頁後加速或重複 | 舊 trigger 沒清理 | context revert 或 kill 專屬 trigger |
| 圖片 1、10、2 | 字典排序檔名 | 使用明示順序或 numeric natural sort |
| reduced motion 仍長時間 pin | JS 未停用 scrub | matchMedia 不建立 tween，CSS 原生橫向瀏覽 |

## 10. 驗收矩陣

至少檢查：

### 載入

- 所有既有圖片回應成功，沒有新增或改寫圖片資產。
- DOM item 數量等於輸入圖片數，沒有首尾複本。
- 視覺順序與輸入順序逐項相同。

### 桌面

- 初始 track X 為 0，第一張可見。
- 50% 捲動時 X 約為 `-distance × 0.5`，容許 scrub 追趕時間。
- 結束時 X 等於 `-distance`，最後一張可到達。
- 向上回捲恢復相同中間位置與初始位置。
- Pin 開始與結束沒有 layout jump。

### 手機與 resize

- 390×844 與 320px 寬度沒有整頁水平捲軸。
- Orientation 或視窗寬度改變後，終點使用新 distance。
- item 不因 flex shrink 疊在一起。

### 可及性

- 內容圖片保留正確 alt，裝飾圖片不重複朗讀。
- 垂直頁面捲動仍可由鍵盤、觸控與輔助技術操作。
- reduced-motion 下不建立長距離 pin/scrub，圖片仍可透過原生水平容器取得。

### 生命週期與正式建置

- 元件掛載／卸載三次後，每次只存在一個本區段 trigger。
- Console 沒有 GSAP、selector、圖片或 layout error。
- production build 成功。
- 正式環境沒有 `markers: true`。
