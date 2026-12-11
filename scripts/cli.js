#!/usr/bin/env node
// Workshop CLI: `npm run progress`, `npm run check <n|all>`, `npm run watch <n>`
import { spawnSync, spawn } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TRACKS, classify, compareIds, isTailwind } from '../web/tracks.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PROGRESS_FILE = join(ROOT, '.progress.json');
const VITEST = join(ROOT, 'node_modules', 'vitest', 'vitest.mjs');

const color = (code) => (s) => (process.stdout.isTTY ? `\x1b[${code}m${s}\x1b[0m` : s);
const green = color('32');
const red = color('31');
const dim = color('2');
const bold = color('1');

const exercises = readdirSync(join(ROOT, 'exercises'), { withFileTypes: true })
  .filter((d) => d.isDirectory() && classify(d.name))
  .map((d) => d.name)
  .sort(compareIds);

const AREA_NAMES = {
  react: (e) => classify(e).track === 'react' && classify(e).set === 'a',
  'react-a': (e) => classify(e).track === 'react' && classify(e).set === 'a',
  'react-b': (e) => classify(e).track === 'react' && classify(e).set === 'b',
  tailwind: (e) => classify(e).track === 'tailwind',
  typescript: (e) => classify(e).track === 'typescript',
  ts: (e) => classify(e).track === 'typescript',
  recursion: (e) => classify(e).track === 'recursion',
  rec: (e) => classify(e).track === 'recursion',
};
const areaLabel = (e) => {
  const c = classify(e);
  const track = TRACKS.find((t) => t.id === c.track);
  return c.set ? `${track.label} · ${track.sets.find((s) => s.id === c.set).label}` : track.label;
};

const readme = (name) => readFileSync(join(ROOT, 'exercises', name, 'README.md'), 'utf8');
const title = (name) => readme(name).split('\n')[0].replace(/^#\s*\d+\s*·\s*/, '');
const stage = (name) => readme(name).match(/\*\*Stage:\*\*\s*(.+?)\s*·\s*\*\*Level/)?.[1] ?? '';
const isInterview = (name) => readme(name).includes('★ Interview problem');

// Exercises were renumbered when the bridge exercises were added.
const RENAMED = {
  '02-theme-toggle': '08-theme-toggle',
  '03-use-previous': '12-use-previous',
  '04-memo-list': '13-memo-list',
  '05-traffic-light': '16-traffic-light',
  '06-use-debounce': '17-use-debounce',
  '07-otp-input': '21-otp-input',
  '08-stale-closure': '15-stale-closure',
  '09-use-interval': '18-use-interval',
  '10-signup-wizard': '24-signup-wizard',
};

const loadProgress = () => {
  try {
    const raw = JSON.parse(readFileSync(PROGRESS_FILE, 'utf8'));
    return Object.fromEntries(Object.entries(raw).map(([k, v]) => [RENAMED[k] ?? k, v]));
  } catch {
    return {};
  }
};
const saveProgress = (p) => writeFileSync(PROGRESS_FILE, JSON.stringify(p, null, 2) + '\n');

/** 3 → React set A #3; r2-3 → set B #3; tw-1 → Tailwind #1; ts-5 → TypeScript #5; rec-2 → Recursion #2; or a folder name. */
function resolveExercise(arg) {
  if (!arg) return null;
  const key = String(arg).toLowerCase();
  const byShort = exercises.find((e) => classify(e).short === key);
  if (byShort) return byShort;
  if (/^\d+$/.test(key)) return exercises.find((e) => Number(e.slice(0, 2)) === Number(key)) ?? null; // e.g. 37 → Tailwind #1
  return exercises.find((e) => e === key) ?? null;
}

function requireDeps() {
  if (!existsSync(VITEST)) {
    console.error(red('Dependencies are missing. Run `npm install` first.'));
    process.exit(1);
  }
}

function usage() {
  console.log(`
${bold('React interview workshop')}

  npm run progress        show your scoreboard
  npm run check <n>       grade one exercise:
                            3      React set A #3
                            r2-3   React set B #3
                            tw-1   Tailwind #1
                            ts-5   TypeScript #5
                            rec-2  Recursion #2
  npm run check <area>    grade a whole area: react-a, react-b, tailwind, typescript, recursion
  npm run check all       grade every exercise
  npm run watch <n>       re-grade exercise n on every save
  npm run dev             run the whole workshop in your browser (editor + grader)
`);
}

function progress() {
  const p = loadProgress();
  console.log(`\n${bold('Interview workshop: progress')}`);
  let currentArea = null;
  let currentStage = null;
  const totals = new Map();
  for (const ex of exercises) {
    const area = areaLabel(ex);
    if (area !== currentArea) {
      currentArea = area;
      currentStage = null;
      console.log(`\n${bold(`━━ ${area} ━━`)}`);
    }
    if (stage(ex) !== currentStage) {
      currentStage = stage(ex);
      console.log(`\n  ${bold(`Stage ${currentStage}`)}`);
    }
    const r = p[ex];
    const icon = !r ? '⬜' : r.pass ? '✅' : '❌';
    const t = totals.get(area) ?? { passed: 0, total: 0 };
    t.total++;
    if (r?.pass) t.passed++;
    totals.set(area, t);
    const star = isInterview(ex) ? ' ★' : '';
    const detail = r ? dim(`  ${r.passed}/${r.total} tests`) : '';
    console.log(`  ${icon}  ${classify(ex).short.padEnd(6)} ${title(ex)}${star}${detail}`);
  }
  console.log(dim('\n  ★ = interview problem; the rest are warm-ups that lead up to them'));
  console.log('');
  for (const [area, t] of totals) {
    const next = exercises.find((e) => areaLabel(e) === area && !p[e]?.pass);
    const hint = next ? dim(`  next: npm run check ${classify(next).short}  (${title(next)})`) : green('  done');
    console.log(`  ${bold(`${area}:`)} ${t.passed}/${t.total}${hint}`);
  }
  console.log('');
}


function printBrowserResult(result) {
  console.log(`   ${result.pass ? green('✓') : red('×')} ${result.suite ? dim(`${result.suite} > `) : ''}${result.name}`);
  if (!result.pass && result.error) {
    console.log(red(result.error.split('\n').map((l) => `       ${l}`).join('\n')));
  }
}

/** Runs the jsdom exercises with Vitest. Returns { [exercise]: { passed, total } }. */
function runVitest(targets, { useSolutions }) {
  if (targets.length === 0) return { counts: {}, ok: true };
  const tmp = mkdtempSync(join(tmpdir(), 'workshop-'));
  const jsonFile = join(tmp, 'results.json');
  const files = targets.map((e) => `tests/${e}.test.jsx`);
  const res = spawnSync(
    process.execPath,
    [VITEST, 'run', ...files, '--reporter=verbose', '--reporter=json', `--outputFile.json=${jsonFile}`],
    { cwd: ROOT, stdio: 'inherit', env: { ...process.env, USE_SOLUTIONS: useSolutions ? '1' : '' } }
  );
  let results = null;
  try {
    results = JSON.parse(readFileSync(jsonFile, 'utf8'));
  } catch {
    /* vitest crashed before writing results */
  }
  rmSync(tmp, { recursive: true, force: true });
  const counts = {};
  for (const e of targets) {
    const file = results?.testResults.find((r) => r.name.replace(/\\/g, '/').endsWith(`tests/${e}.test.jsx`));
    counts[e] = {
      total: file?.assertionResults.length ?? 0,
      passed: file?.assertionResults.filter((a) => a.status === 'passed').length ?? 0,
    };
  }
  return { counts, ok: res.status === 0 };
}

/** Runs the Tailwind exercises in a headless browser. */
async function runInBrowser(targets, { useSolutions }) {
  if (targets.length === 0) return {};
  console.log(dim(`\n Tailwind exercises run in a real browser (starting it, a few seconds)...\n`));
  const { browserCheck } = await import('./browser-check.js');
  let current = null;
  const outcomes = await browserCheck(ROOT, targets, {
    useSolutions,
    onTest: (exercise, result) => {
      if (exercise !== current) {
        current = exercise;
        console.log(bold(`\n ${exercise}`));
      }
      printBrowserResult(result);
    },
  });
  const counts = {};
  for (const e of targets) {
    const o = outcomes[e];
    if (o.compileError) console.log(red(`\n ${e}: ${o.compileError}`));
    if (o.timedOut) console.log(red(`\n ${e}: the run did not finish (infinite loop?)`));
    const results = o.results ?? [];
    counts[e] = { total: results.length, passed: results.filter((r) => r.pass).length };
  }
  return counts;
}

async function grade(targets, { useSolutions = false } = {}) {
  const jsdomTargets = targets.filter((e) => !isTailwind(e));
  const browserTargets = targets.filter(isTailwind);
  const vitest = runVitest(jsdomTargets, { useSolutions });
  let browserCounts = {};
  try {
    browserCounts = await runInBrowser(browserTargets, { useSolutions });
  } catch (err) {
    console.error(red(`\n${err.message}\n`));
    for (const e of browserTargets) browserCounts[e] = { total: 0, passed: 0 };
  }
  const counts = { ...vitest.counts, ...browserCounts };
  return targets.map((e) => {
    const { passed, total } = counts[e];
    return { e, passed, total, pass: total > 0 && passed === total };
  });
}

async function check(arg) {
  requireDeps();
  const area = AREA_NAMES[String(arg).toLowerCase()];
  const all = arg === 'all' || Boolean(area);
  const ex = all ? null : resolveExercise(arg);
  if (!all && !ex) {
    console.error(red(`Unknown exercise "${arg ?? ''}".`) + ' Try 3, r2-3, tw-1, ts-5, rec-2, an area name, or "all".');
    usage();
    process.exit(1);
  }
  const targets = area ? exercises.filter(area) : all ? exercises : [ex];
  const summary = await grade(targets);

  const p = loadProgress();
  for (const { e, pass, passed, total } of summary) p[e] = { pass, passed, total, at: new Date().toISOString() };
  saveProgress(p);

  console.log('');
  for (const { e, pass, passed, total } of summary) {
    const label = pass ? green(bold(' PASS ')) : red(bold(' FAIL '));
    console.log(`${label} ${classify(e).short} ${title(e)}  ${dim(`(${passed}/${total} tests)`)}`);
  }
  if (!all) {
    const { pass } = summary[0];
    console.log(
      pass
        ? green('\n  Nice! Run `npm run progress` to see what is next.\n')
        : red(`\n  Not yet. Re-read exercises/${ex}/README.md and the failing test names above.\n`)
    );
  } else {
    const n = summary.filter((s) => s.pass).length;
    console.log(bold(`\n  ${n}/${summary.length} exercises passing\n`));
  }
  process.exit(summary.every((s) => s.pass) ? 0 : 1);
}

/** Checks the reference solutions pass (proves the tests are fair). */
async function verify() {
  requireDeps();
  const summary = await grade(exercises, { useSolutions: true });
  const failing = summary.filter((s) => !s.pass);
  console.log(
    failing.length === 0
      ? green(bold(`\n  All ${summary.length} reference solutions pass.\n`))
      : red(bold(`\n  ${failing.length} reference solution(s) fail: ${failing.map((s) => s.e).join(', ')}\n`))
  );
  process.exit(failing.length === 0 ? 0 : 1);
}

function watch(arg) {
  requireDeps();
  const ex = resolveExercise(arg);
  if (!ex) {
    console.error(red(`Unknown exercise "${arg ?? ''}".`));
    usage();
    process.exit(1);
  }
  if (isTailwind(ex)) {
    console.log('Tailwind exercises are graded in a real browser, so watch mode is not available for them.');
    console.log('Use `npm run dev` (live preview + Run tests), or re-run `npm run check ' + classify(ex).short + '`.');
    process.exit(0);
  }
  console.log(dim(`Watching exercises/${ex}. Save a file to re-grade. Ctrl+C to stop.\n`));
  const child = spawn(process.execPath, [VITEST, `tests/${ex}.test.jsx`, '--reporter=verbose'], {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, USE_SOLUTIONS: '' },
  });
  child.on('exit', (code) => process.exit(code ?? 0));
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === 'progress') progress();
else if (cmd === 'check') check(arg);
else if (cmd === 'verify') verify();
else if (cmd === 'watch') watch(arg);
else usage();
