// The declaration files TypeScript needs in the browser: its own lib files and
// React's types. Loaded lazily (a few MB) only when a TypeScript exercise is open.
const tsLibFiles = import.meta.glob('/node_modules/typescript/lib/lib.*.d.ts', { query: '?raw', import: 'default' });
const reactTypeFiles = import.meta.glob(
  ['/node_modules/@types/react/*.d.ts', '/node_modules/@types/react/package.json', '/node_modules/csstype/index.d.ts', '/node_modules/csstype/package.json'],
  { query: '?raw', import: 'default' }
);

let files = null;

/** Map of virtual path → file text, e.g. '/lib/lib.dom.d.ts', '/node_modules/@types/react/index.d.ts'. */
export function loadTsFiles() {
  files ??= (async () => {
    const map = new Map();
    await Promise.all([
      ...Object.entries(tsLibFiles).map(async ([path, load]) => map.set(`/lib/${path.split('/').at(-1)}`, await load())),
      ...Object.entries(reactTypeFiles).map(async ([path, load]) => map.set(path, await load())),
    ]);
    return map;
  })();
  return files;
}
