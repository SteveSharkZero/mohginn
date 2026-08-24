import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./styles.css";

gsap.registerPlugin(ScrollTrigger);

const SCENES = [
  {
    src: "/ink-landscape.webp",
    name: "湖山晨光",
    code: "HUSHAN",
    time: "06:42",
    alt: "晨光中的潑墨山巒與湖面",
    quote: "山色有無中",
    statement: "光落下的地方，\n就是山水。",
    accent: "#b8492e",
    washOne: "rgba(37, 76, 74, 0.7)",
    washTwo: "rgba(43, 45, 42, 0.82)",
    ambientFilter: "grayscale(.38) sepia(.13) contrast(.78) saturate(.65)",
  },
  {
    src: "/scenes/snow-ridge.webp",
    name: "雪嶺無聲",
    code: "XUELING",
    time: "05:58",
    alt: "覆雪群峰、松樹與冰溪構成的潑墨冬景",
    quote: "雪盡見青山",
    statement: "萬籟收進雪裡，\n只剩一線天光。",
    accent: "#6d7f93",
    washOne: "rgba(89, 111, 135, 0.66)",
    washTwo: "rgba(43, 50, 57, 0.76)",
    ambientFilter: "grayscale(.28) contrast(.78) saturate(.54) hue-rotate(5deg)",
  },
  {
    src: "/scenes/bamboo-rain.webp",
    name: "竹雨清響",
    code: "ZHUYU",
    time: "15:16",
    alt: "細雨中的竹林、石徑與微亮石燈",
    quote: "雨入竹聲深",
    statement: "雨沿著竹影，\n落成一片靜。",
    accent: "#536b58",
    washOne: "rgba(48, 78, 63, 0.7)",
    washTwo: "rgba(72, 65, 51, 0.74)",
    ambientFilter: "grayscale(.33) sepia(.08) contrast(.79) saturate(.58)",
  },
  {
    src: "/scenes/desert-oasis.webp",
    name: "沙海孤光",
    code: "SHAHAI",
    time: "17:43",
    alt: "夕陽下的潑墨沙丘、岩柱與藍綠色綠洲",
    quote: "大漠起微瀾",
    statement: "風把沙寫成浪，\n遠方仍有水光。",
    accent: "#a56f38",
    washOne: "rgba(164, 112, 55, 0.62)",
    washTwo: "rgba(42, 83, 83, 0.68)",
    ambientFilter: "sepia(.2) contrast(.76) saturate(.72)",
  },
  {
    src: "/scenes/ocean-cliff.webp",
    name: "海崖聽潮",
    code: "HAIYA",
    time: "16:08",
    alt: "浪花撞擊高聳墨色海崖的風暴海岸",
    quote: "潮生萬壑間",
    statement: "浪在崖下碎開，\n化作一場白墨。",
    accent: "#315d63",
    washOne: "rgba(35, 79, 88, 0.72)",
    washTwo: "rgba(37, 41, 42, 0.8)",
    ambientFilter: "grayscale(.32) contrast(.82) saturate(.6)",
  },
  {
    src: "/scenes/maple-gorge.webp",
    name: "楓谷晚照",
    code: "FENGGU",
    time: "09:21",
    alt: "紅楓、河流與石橋交織的深秋峽谷",
    quote: "霜葉照秋水",
    statement: "秋色沿著溪谷，\n慢慢燃向遠山。",
    accent: "#ad4d30",
    washOne: "rgba(159, 67, 42, 0.68)",
    washTwo: "rgba(72, 60, 48, 0.78)",
    ambientFilter: "sepia(.13) contrast(.79) saturate(.68)",
  },
  {
    src: "/scenes/moon-waterfall.webp",
    name: "月瀑寒聲",
    code: "YUEPU",
    time: "23:47",
    alt: "滿月下穿過靛藍群峰的三層瀑布",
    quote: "明月照飛泉",
    statement: "月光越過山脊，\n落進三疊飛泉。",
    accent: "#66739a",
    washOne: "rgba(54, 66, 106, 0.72)",
    washTwo: "rgba(26, 31, 48, 0.84)",
    ambientFilter: "grayscale(.2) contrast(.8) brightness(.72) saturate(.62) hue-rotate(8deg)",
  },
  {
    src: "/scenes/rain-terraces.webp",
    name: "春畦新雨",
    code: "CHUNQI",
    time: "07:12",
    alt: "雨後晨光裡層層倒映天空的春日梯田",
    quote: "新雨滿春畦",
    statement: "每一道水田，\n都盛著清晨。",
    accent: "#647655",
    washOne: "rgba(75, 101, 72, 0.66)",
    washTwo: "rgba(78, 72, 54, 0.74)",
    ambientFilter: "grayscale(.28) sepia(.08) contrast(.76) saturate(.58)",
  },
  {
    src: "/scenes/lotus-marsh.webp",
    name: "蓮池初曉",
    code: "LIANCHI",
    time: "05:31",
    alt: "粉色晨光、蓮花與遠山構成的寧靜水澤",
    quote: "荷香渡水來",
    statement: "晨霧尚未離開，\n蓮已向光而開。",
    accent: "#ad6e69",
    washOne: "rgba(165, 104, 103, 0.58)",
    washTwo: "rgba(75, 94, 86, 0.7)",
    ambientFilter: "grayscale(.2) sepia(.09) contrast(.73) saturate(.52)",
  },
  {
    src: "/scenes/cloud-temple.webp",
    name: "雲寺天門",
    code: "YUNSI",
    time: "06:18",
    alt: "日出雲海之上、石階盡頭的高山古寺",
    quote: "雲深不知處",
    statement: "石階穿過雲海，\n抵達日出的地方。",
    accent: "#9a7653",
    washOne: "rgba(89, 101, 126, 0.62)",
    washTwo: "rgba(123, 91, 58, 0.7)",
    ambientFilter: "grayscale(.26) sepia(.12) contrast(.76) saturate(.58)",
  },
  {
    src: "/scenes/volcanic-island.webp",
    name: "火島暮潮",
    code: "HUODAO",
    time: "18:56",
    alt: "餘火映照海潮與黑色岩岸的潑墨火山島",
    quote: "燼火映滄海",
    statement: "山腹仍有微光，\n海替它收住餘燼。",
    accent: "#c24d30",
    washOne: "rgba(178, 57, 35, 0.68)",
    washTwo: "rgba(24, 49, 52, 0.84)",
    ambientFilter: "grayscale(.22) sepia(.08) contrast(.84) brightness(.78) saturate(.66)",
  },
];

const hero = document.querySelector(".hero");
const stage = document.querySelector(".hero__stage");
const phoneScreen = document.querySelector("#phone-screen");
const deviceWrap = document.querySelector("#device-wrap");
const phone = document.querySelector("#phone");
const captureCard = document.querySelector("#capture-card");
const captureImage = document.querySelector("#capture-image");
const flash = document.querySelector("#shutter-flash");
const vignette = document.querySelector(".shutter-vignette");
const cameraUi = document.querySelector(".camera-ui");
const focusMark = document.querySelector(".focus-mark");
const heroCopy = document.querySelector(".hero-copy");
const captureMeta = document.querySelector(".capture-meta");
const cardCaption = document.querySelector(".capture-card figcaption");
const screenAfterCopy = document.querySelector(".screen-after__copy");
const screenAfterIndex = document.querySelector(".screen-after__index");
const screenAfterImage = document.querySelector(".screen-after__image");
const screenAfterQuote = document.querySelector(".screen-after__copy strong");
const screenAfterFrame = document.querySelector(".screen-after__index strong");
const ambientLandscape = document.querySelector(".ambient-landscape");
const inkWashes = gsap.utils.toArray(".ink-wash");
const progressLine = document.querySelector(".scroll-cue__track i");
const progressCount = document.querySelector(".scroll-cue__count");
const sceneNav = document.querySelector(".scene-nav");
const sceneIndex = document.querySelector("#scene-index");
const sceneName = document.querySelector("#scene-name");
const sceneTabs = gsap.utils.toArray(".scene-tab");
const sceneDirectionButtons = gsap.utils.toArray("[data-scene-direction]");
const captureMetaCopy = document.querySelector(".capture-meta strong");
const cardCaptionParts = gsap.utils.toArray(".capture-card figcaption span");
const modeButtons = gsap.utils.toArray("[data-mode]");
const loopTrack = document.querySelector("#loop-track");
const loopCopy = document.querySelector(".loop-copy");
const loopIndex = document.querySelector("#loop-index");
const loopCode = document.querySelector("#loop-code");
const loopName = document.querySelector("#loop-name");
const loopQuote = document.querySelector("#loop-quote");
const loopStatement = document.querySelector("#loop-statement");

let timeline;
let resizeFrame;
let sceneTransition;
let lenis;
let lenisTicker;
let loopCards = [];
let loopStep = 1;
let loopCycleWidth = 1;
let loopBaseX = 0;
let loopStartIndex = 0;
let loopRenderedIndex = -1;
let loopXSetter;
let isInitialized = false;
let currentMode = "loop";
let activeSceneIndex = 0;
let sceneSwitchToken = 0;
const imageCache = new Map([[SCENES[0].src, Promise.resolve()]]);

const clamp = (min, value, max) => Math.min(Math.max(value, min), max);
const modulo = (value, length) => ((value % length) + length) % length;

function buildLoopTrack() {
  const fragment = document.createDocumentFragment();

  for (let cycle = 0; cycle < 3; cycle += 1) {
    SCENES.forEach((scene, index) => {
      const card = document.createElement("figure");
      const image = document.createElement("img");
      const caption = document.createElement("figcaption");
      const number = document.createElement("span");
      const name = document.createElement("strong");

      card.className = "loop-card";
      card.dataset.scene = String(index);
      card.setAttribute("aria-hidden", "true");

      image.src = scene.src;
      image.alt = "";
      image.decoding = "async";
      image.loading = cycle === 1 ? "eager" : "lazy";
      image.draggable = false;

      number.textContent = String(index + 1).padStart(2, "0");
      name.textContent = scene.name;
      caption.append(number, name);
      card.append(image, caption);
      fragment.append(card);
    });
  }

  loopTrack.replaceChildren(fragment);
  loopCards = gsap.utils.toArray(".loop-card");
  loopXSetter = gsap.quickSetter(loopTrack, "x", "px");
}

function measureLoopLayout() {
  if (loopCards.length < 2) return;

  gsap.set(loopTrack, { yPercent: -50 });
  loopStep = loopCards[1].offsetLeft - loopCards[0].offsetLeft;
  loopCycleWidth = loopStep * SCENES.length;
  loopBaseX = (window.innerWidth - loopCards[0].offsetWidth) / 2
    - loopCycleWidth
    - loopStartIndex * loopStep;
}

function updateLoopCopy(scene, index, animate = true) {
  loopIndex.textContent = `${String(index + 1).padStart(2, "0")} / ${String(SCENES.length).padStart(2, "0")}`;
  loopCode.textContent = `${scene.code} · ${scene.time}`;
  loopName.textContent = scene.name;
  loopQuote.textContent = scene.quote;
  loopStatement.innerHTML = scene.statement.replace("\n", "<br />");

  if (!animate) return;

  gsap.fromTo(
    [loopName, loopQuote, loopStatement],
    { opacity: 0.18, y: 7 },
    { opacity: 1, y: 0, duration: 0.34, stagger: 0.025, ease: "power2.out", overwrite: true },
  );
}

function setLoopScene(index, animate = true) {
  const normalizedIndex = modulo(index, SCENES.length);
  if (normalizedIndex === loopRenderedIndex && animate) return;

  const scene = SCENES[normalizedIndex];
  activeSceneIndex = normalizedIndex;
  loopRenderedIndex = normalizedIndex;
  updateSceneContent(scene, normalizedIndex);
  updateLoopCopy(scene, normalizedIndex, animate);

  loopCards.forEach((card) => {
    card.classList.toggle("is-active", Number(card.dataset.scene) === normalizedIndex);
  });

  if (animate) {
    gsap.fromTo(
      captureImage,
      { opacity: 0.42, filter: "blur(3px) saturate(.82)" },
      { opacity: 1, filter: "blur(0px) saturate(1)", duration: 0.38, ease: "power2.out", overwrite: true },
    );
  }
}

function renderLoop(scroll = 0) {
  if (currentMode !== "loop" || !lenis || !loopXSetter) return;

  const limit = Math.max(1, lenis.limit);
  const phase = (scroll / limit) * loopCycleWidth;
  const scenePosition = loopStartIndex + phase / loopStep;

  loopXSetter(loopBaseX - phase);
  setLoopScene(Math.round(scenePosition));
}

function scrollLoopToScene(requestedIndex) {
  if (!lenis || currentMode !== "loop") return;

  const targetIndex = modulo(requestedIndex, SCENES.length);
  const limit = Math.max(1, lenis.limit);
  const currentPosition = loopStartIndex + (lenis.scroll / limit) * SCENES.length;
  let delta = targetIndex - modulo(currentPosition, SCENES.length);

  if (delta > SCENES.length / 2) delta -= SCENES.length;
  if (delta < -SCENES.length / 2) delta += SCENES.length;

  const targetPosition = currentPosition + delta;
  const targetScroll = ((targetPosition - loopStartIndex) / SCENES.length) * limit;

  lenis.scrollTo(targetScroll, {
    duration: 0.9,
    easing: (value) => 1 - Math.pow(1 - value, 4),
  });
}

function destroyLenis() {
  if (lenisTicker) gsap.ticker.remove(lenisTicker);
  lenis?.destroy();
  lenis = undefined;
  lenisTicker = undefined;
}

function createLenis({ infinite }) {
  destroyLenis();

  lenis = new Lenis({
    autoRaf: false,
    infinite,
    lerp: 0.085,
    smoothWheel: true,
    syncTouch: infinite,
    syncTouchLerp: 0.08,
    touchInertiaExponent: 1.65,
    wheelMultiplier: infinite ? 0.82 : 0.92,
    touchMultiplier: 0.9,
    gestureOrientation: "vertical",
    orientation: "vertical",
    anchors: true,
    overscroll: !infinite,
  });

  lenis.on("scroll", (event) => {
    ScrollTrigger.update();
    if (currentMode === "loop") renderLoop(event.scroll);
  });

  lenisTicker = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(lenisTicker);
  gsap.ticker.lagSmoothing(0);
}

function preloadScene(scene) {
  if (imageCache.has(scene.src)) return imageCache.get(scene.src);

  const loadPromise = new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = resolve;
    image.onerror = reject;
    image.src = scene.src;
  });

  imageCache.set(scene.src, loadPromise);
  return loadPromise;
}

function updateSceneContent(scene, index) {
  const frame = String(index + 1).padStart(3, "0");

  captureImage.src = scene.src;
  captureImage.alt = scene.alt;
  screenAfterImage.style.backgroundImage = `url("${scene.src}")`;
  ambientLandscape.style.backgroundImage = `linear-gradient(90deg, rgba(232, 224, 209, 0.95) 0 33%, rgba(232, 224, 209, 0.48) 57%, rgba(232, 224, 209, 0.78) 100%), url("${scene.src}")`;
  ambientLandscape.style.filter = scene.ambientFilter;

  document.documentElement.style.setProperty("--persimmon", scene.accent);
  document.documentElement.style.setProperty("--wash-one", scene.washOne);
  document.documentElement.style.setProperty("--wash-two", scene.washTwo);

  screenAfterQuote.textContent = scene.quote;
  screenAfterFrame.textContent = frame;
  captureMetaCopy.innerHTML = scene.statement.replace("\n", "<br />");
  cardCaptionParts[0].textContent = `${scene.code} · ${scene.time}`;
  cardCaptionParts[1].textContent = `FRAME ${frame}`;
  sceneIndex.textContent = `${String(index + 1).padStart(2, "0")} / ${String(SCENES.length).padStart(2, "0")}`;
  sceneName.textContent = scene.name;
  document.title = `${scene.name}｜一瞬入山水`;

  sceneTabs.forEach((tab, tabIndex) => {
    const isActive = tabIndex === index;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });
}

async function changeScene(requestedIndex) {
  const nextIndex = (requestedIndex + SCENES.length) % SCENES.length;
  if (nextIndex === activeSceneIndex) return;

  const token = ++sceneSwitchToken;
  const nextScene = SCENES[nextIndex];
  sceneNav.classList.add("is-loading");

  try {
    await preloadScene(nextScene);
  } catch {
    if (token === sceneSwitchToken) sceneNav.classList.remove("is-loading");
    return;
  }

  if (token !== sceneSwitchToken) return;

  const ambientOpacity = Number.parseFloat(getComputedStyle(ambientLandscape).opacity) || 0.24;
  sceneTransition?.kill();

  sceneTransition = gsap.timeline({
    onComplete: () => {
      sceneNav.classList.remove("is-loading");
      const previous = (activeSceneIndex - 1 + SCENES.length) % SCENES.length;
      const next = (activeSceneIndex + 1) % SCENES.length;
      window.requestIdleCallback?.(() => {
        preloadScene(SCENES[previous]).catch(() => {});
        preloadScene(SCENES[next]).catch(() => {});
      });
    },
  })
    .to([captureImage, screenAfterImage], {
      opacity: 0,
      duration: 0.16,
      ease: "power2.in",
    })
    .to(ambientLandscape, {
      opacity: 0,
      duration: 0.16,
      ease: "power2.in",
    }, 0)
    .add(() => {
      activeSceneIndex = nextIndex;
      updateSceneContent(nextScene, nextIndex);
    })
    .to([captureImage, screenAfterImage], {
      opacity: 1,
      duration: 0.32,
      ease: "power2.out",
    })
    .to(ambientLandscape, {
      opacity: ambientOpacity,
      duration: 0.32,
      ease: "power2.out",
    }, "<");
}

function setupSceneNavigator() {
  sceneTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = Number(tab.dataset.scene);
      if (currentMode === "loop") scrollLoopToScene(target);
      else changeScene(target);
    });
  });

  sceneDirectionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = activeSceneIndex + Number(button.dataset.sceneDirection);
      if (currentMode === "loop") scrollLoopToScene(target);
      else changeScene(target);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName)) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    const target = activeSceneIndex + (event.key === "ArrowRight" ? 1 : -1);
    if (currentMode === "loop") scrollLoopToScene(target);
    else changeScene(target);
  });

  updateSceneContent(SCENES[0], 0);
  window.requestIdleCallback?.(() => preloadScene(SCENES[1]).catch(() => {}));
}

function measureLayout() {
  const stageRect = stage.getBoundingClientRect();
  const screenRect = phoneScreen.getBoundingClientRect();
  const isSmall = window.innerWidth <= 720;

  const targetWidth = isSmall
    ? clamp(126, window.innerWidth * 0.34, 165)
    : clamp(178, window.innerWidth * 0.17, 254);
  const targetHeight = targetWidth * (screenRect.height / screenRect.width);
  const side = isSmall ? 20 : clamp(34, window.innerWidth * 0.055, 96);
  const bottom = isSmall ? 24 : clamp(36, window.innerHeight * 0.055, 72);

  return {
    start: {
      x: screenRect.left - stageRect.left,
      y: screenRect.top - stageRect.top,
      width: screenRect.width,
      height: screenRect.height,
      radius: parseFloat(getComputedStyle(phoneScreen).borderTopLeftRadius),
    },
    target: {
      x: side,
      y: stageRect.height - targetHeight - bottom,
      width: targetWidth,
      height: targetHeight,
      radius: isSmall ? 3 : 4,
    },
    deviceShift: isSmall ? window.innerWidth * 0.08 : window.innerWidth * 0.11,
  };
}

function setInitialState(layout) {
  gsap.set(captureCard, {
    x: layout.start.x,
    y: layout.start.y,
    width: layout.start.width,
    height: layout.start.height,
    borderRadius: layout.start.radius,
    borderWidth: 0,
    borderColor: "rgba(255,255,255,0)",
    rotation: 0,
    boxShadow: "0 0 0 rgba(18,20,18,0)",
  });

  gsap.set([captureMeta, cardCaption], { opacity: 0 });
  gsap.set([screenAfterCopy, screenAfterIndex], { opacity: 0 });
  gsap.set(flash, { opacity: 0 });
  gsap.set(vignette, { opacity: 0 });
}

function buildTimeline() {
  if (timeline) {
    timeline.scrollTrigger.kill();
    timeline.kill();
  }

  gsap.set(
    [deviceWrap, phone, captureImage, heroCopy, cameraUi, ...inkWashes],
    { clearProps: "transform,opacity,filter" },
  );
  gsap.set(ambientLandscape, { clearProps: "transform,opacity" });
  gsap.set(progressLine, { clearProps: "transform" });

  const layout = measureLayout();
  setInitialState(layout);
  const isSmall = window.innerWidth <= 720;

  timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.75,
      invalidateOnRefresh: true,
      onUpdate: ({ progress }) => {
        progressCount.textContent = String(Math.min(3, Math.floor(progress * 3) + 1)).padStart(2, "0");
      },
    },
  });

  timeline
    .to(progressLine, {
      xPercent: isSmall ? 0 : 100,
      yPercent: isSmall ? 100 : 0,
      duration: 1,
    }, 0)
    .to(captureImage, {
      scale: 1.055,
      filter: "saturate(1.06) contrast(1.02)",
      duration: 0.18,
      ease: "sine.inOut",
    }, 0)
    .to(focusMark, {
      scale: 0.82,
      opacity: 0.95,
      duration: 0.13,
      ease: "power2.out",
    }, 0.06)
    .to(focusMark, {
      scale: 1,
      opacity: 0.55,
      duration: 0.07,
      ease: "power2.in",
    }, 0.19)
    .to(flash, {
      opacity: 0.88,
      duration: 0.028,
      ease: "power4.out",
    }, 0.245)
    .to(vignette, {
      opacity: 0.45,
      duration: 0.028,
    }, 0.245)
    .to(phone, {
      scale: 0.985,
      duration: 0.028,
      ease: "power4.out",
    }, 0.245)
    .to(flash, {
      opacity: 0,
      duration: 0.075,
      ease: "power2.in",
    }, 0.273)
    .to(vignette, {
      opacity: 0,
      duration: 0.075,
    }, 0.273)
    .to(phone, {
      scale: 1,
      duration: 0.075,
      ease: "back.out(2)",
    }, 0.273)
    .to(heroCopy, {
      opacity: 0,
      y: -24,
      duration: 0.16,
      ease: "power2.in",
    }, 0.27)
    .to(cameraUi, {
      opacity: 0,
      duration: 0.16,
      ease: "power2.in",
    }, 0.29)
    .to(captureCard, {
      x: layout.target.x,
      y: layout.target.y,
      width: layout.target.width,
      height: layout.target.height,
      borderRadius: layout.target.radius,
      borderWidth: 3,
      borderColor: "#ffffff",
      rotation: isSmall ? -3.5 : -4.25,
      boxShadow: "0 24px 60px rgba(20, 24, 22, 0.32)",
      duration: 0.43,
      ease: "power3.inOut",
    }, 0.315)
    .to(captureImage, {
      scale: 1,
      filter: "saturate(0.96) contrast(1.03)",
      duration: 0.35,
      ease: "power2.inOut",
    }, 0.34)
    .to(deviceWrap, {
      x: layout.deviceShift,
      rotationY: isSmall ? -4 : -7,
      rotationZ: isSmall ? 0.4 : 0.8,
      scale: isSmall ? 0.9 : 0.93,
      duration: 0.42,
      ease: "power3.inOut",
    }, 0.34)
    .to(ambientLandscape, {
      scale: 1,
      opacity: 0.42,
      duration: 0.5,
      ease: "power2.inOut",
    }, 0.33)
    .to(inkWashes[0], {
      scale: 1.12,
      rotation: -8,
      opacity: 0.38,
      duration: 0.48,
      ease: "power2.out",
    }, 0.34)
    .to(inkWashes[1], {
      scale: 1.2,
      rotation: 4,
      opacity: 0.32,
      duration: 0.48,
      ease: "power2.out",
    }, 0.36)
    .to([screenAfterCopy, screenAfterIndex], {
      opacity: 1,
      duration: 0.2,
      ease: "power2.out",
      stagger: 0.025,
    }, 0.52)
    .to(cardCaption, {
      opacity: 1,
      duration: 0.14,
      ease: "power2.out",
    }, 0.64)
    .to(captureMeta, {
      opacity: 1,
      y: 0,
      duration: 0.2,
      ease: "power2.out",
    }, 0.68)
    .to({}, { duration: 0.12 });
}

function killCaptureTimeline() {
  if (!timeline) return;
  timeline.scrollTrigger?.kill();
  timeline.kill();
  timeline = undefined;
}

function setReducedCaptureState() {
  const layout = measureLayout();
  setInitialState(layout);
  gsap.set(captureCard, {
    x: layout.target.x,
    y: layout.target.y,
    width: layout.target.width,
    height: layout.target.height,
    borderRadius: layout.target.radius,
    borderWidth: 3,
    borderColor: "#fff",
    rotation: -3,
    boxShadow: "0 24px 60px rgba(20, 24, 22, 0.28)",
  });
  gsap.set(deviceWrap, { x: layout.deviceShift, scale: 0.92 });
  gsap.set(heroCopy, { opacity: 0 });
  gsap.set(cameraUi, { opacity: 0 });
  gsap.set([captureMeta, cardCaption, screenAfterCopy, screenAfterIndex], { opacity: 1 });
  hero.style.height = "100svh";
}

function prepareLoopVisual() {
  hero.style.removeProperty("height");
  gsap.set(
    [deviceWrap, phone, captureImage, heroCopy, cameraUi, ...inkWashes],
    { clearProps: "transform,opacity,filter" },
  );
  gsap.set(ambientLandscape, { clearProps: "transform,opacity" });

  const layout = measureLayout();
  setInitialState(layout);
  gsap.set(captureImage, { opacity: 1, scale: 1, filter: "none" });
  gsap.set(deviceWrap, { clearProps: "transform" });
  gsap.set(phone, { clearProps: "transform" });

  loopStartIndex = activeSceneIndex;
  loopRenderedIndex = -1;
  measureLoopLayout();
  setLoopScene(activeSceneIndex, false);
  renderLoop(0);
}

function updateModeButtons() {
  modeButtons.forEach((button) => {
    const isActive = button.dataset.mode === currentMode;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
    button.tabIndex = isActive ? 0 : -1;
  });
}

function setMode(nextMode, { initial = false } = {}) {
  if (!initial && nextMode === currentMode) return;

  sceneTransition?.kill();
  killCaptureTimeline();
  destroyLenis();
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });

  currentMode = nextMode;
  document.body.classList.toggle("is-loop-mode", currentMode === "loop");
  updateModeButtons();

  if (currentMode === "loop") {
    createLenis({ infinite: true });
    lenis.scrollTo(0, { immediate: true, force: true });

    window.requestAnimationFrame(() => {
      lenis?.resize();
      prepareLoopVisual();
    });
    return;
  }

  createLenis({ infinite: false });
  lenis.scrollTo(0, { immediate: true, force: true });

  window.requestAnimationFrame(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReducedCaptureState();
    } else {
      hero.style.removeProperty("height");
      buildTimeline();
      ScrollTrigger.refresh();
    }
  });
}

function setupModeSwitch() {
  modeButtons.forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  });
}

function init() {
  document.documentElement.classList.add("is-ready");
  history.scrollRestoration = "manual";
  isInitialized = true;
  buildLoopTrack();
  setupModeSwitch();
  setMode("loop", { initial: true });
}

setupSceneNavigator();

window.addEventListener("load", init, { once: true });

window.addEventListener("resize", () => {
  window.clearTimeout(resizeFrame);
  resizeFrame = window.setTimeout(() => {
    if (!isInitialized) return;

    lenis?.resize();
    if (currentMode === "loop") {
      const currentScroll = lenis?.scroll ?? 0;
      measureLoopLayout();
      prepareLoopVisual();
      renderLoop(currentScroll);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReducedCaptureState();
    } else {
      buildTimeline();
      ScrollTrigger.refresh();
    }
  }, 180);
});

window.addEventListener("beforeunload", () => {
  killCaptureTimeline();
  destroyLenis();
}, { once: true });
