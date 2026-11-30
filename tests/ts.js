// Type-checks exercise code, and small "type test" snippets that use it, with
// the TypeScript compiler. Works in Node (npm run check) and in the browser
// workshop (the runner provides the library files).
//
// Snippets can use two global helpers:
//   type Equal<A, B>          true only if A and B are exactly the same type
//   type Expect<T extends true>
// e.g.  type _1 = Expect<Equal<typeof n, number | undefined>>;
// and `// @ts-expect-error` on the line before code that must NOT compile.

const PRELUDE = `
type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;
type Expect<T extends true> = T;
`;

let tsPromise;
const loadTs = () => (tsPromise ??= import('typescript').then((m) => m.default ?? m));

let filesPromise;
async function loadFiles() {
  if (globalThis.__tsFileLoader) return globalThis.__tsFileLoader();
  // Node: read TypeScript's own lib files and React's types from node_modules.
  const fs = await import(/* @vite-ignore */ ['node', 'fs'].join(':'));
  const root = process.cwd();
  const map = new Map();
  const add = (dir, virtualDir, keep) => {
    for (const name of fs.readdirSync(`${root}/${dir}`)) {
      if (keep(name)) map.set(`${virtualDir}/${name}`, fs.readFileSync(`${root}/${dir}/${name}`, 'utf8'));
    }
  };
  add('node_modules/typescript/lib', '/lib', (n) => /^lib\..*\.d\.ts$/.test(n));
  add('node_modules/@types/react', '/node_modules/@types/react', (n) => n.endsWith('.d.ts') || n === 'package.json');
  add('node_modules/csstype', '/node_modules/csstype', (n) => n === 'index.d.ts' || n === 'package.json');
  return map;
}

async function exerciseSource(exercise, file) {
  const job = globalThis.__tsJob;
  if (job && job.exercise === exercise) return job.code;
  const fs = await import(/* @vite-ignore */ ['node', 'fs'].join(':'));
  const dir = process.env.USE_SOLUTIONS ? 'solutions' : 'exercises';
  return fs.readFileSync(`${process.cwd()}/${dir}/${exercise}/${file}`, 'utf8');
}

// Parsed library files are reused between checks (parsing them is the slow part).
const libSourceFiles = new Map();
let directories = null;

function describe(ts, diagnostic, text) {
  let message = ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n');
  if (diagnostic.file == null || diagnostic.start == null) return message;
  const { line } = diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start);
  const code = text.split('\n')[line]?.trim() ?? '';
  if (/Type 'false' does not satisfy the constraint 'true'/.test(message)) {
    message = 'the two types are not identical';
  } else if (/Unused '@ts-expect-error' directive/.test(message)) {
    message = 'expected a type error on the next line, but it compiled';
  }
  return `line ${line + 1} \`${code}\`: ${message}`;
}

async function check(exercise, file, snippet) {
  const ts = await loadTs();
  const files = await (filesPromise ??= loadFiles());
  const code = await exerciseSource(exercise, file);
  const ext = file.endsWith('.tsx') ? '.tsx' : '.ts';
  const mainPath = `/src/${file}`;
  const snippetPath = `/src/__check${ext}`;

  const own = new Map([
    [mainPath, code],
    ['/src/__prelude.d.ts', PRELUDE],
  ]);
  if (snippet != null) own.set(snippetPath, snippet);

  if (!directories) {
    directories = new Set(['/', '/src']);
    for (const p of files.keys()) {
      const parts = p.split('/');
      for (let i = 2; i < parts.length; i++) directories.add(parts.slice(0, i).join('/'));
    }
  }

  const readFile = (p) => (own.has(p) ? own.get(p) : files.get(p));
  const host = {
    fileExists: (p) => own.has(p) || files.has(p),
    readFile,
    directoryExists: (d) => directories.has(d.replace(/\/$/, '') || '/'),
    getDirectories: () => [],
    getSourceFile(p, languageVersion) {
      const text = readFile(p);
      if (text === undefined) return undefined;
      if (own.has(p)) return ts.createSourceFile(p, text, languageVersion, true);
      if (!libSourceFiles.has(p)) libSourceFiles.set(p, ts.createSourceFile(p, text, languageVersion, true));
      return libSourceFiles.get(p);
    },
    getDefaultLibFileName: () => '/lib/lib.d.ts',
    getDefaultLibLocation: () => '/lib',
    writeFile: () => {},
    getCurrentDirectory: () => '/src',
    getCanonicalFileName: (f) => f,
    useCaseSensitiveFileNames: () => true,
    getNewLine: () => '\n',
  };

  const options = {
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    lib: ['lib.es2023.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
    types: [],
    allowImportingTsExtensions: true,
  };

  const roots = [mainPath, '/src/__prelude.d.ts', ...(snippet != null ? [snippetPath] : [])];
  const program = ts.createProgram({ rootNames: roots, options, host });
  const target = snippet != null ? snippetPath : mainPath;
  const sourceFile = program.getSourceFile(target);
  const diagnostics = [
    ...program.getSyntacticDiagnostics(sourceFile),
    ...program.getSemanticDiagnostics(sourceFile),
  ];
  return diagnostics.map((d) => describe(ts, d, readFile(target)));
}

function failWith(errors) {
  if (errors.length) throw new Error(`Type errors:\n  ${errors.join('\n  ')}`);
}

/**
 * typeChecker('ts-01-annotations', 'pricing.ts') gives you:
 *   fileCompiles()          passes if the exercise file has no type errors (strict mode)
 *   compiles(snippet)       passes if a snippet that imports from the file has none
 *   code()                  the file's source without comments
 *   rawCode()               the file's source as written
 */
export function typeChecker(exercise, file) {
  return {
    fileCompiles: async () => failWith(await check(exercise, file, null)),
    compiles: async (snippet) => failWith(await check(exercise, file, snippet)),
    /** The exercise file's code exactly as written (comments included). */
    rawCode: () => exerciseSource(exercise, file),
    /** The exercise file's code with comments removed (for "don't use any/as/!" checks). */
    code: async () =>
      (await exerciseSource(exercise, file)).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, ''),
  };
}
