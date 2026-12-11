// Runs inside a throw-away <iframe>. The app posts it a job (run the tests, or
// render a live preview) together with the code from the editor.
import { createElement, Component } from 'react';
import { createRoot } from 'react-dom/client';
import { cleanup } from '@testing-library/react';
import { compile, CompileError } from './compile.js';
import { registerUserModule } from './registry.js';
import { installGlobals, runTests } from './harness.js';
import { demos } from '../demos.jsx';
import { buildTailwindCss, injectCss } from './tailwind.js';
import { loadTsFiles } from '../tsFiles.js';
import { isTailwind as isTailwindId, isTypeScript } from '../tracks.js';

const testFiles = import.meta.glob('../../tests/*.test.jsx');
// Tailwind exercises: their other files (read-only helpers, theme.css) as text.
const tailwindFiles = import.meta.glob('../../exercises/*-tw-*/*.{js,jsx,css}', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const isTailwind = isTailwindId;

// Files the TypeScript checker needs (tests/ts.js): TypeScript's lib files and React's types.
globalThis.__tsFileLoader = loadTsFiles;

/** What Tailwind should scan, and the project's theme CSS, for this exercise. */
function tailwindContext(exercise, file, code) {
  const sources = [code];
  let themeCss = '';
  for (const [path, content] of Object.entries(tailwindFiles)) {
    if (!path.includes(`/${exercise}/`) || path.endsWith(`/${file}`)) continue;
    if (path.endsWith('.css')) themeCss += `${content}\n`;
    else sources.push(content);
  }
  return { sources, themeCss };
}

/** Tailwind exercises start from Tailwind's own reset, not the sandbox's base styles. */
function useTailwindPage() {
  document.getElementById('sandbox-base')?.remove();
}

const post = (message) => window.parent.postMessage({ source: 'workshop-runner', ...message }, '*');

async function runTestJob({ exercise, file, code }) {
  let exports;
  try {
    exports = compile(exercise, file, code);
  } catch (err) {
    post({ type: 'done', compileError: formatError(err) });
    return;
  }
  registerUserModule(`${exercise}/${file}`, exports);
  if (isTailwind(exercise)) {
    useTailwindPage();
    globalThis.__twJob = tailwindContext(exercise, file, code);
  }
  if (isTypeScript(exercise)) globalThis.__tsJob = { exercise, file, code };
  // Some tests also read the code itself (e.g. "solve it without a loop"), see tests/source.js.
  globalThis.__sourceJob = { exercise, file, code };
  // Focus/blur events only fire in a focused frame (see sandbox.js).
  window.focus();
  installGlobals();
  try {
    await testFiles[`../../tests/${exercise}.test.jsx`]();
  } catch (err) {
    post({ type: 'done', compileError: formatError(err) });
    return;
  }
  const results = await runTests((result) => post({ type: 'test', result }), () => cleanup());
  post({ type: 'done', results });
}

// Exercises without a UI (most of the TypeScript and Recursion tracks).
function NoPreview({ exercise }) {
  return createElement(
    'p',
    { style: { color: '#667085' } },
    `This exercise has no UI to preview. Write the code, then press Run tests to check it${
      isTypeScript(exercise) ? ', types included' : ''
    }.`
  );
}

class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return createElement('pre', { className: 'sandbox-error' }, formatError(this.state.error));
    }
    return this.props.children;
  }
}

async function runPreviewJob({ exercise, file, code }) {
  const rootEl = document.getElementById('root');
  try {
    const exports = compile(exercise, file, code);
    if (isTailwind(exercise)) {
      useTailwindPage();
      document.body.style.padding = '16px';
      injectCss(document, await buildTailwindCss(tailwindContext(exercise, file, code)));
    }
    const Demo = demos[exercise] ?? NoPreview;
    createRoot(rootEl).render(
      createElement(ErrorBoundary, null, createElement(Demo, { mod: exports, exercise }))
    );
  } catch (err) {
    rootEl.innerHTML = '';
    const pre = document.createElement('pre');
    pre.className = 'sandbox-error';
    pre.textContent = formatError(err);
    rootEl.append(pre);
  }
}

function formatError(err) {
  const kind = err instanceof CompileError || err instanceof SyntaxError ? 'Syntax error' : err?.name ?? 'Error';
  return `${kind}: ${err?.message ?? err}`;
}

window.addEventListener('message', (event) => {
  const job = event.data;
  if (job?.source !== 'workshop-app') return;
  if (job.type === 'test') runTestJob(job);
  if (job.type === 'preview') runPreviewJob(job);
});

post({ type: 'ready' });
