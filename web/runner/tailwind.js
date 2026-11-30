// Compiles Tailwind CSS in the browser, the way a real project's build does:
// Tailwind scans *source code* for class names and generates CSS for those only.
// So a class built at runtime, like `bg-${color}-600`, gets no CSS here either.
import { compile } from 'tailwindcss';
import indexCss from 'tailwindcss/index.css?raw';
import themeCss from 'tailwindcss/theme.css?raw';
import preflightCss from 'tailwindcss/preflight.css?raw';
import utilitiesCss from 'tailwindcss/utilities.css?raw';

const STYLESHEETS = {
  tailwindcss: indexCss,
  './theme.css': themeCss,
  './preflight.css': preflightCss,
  './utilities.css': utilitiesCss,
};

// Dark mode in this workshop is class-based: `dark:` applies inside `.dark`.
const PROJECT_CSS = '@custom-variant dark (&:where(.dark, .dark *));';

// While grading, interactive states can also be switched on with attributes,
// because a script can't make the browser treat an element as hovered.
const TEST_CSS = `
@custom-variant hover (&:is(:hover, [data-tw-hover]));
@custom-variant focus (&:is(:focus, [data-tw-focus]));
@custom-variant focus-visible (&:is(:focus-visible, [data-tw-focus-visible]));
@custom-variant active (&:is(:active, [data-tw-active]));
`;

const compilers = new Map();

async function getCompiler(themeOverrides, testMode) {
  const key = `${testMode}\n${themeOverrides}`;
  if (!compilers.has(key)) {
    const input = ['@import "tailwindcss";', PROJECT_CSS, testMode ? TEST_CSS : '', themeOverrides].join('\n');
    compilers.set(
      key,
      compile(input, {
        base: '/',
        loadStylesheet: async (id, base) => {
          if (!(id in STYLESHEETS)) throw new Error(`Cannot load stylesheet "${id}"`);
          return { path: id, base, content: STYLESHEETS[id] };
        },
      })
    );
  }
  return compilers.get(key);
}

/** Roughly what Tailwind's scanner does: every quoted or space-separated token is a candidate. */
export function extractCandidates(source) {
  const out = new Set();
  for (const raw of source.split(/[\s"'`]+/)) {
    if (!raw) continue;
    out.add(raw);
    const trimmed = raw.replace(/^[{(,;!]+/, '').replace(/[,;)}]+$/, '');
    if (trimmed) out.add(trimmed);
  }
  return [...out];
}

/**
 * @param {object} options
 * @param {string[]} options.sources  source files to scan for class names
 * @param {string} [options.themeCss] project CSS (e.g. an @theme block)
 * @param {boolean} [options.testMode] add the attribute-driven state variants
 */
export async function buildTailwindCss({ sources, themeCss = '', testMode = false }) {
  const { build } = await getCompiler(themeCss, testMode);
  return build(extractCandidates(sources.join('\n')));
}

export function injectCss(doc, css, id = 'tailwind') {
  let style = doc.getElementById(id);
  if (!style) {
    style = doc.createElement('style');
    style.id = id;
    doc.head.append(style);
  }
  style.textContent = css;
}
