// Turns the text in the editor into a module object, in the browser.
import { transform } from 'sucrase';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import * as jsxRuntime from 'react/jsx-runtime';
import * as jsxDevRuntime from 'react/jsx-dev-runtime';
import * as clsx from 'clsx';
import * as tailwindMerge from 'tailwind-merge';

// Read-only helper files that exercise code may import with a relative path.
// Must be the very same module instances the tests import.
const helperModules = import.meta.glob('../../exercises/*/{renderTracker,slowFilter,settingsStore,cn,slowRank,recentStore,callCounter}.js', { eager: true });

const builtins = {
  react: React,
  'react-dom': ReactDOM,
  'react/jsx-runtime': jsxRuntime,
  'react/jsx-dev-runtime': jsxDevRuntime,
  // Common in Tailwind + React codebases.
  clsx,
  'tailwind-merge': tailwindMerge,
};

export class CompileError extends Error {}

export function compile(exercise, file, code) {
  let js;
  try {
    // .ts / .tsx: strip the types (checking them is the test's job, see tests/ts.js).
    const transforms = file.endsWith('.ts')
      ? ['typescript', 'imports']
      : file.endsWith('.tsx')
        ? ['typescript', 'jsx', 'imports']
        : ['jsx', 'imports'];
    js = transform(code, {
      transforms,
      jsxRuntime: 'automatic',
      production: true,
      filePath: file,
    }).code;
  } catch (err) {
    throw new CompileError(err.message);
  }

  const require = (name) => {
    if (name in builtins) return builtins[name];
    if (name.startsWith('./')) {
      const helper = helperModules[`../../exercises/${exercise}/${name.slice(2)}`];
      if (helper) return helper;
    }
    throw new CompileError(
      `Cannot import "${name}". Available: react, clsx, tailwind-merge, and this exercise's helper files.`
    );
  };

  const module = { exports: {} };
  // eslint-disable-next-line no-new-func
  const run = new Function('require', 'module', 'exports', `${js}\n//# sourceURL=${file}`);
  run(require, module, module.exports);
  return module.exports;
}
