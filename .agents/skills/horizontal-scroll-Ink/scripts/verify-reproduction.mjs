#!/usr/bin/env node

import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log([
    'Usage:',
    '  node verify-reproduction.mjs [project-root] [--structural|--exact]',
    '',
    '  --structural  Check structure, behavior markers, dependencies, and canonical assets.',
    '  --exact       Also require canonical source-file hashes.',
    '',
    'The current working directory is used when project-root is omitted.',
  ].join('\n'));
  process.exit(0);
}

const allowedFlags = new Set(['--structural', '--exact']);
const unknownFlags = args.filter((arg) => arg.startsWith('-') && !allowedFlags.has(arg));
if (unknownFlags.length > 0) {
  console.error('Unknown flag(s): ' + unknownFlags.join(', '));
  process.exit(2);
}

const exact = args.includes('--exact');
const positional = args.filter((arg) => !arg.startsWith('-'));
const projectRoot = resolve(positional[0] || process.cwd());
const failures = [];
let passCount = 0;

function check(condition, label, detail = '') {
  if (condition) {
    passCount += 1;
    console.log('PASS  ' + label);
    return;
  }
  failures.push({ label, detail });
  console.error('FAIL  ' + label + (detail ? ' — ' + detail : ''));
}

function fullPath(relative) {
  return join(projectRoot, ...relative.split('/'));
}

function read(relative) {
  const pathname = fullPath(relative);
  return existsSync(pathname) ? readFileSync(pathname) : null;
}

function readText(relative) {
  const buffer = read(relative);
  return buffer ? buffer.toString('utf8') : '';
}

function hash(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

function count(text, pattern) {
  return [...text.matchAll(pattern)].length;
}

function escapeRegExp(value) {
  return value.replace(/[|\\{}()[\]^$+*?.-]/g, '\\$&');
}

function checkLiterals(text, values, group) {
  for (const value of values) {
    check(text.includes(value), group + ': ' + value, 'missing literal');
  }
}

function imageDimensions(buffer, type) {
  if (type === 'png') {
    if (
      buffer.length < 24
      || buffer.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a'
    ) return null;
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }

  if (
    buffer.length < 30
    || buffer.subarray(0, 4).toString('ascii') !== 'RIFF'
    || buffer.subarray(8, 12).toString('ascii') !== 'WEBP'
  ) return null;

  let offset = 12;
  while (offset + 8 <= buffer.length) {
    const chunkType = buffer.subarray(offset, offset + 4).toString('ascii');
    const chunkSize = buffer.readUInt32LE(offset + 4);
    const data = offset + 8;

    if (chunkType === 'VP8X' && data + 10 <= buffer.length) {
      return {
        width: buffer.readUIntLE(data + 4, 3) + 1,
        height: buffer.readUIntLE(data + 7, 3) + 1,
      };
    }

    if (chunkType === 'VP8 ' && data + 10 <= buffer.length) {
      if (buffer.subarray(data + 3, data + 6).toString('hex') !== '9d012a') return null;
      return {
        width: buffer.readUInt16LE(data + 6) & 0x3fff,
        height: buffer.readUInt16LE(data + 8) & 0x3fff,
      };
    }

    if (chunkType === 'VP8L' && data + 5 <= buffer.length && buffer[data] === 0x2f) {
      const bits = buffer.readUInt32LE(data + 1);
      return {
        width: (bits & 0x3fff) + 1,
        height: ((bits >>> 14) & 0x3fff) + 1,
      };
    }

    offset = data + chunkSize + (chunkSize % 2);
  }

  return null;
}

const sourceFiles = {
  'index.html': [9175, 'd4fca18c7ec5f3b4b2208b2abe5892192aac32db6f2f84f80ec0b2d41ea9f1c1'],
  'package.json': [328, '6a01c3b42f830d182cfeb51b1635ddf669558042d2a744eb7165d36270afe358'],
  'package-lock.json': [37809, 'aa156781a59c4a7e74a19a5dbf3098ea0aaa7e9802b6832bee31b4d86e18e81f'],
  'src/main.js': [27010, '269663f5c27d9113599ca93e3f45c7e1dfd5ad44863d7242d7c07f6b50e921ba'],
  'src/styles.css': [27918, '3225daf9772fb64903f0af125e29ce1aeb45070a3bf96399288da27ec080c7fa'],
};

const assets = [
  ['public/ink-landscape.webp', 254898, 941, 1672, '8aa61a279653c813fa9650924db733812613356c88915bccf54cd1890f6543f6'],
  ['public/scenes/bamboo-rain.webp', 412642, 852, 1846, '2c6d22ec810b8eee91e27b9770231b3870b733e8d76dd540e39cade6edbd80e1'],
  ['public/scenes/cloud-temple.webp', 253788, 853, 1844, '9c5392fb42c6921f5f3cf53de37079e32aa102266bfec06c1f61ce320beaa667'],
  ['public/scenes/desert-oasis.webp', 239336, 852, 1846, '502e7b6a9853df520aadf026ed8edf05ba8d223781a60f69e45d293e7a895f55'],
  ['public/scenes/lotus-marsh.webp', 191096, 853, 1844, '1678727f8cdc2110ba7f715b8c06ab1c7189f43689376b6cccec35e65198e569'],
  ['public/scenes/maple-gorge.webp', 275076, 852, 1846, '9c95164b5380d01b854d39611151c3e3846f46a5b6b7b3314f84b5627a2f376a'],
  ['public/scenes/moon-waterfall.webp', 289424, 853, 1844, 'e31c3bbad0d23fbc6c3dc557716b9560d024384e775eab650e81d6881967ed05'],
  ['public/scenes/ocean-cliff.webp', 280836, 853, 1844, '76e7950b416192bcd91d37017bce714a57f7f417ce169f3713ec482ce1c93784'],
  ['public/scenes/rain-terraces.webp', 293586, 852, 1846, 'b1c143fd9ee224b18f14ad177ee1706b2584bff9afd086413487c963ded01e2f'],
  ['public/scenes/snow-ridge.webp', 270884, 853, 1844, '4d20caf6e8fb258231445e10a60fc629fc5032062ab6b016edba393fddbda5d3'],
  ['public/scenes/volcanic-island.webp', 237522, 853, 1844, '1cb4b628a309f155895af632e78c5b2eed243775e017ae33498381d371223c3f'],
  ['source-assets/ink-landscape.png', 2752245, 941, 1672, '63ee481f4c0e4623508c5093d2ea5c0be090e37fe7a567913b0b39d4d2c1ea38'],
  ['source-assets/scenes/bamboo-rain.png', 3213859, 852, 1846, 'a168a1685c1d2a4db0ab873ace95812df8951fc90dba2404ff363111de364a8c'],
  ['source-assets/scenes/cloud-temple.png', 2729399, 853, 1844, '0c46767ca6cb6b92704c0ccead1b98a71701ba486ec6b33e0f24f53e4649baa8'],
  ['source-assets/scenes/desert-oasis.png', 2665493, 852, 1846, 'b940f3a7fdffb54c230b3d25851c8def19d81157bb0c5e4c1312ccf2e871a467'],
  ['source-assets/scenes/lotus-marsh.png', 2456750, 853, 1844, '4e476967553e5171b44bf7d69e9de896829aecccd3ec3213b16a85755d2ac4a7'],
  ['source-assets/scenes/maple-gorge.png', 2729593, 852, 1846, 'c9021b3dd77023647a3f6b70137ff10b9a7cac612d02f2fabec97ea58fb3652d'],
  ['source-assets/scenes/moon-waterfall.png', 2876888, 853, 1844, '720f6661ff9d0a17ccd59c988b8d597374eafe0d89c025da1df0dc4c8e206eae'],
  ['source-assets/scenes/ocean-cliff.png', 2827217, 853, 1844, '511d3e8b8143cadcfeb86c047e54d390fccd71512d339e2aeda8cb0113aa7d0e'],
  ['source-assets/scenes/rain-terraces.png', 2787413, 852, 1846, '7440045dece671fc6bd3d8bbd5d38d5ab30c141de975de5aac406bc833e7af0e'],
  ['source-assets/scenes/snow-ridge.png', 2798091, 853, 1844, '7ee8dfba65cc92c4bc4d033f591165dfcbfd3f91cf7eeaa8cedf614e1e958bdb'],
  ['source-assets/scenes/volcanic-island.png', 2643432, 853, 1844, 'fcc7712df1591e52676863e86c9c68eabb748d1ae8b88f7904660a51f2c289f8'],
];

const scenes = [
  ['/ink-landscape.webp', '湖山晨光', 'HUSHAN', '06:42', '山色有無中', '光落下的地方，\\n就是山水。', '#b8492e'],
  ['/scenes/snow-ridge.webp', '雪嶺無聲', 'XUELING', '05:58', '雪盡見青山', '萬籟收進雪裡，\\n只剩一線天光。', '#6d7f93'],
  ['/scenes/bamboo-rain.webp', '竹雨清響', 'ZHUYU', '15:16', '雨入竹聲深', '雨沿著竹影，\\n落成一片靜。', '#536b58'],
  ['/scenes/desert-oasis.webp', '沙海孤光', 'SHAHAI', '17:43', '大漠起微瀾', '風把沙寫成浪，\\n遠方仍有水光。', '#a56f38'],
  ['/scenes/ocean-cliff.webp', '海崖聽潮', 'HAIYA', '16:08', '潮生萬壑間', '浪在崖下碎開，\\n化作一場白墨。', '#315d63'],
  ['/scenes/maple-gorge.webp', '楓谷晚照', 'FENGGU', '09:21', '霜葉照秋水', '秋色沿著溪谷，\\n慢慢燃向遠山。', '#ad4d30'],
  ['/scenes/moon-waterfall.webp', '月瀑寒聲', 'YUEPU', '23:47', '明月照飛泉', '月光越過山脊，\\n落進三疊飛泉。', '#66739a'],
  ['/scenes/rain-terraces.webp', '春畦新雨', 'CHUNQI', '07:12', '新雨滿春畦', '每一道水田，\\n都盛著清晨。', '#647655'],
  ['/scenes/lotus-marsh.webp', '蓮池初曉', 'LIANCHI', '05:31', '荷香渡水來', '晨霧尚未離開，\\n蓮已向光而開。', '#ad6e69'],
  ['/scenes/cloud-temple.webp', '雲寺天門', 'YUNSI', '06:18', '雲深不知處', '石階穿過雲海，\\n抵達日出的地方。', '#9a7653'],
  ['/scenes/volcanic-island.webp', '火島暮潮', 'HUODAO', '18:56', '燼火映滄海', '山腹仍有微光，\\n海替它收住餘燼。', '#c24d30'],
];

console.log('墨境無涯復刻驗證');
console.log('Project: ' + projectRoot);
console.log('Mode: ' + (exact ? 'exact source parity' : 'structural + canonical asset parity'));
console.log('');

for (const relative of Object.keys(sourceFiles)) {
  check(existsSync(fullPath(relative)), 'required source exists: ' + relative);
}

const html = readText('index.html');
const main = readText('src/main.js');
const css = readText('src/styles.css');

checkLiterals(html, [
  '<html lang="zh-Hant">',
  '<body class="is-loop-mode">',
  '<section class="hero" id="hero"',
  'content="一個以潑墨山水為題的捲動式 iPhone 快門 Hero 體驗。"',
  '<title>一瞬入山水</title>',
  'MÒ GUĀNG',
  'VISUAL STUDY',
  'data-mode="capture"',
  'data-mode="loop"',
  'SCENE ARCHIVE',
  '11 STUDIES',
  '一瞬',
  '入山水',
  'MOUSE WHEEL',
  'SCROLL TO CAPTURE',
  '請將裝置轉為直向瀏覽',
  '<script type="module" src="/src/main.js"></script>',
], 'HTML invariant');

const requiredIds = [
  'hero', 'scene-total', 'scene-index', 'scene-name',
  'loop-track', 'loop-index', 'loop-code', 'loop-name', 'loop-quote', 'loop-statement',
  'device-wrap', 'phone', 'phone-screen', 'capture-card', 'capture-image', 'shutter-flash',
];
for (const id of requiredIds) {
  const idPattern = new RegExp('id=["\\\']' + escapeRegExp(id) + '["\\\']', 'g');
  const found = count(html, idPattern);
  check(found === 1, 'unique required id: ' + id, 'found ' + found);
}
check(count(html, /class="scene-tab(?: is-active)?"/g) === 11, 'HTML has exactly 11 scene tabs');
for (let index = 0; index < 11; index += 1) {
  check(html.includes('data-scene="' + index + '"'), 'scene tab index exists: ' + index);
}
check(count(html, /aria-live="polite"/g) >= 2, 'HTML has both polite live regions');
check(html.includes('role="status"'), 'orientation note exposes status role');

checkLiterals(main, [
  'import gsap from "gsap";',
  'import ScrollTrigger from "gsap/ScrollTrigger";',
  'import Lenis from "lenis";',
  'import "lenis/dist/lenis.css";',
  'import "./styles.css";',
  'gsap.registerPlugin(ScrollTrigger);',
  'for (let cycle = 0; cycle < 3; cycle += 1)',
  'loopTrack.replaceChildren(fragment);',
  'gsap.quickSetter(loopTrack, "x", "px")',
  'loopCards[1].offsetLeft - loopCards[0].offsetLeft',
  'loopCycleWidth = loopStep * SCENES.length',
  'const phase = (scroll / limit) * loopCycleWidth',
  'setLoopScene(Math.round(scenePosition));',
  'autoRaf: false',
  'lerp: 0.085',
  'syncTouchLerp: 0.08',
  'touchInertiaExponent: 1.65',
  'wheelMultiplier: infinite ? 0.82 : 0.92',
  'lenis?.raf(time * 1000)',
  'gsap.ticker.lagSmoothing(0);',
  'const token = ++sceneSwitchToken;',
  'if (token !== sceneSwitchToken) return;',
  'borderWidth: 3',
  'scrub: 0.75',
  'setMode("loop", { initial: true });',
  'window.requestIdleCallback?.',
  '}, 180);',
  'window.addEventListener("beforeunload"',
], 'JavaScript invariant');

const functions = [
  'buildLoopTrack', 'measureLoopLayout', 'updateLoopCopy', 'setLoopScene', 'renderLoop',
  'scrollLoopToScene', 'destroyLenis', 'createLenis', 'preloadScene', 'updateSceneContent',
  'changeScene', 'setupSceneNavigator', 'measureLayout', 'setInitialState', 'buildTimeline',
  'killCaptureTimeline', 'setReducedCaptureState', 'prepareLoopVisual', 'updateModeButtons',
  'setMode', 'setupModeSwitch', 'init',
];
for (const name of functions) {
  check(main.includes('function ' + name + '('), 'function exists: ' + name);
}

const sceneSourceCount = count(main, /\bsrc:\s*"\/(?:scenes\/)?[^"]+\.webp"/g);
check(sceneSourceCount === 11, 'SCENES has exactly 11 WebP sources', 'found ' + sceneSourceCount);
for (let index = 0; index < scenes.length; index += 1) {
  const [src, name, code, time, quote, statement, accent] = scenes[index];
  const missing = [src, name, code, time, quote, statement, accent].filter((value) => !main.includes(value));
  check(missing.length === 0, 'scene complete: ' + String(index + 1).padStart(2, '0') + ' ' + name, missing.join(', '));
}

checkLiterals(css, [
  '--paper: #e8e0d1;',
  '--ink: #181b19;',
  '--persimmon: #b8492e;',
  '--teal: #254c4a;',
  '--wash-one: rgba(37, 76, 74, 0.7);',
  '--wash-two: rgba(43, 45, 42, 0.82);',
  'min-width: 320px;',
  'height: 300svh;',
  'min-height: 1800px;',
  '.is-loop-mode .hero',
  'height: 500svh;',
  'min-height: 3000px;',
  'position: sticky;',
  'height: 100svh;',
  'min-height: 620px;',
  'isolation: isolate;',
  'feTurbulence',
  'aspect-ratio: 393 / 852;',
  'height: min(81svh, 838px);',
  'height: min(79svh, 818px);',
  '--loop-card-width: clamp(142px, 11.6vw, 190px);',
  '--loop-gap: clamp(36px, 4.3vw, 70px);',
  'aspect-ratio: 9 / 16;',
  'object-fit: cover;',
  'border: 0 solid #fff;',
  '@media (max-width: 1050px)',
  '@media (max-width: 720px)',
  'height: min(72svh, 660px);',
  '@media (max-height: 560px) and (orientation: landscape)',
  '@media (prefers-reduced-motion: reduce)',
], 'CSS invariant');

for (const className of [
  'ambient-landscape', 'paper-grain', 'ink-wash--one', 'ink-wash--two', 'mode-switch',
  'loop-gallery', 'loop-track', 'loop-card', 'scene-nav', 'hero-copy', 'device-wrap',
  'device-shadow', 'phone', 'phone__screen', 'phone__button--action',
  'phone__button--volume-up', 'phone__button--volume-down', 'phone__button--power',
  'dynamic-island', 'home-indicator', 'camera-ui', 'focus-mark', 'capture-card',
  'shutter-flash', 'shutter-vignette', 'capture-meta', 'scroll-cue', 'orientation-note',
]) {
  check(css.includes('.' + className), 'CSS selector exists: .' + className);
}

let packageJson;
let packageLock;
try {
  packageJson = JSON.parse(readText('package.json'));
  check(true, 'package.json is valid JSON');
} catch (error) {
  check(false, 'package.json is valid JSON', error.message);
}
try {
  packageLock = JSON.parse(readText('package-lock.json'));
  check(true, 'package-lock.json is valid JSON');
} catch (error) {
  check(false, 'package-lock.json is valid JSON', error.message);
}

if (packageJson) {
  check(packageJson.name === 'ink-shutter-hero', 'package name');
  check(packageJson.private === true, 'package is private');
  check(packageJson.version === '0.0.1', 'package version');
  check(packageJson.type === 'module', 'package type is module');
  check(packageJson.scripts?.dev === 'vite', 'dev script');
  check(packageJson.scripts?.build === 'vite build', 'build script');
  check(packageJson.scripts?.preview === 'vite preview', 'preview script');
  check(packageJson.dependencies?.gsap === '^3.13.0', 'declared GSAP range');
  check(packageJson.dependencies?.lenis === '^1.3.26', 'declared Lenis range');
  check(packageJson.devDependencies?.vite === '^7.1.3', 'declared Vite range');
}
if (packageLock) {
  check(packageLock.lockfileVersion === 3, 'lockfile version 3');
  check(packageLock.packages?.['node_modules/gsap']?.version === '3.15.0', 'locked GSAP 3.15.0');
  check(packageLock.packages?.['node_modules/lenis']?.version === '1.3.26', 'locked Lenis 1.3.26');
  check(packageLock.packages?.['node_modules/vite']?.version === '7.3.6', 'locked Vite 7.3.6');
}

for (const [relative, bytes, width, height, expectedHash] of assets) {
  const buffer = read(relative);
  if (!buffer) {
    check(false, 'canonical asset: ' + relative, 'missing');
    continue;
  }
  const type = relative.endsWith('.png') ? 'png' : 'webp';
  const actualDimensions = imageDimensions(buffer, type);
  const problems = [];
  if (buffer.length !== bytes) problems.push('bytes ' + buffer.length + ' != ' + bytes);
  if (!actualDimensions) {
    problems.push('unreadable dimensions');
  } else if (actualDimensions.width !== width || actualDimensions.height !== height) {
    problems.push(
      'dimensions ' + actualDimensions.width + 'x' + actualDimensions.height
      + ' != ' + width + 'x' + height,
    );
  }
  const actualHash = hash(buffer);
  if (actualHash !== expectedHash) problems.push('sha256 ' + actualHash + ' != ' + expectedHash);
  check(problems.length === 0, 'canonical asset: ' + relative, problems.join('; '));
}

if (exact) {
  for (const [relative, [bytes, expectedHash]] of Object.entries(sourceFiles)) {
    const buffer = read(relative);
    if (!buffer) continue;
    const problems = [];
    if (buffer.length !== bytes) problems.push('bytes ' + buffer.length + ' != ' + bytes);
    const actualHash = hash(buffer);
    if (actualHash !== expectedHash) problems.push('sha256 ' + actualHash + ' != ' + expectedHash);
    check(problems.length === 0, 'exact source: ' + relative, problems.join('; '));
  }
}

console.log('');
if (failures.length === 0) {
  console.log('RESULT  PASS — ' + passCount + ' checks passed, 0 failed.');
  console.log(exact ? 'Evidence: canonical source + asset parity.' : 'Evidence: structural + canonical asset parity.');
  process.exit(0);
}

console.error('RESULT  FAIL — ' + passCount + ' checks passed, ' + failures.length + ' failed.');
console.error('Do not claim R2 until all failures are resolved and browser verification also passes.');
process.exit(1);
