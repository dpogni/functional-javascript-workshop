// Helpers for the Tailwind exercises. These tests run in a real browser
// (the workshop's sandbox frame), so getComputedStyle gives real values.
import { buildTailwindCss, injectCss } from '../web/runner/tailwind.js';

const DEFAULT_WIDTH = 1024;
const STATE_ATTRS = ['hover', 'focus', 'focus-visible', 'active'].map((s) => `data-tw-${s}`);

function job() {
  const j = globalThis.__twJob;
  if (!j) throw new Error('Tailwind tests must run in the browser workshop (npm run dev, or npm run check).');
  return j;
}

/**
 * Compile Tailwind for the exercise's source files and put it on the page.
 * `alsoScan` stands in for other files in the project that use the component
 * (for example a parent passing className="px-8").
 */
export async function setupTailwind({ alsoScan = '' } = {}) {
  const { sources, themeCss } = job();
  const css = await buildTailwindCss({ sources: [...sources, alsoScan], themeCss, testMode: true });
  injectCss(document, css);
  // Measure end states immediately: keep transition properties (so tests can
  // check they're there) but make them take no time.
  injectCss(
    document,
    '*, ::before, ::after { transition-duration: 0s !important; transition-delay: 0s !important; animation-duration: 0s !important; animation-delay: 0s !important; }',
    'tw-test-timing'
  );
  setDark(false);
  await viewport(DEFAULT_WIDTH);
}

/** Resize the test frame (asks the workshop page that hosts it). */
export function viewport(width, height = 768) {
  if (window.innerWidth === width) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => {
      if (window.innerWidth !== width) return;
      window.removeEventListener('resize', done);
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(() => {
      window.removeEventListener('resize', done);
      resolve();
    }, 1000);
    window.addEventListener('resize', done);
    window.parent.postMessage({ source: 'workshop-runner', type: 'resize', width, height }, '*');
  });
}

export const style = (el) => getComputedStyle(el);
export const px = (value) => parseFloat(value);

/** Number of columns a grid currently has. */
export const gridColumns = (el) => style(el).gridTemplateColumns.split(' ').filter(Boolean).length;

/** Pretend the element is hovered / focused / active (see TEST_CSS in tailwind.js). */
export function setState(el, state, on = true) {
  const attr = `data-tw-${state}`;
  if (!STATE_ATTRS.includes(attr)) throw new Error(`Unknown state ${state}`);
  if (on) el.setAttribute(attr, '');
  else el.removeAttribute(attr);
}

export function setDark(on) {
  document.documentElement.classList.toggle('dark', on);
}

// ---- Expected values -------------------------------------------------------
// Measured on a separate, hidden page that has only Tailwind and the class we
// ask about, so tests compare against Tailwind's real values (e.g. the exact
// blue-600) instead of hard-coding them, and your own page's CSS can't leak in.

let probeFrame = null;
const probeCache = new Map();

async function probeDocument() {
  if (!probeFrame) {
    probeFrame = document.createElement('iframe');
    probeFrame.setAttribute('aria-hidden', 'true');
    probeFrame.style.cssText = 'position:absolute;left:-9999px;top:0;width:800px;height:600px;border:0;';
    document.body.append(probeFrame);
  }
  return probeFrame.contentDocument;
}

/**
 * The computed value `property` would have with `classes` applied.
 * expected('bg-blue-600', 'backgroundColor') → 'oklch(...)'
 */
export async function expected(classes, property, { dark = false } = {}) {
  const key = `${classes}|${property}|${dark}`;
  if (probeCache.has(key)) return probeCache.get(key);
  const { themeCss } = job();
  const doc = await probeDocument();
  const css = await buildTailwindCss({ sources: [classes], themeCss });
  injectCss(doc, css);
  doc.documentElement.classList.toggle('dark', dark);
  const el = doc.createElement('div');
  el.className = classes;
  el.textContent = 'probe';
  doc.body.append(el);
  const value = doc.defaultView.getComputedStyle(el)[property];
  el.remove();
  probeCache.set(key, value);
  return value;
}

/** Horizontal centre of an element, for "is it centred?" checks. */
export function centerX(el) {
  const r = el.getBoundingClientRect();
  return r.left + r.width / 2;
}
