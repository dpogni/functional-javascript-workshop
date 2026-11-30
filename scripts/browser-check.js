// Grades exercises in a real (headless) browser by driving the browser
// workshop's own test runner. Used for the Tailwind exercises, whose tests need
// a real CSS engine.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const BROWSER_HELP = `Tailwind exercises are graded in a real browser, and none could be started.
Do one of these once, then try again:
  npx playwright install chromium     (downloads a browser just for this)
  install Google Chrome               (it will be used automatically)
Or open the browser workshop with \`npm run dev\` and press Run tests there.`;

async function launchBrowser() {
  let playwright;
  try {
    playwright = await import('playwright');
  } catch {
    throw new Error(`${BROWSER_HELP}\n(The "playwright" package is missing: run npm install.)`);
  }
  const attempts = [{}, { channel: 'chrome' }, { channel: 'msedge' }];
  if (process.env.WORKSHOP_CHROMIUM) attempts.unshift({ executablePath: process.env.WORKSHOP_CHROMIUM });
  for (const options of attempts) {
    try {
      return await playwright.chromium.launch(options);
    } catch {
      /* try the next one */
    }
  }
  throw new Error(BROWSER_HELP);
}

function exerciseFile(root, exercise) {
  const readme = readFileSync(join(root, 'exercises', exercise, 'README.md'), 'utf8');
  return readme.match(/\*\*File:\*\* `(.+?)`/)[1];
}

/**
 * Runs each exercise's tests in a headless browser.
 * @returns {Promise<Record<string, { results?: object[], compileError?: string, timedOut?: boolean }>>}
 */
export async function browserCheck(root, exercises, { useSolutions = false, onTest } = {}) {
  const { createServer } = await import('vite');
  const server = await createServer({
    root,
    configFile: join(root, 'vite.config.js'),
    logLevel: 'error',
    server: { port: 5298, strictPort: false, open: false },
  });
  let browser;
  try {
    await server.listen();
    const url = server.resolvedUrls.local[0];
    browser = await launchBrowser();
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

    const openRunner = async () => {
      await page.goto(`${url}headless.html`);
      await page.waitForFunction(() => window.headlessReady === true, null, { timeout: 120_000 });
    };
    await openRunner();

    const outcomes = {};
    for (const exercise of exercises) {
      const file = exerciseFile(root, exercise);
      const code = readFileSync(join(root, useSolutions ? 'solutions' : 'exercises', exercise, file), 'utf8');
      const job = { exercise, file, code };
      let outcome;
      // On a first run Vite may reload the page once while it prepares
      // dependencies; if that interrupts a run, simply run it again.
      for (let attempt = 0; attempt < 3 && !outcome; attempt++) {
        try {
          outcome = await page.evaluate((j) => window.runExercise(j), job);
        } catch (err) {
          if (!/context was destroyed|navigation|Target closed/i.test(String(err))) throw err;
          await page.waitForLoadState('load').catch(() => {});
          await openRunner();
        }
      }
      outcomes[exercise] = outcome ?? { compileError: 'The browser runner did not finish.' };
      for (const result of outcomes[exercise].results ?? []) onTest?.(exercise, result);
    }
    return outcomes;
  } finally {
    await browser?.close();
    await server.close();
  }
}
