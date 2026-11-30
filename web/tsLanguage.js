// TypeScript support for the editor, like VS Code's: red squiggles for type
// errors (the same ones the grader reports), hover tooltips with types and docs,
// and completions after a dot (`user.` lists the properties of User).
// It runs TypeScript's language service in the page, loaded only for
// TypeScript exercises.
import { linter, lintGutter } from '@codemirror/lint';
import { hoverTooltip } from '@codemirror/view';
import { EditorState } from '@codemirror/state';
import { compilerOptions } from './tsConfig.js';
import { loadTsFiles } from './tsFiles.js';

let servicePromise = null;

function getService() {
  servicePromise ??= (async () => {
    const [mod, files] = await Promise.all([import('typescript'), loadTsFiles()]);
    const ts = mod.default ?? mod;

    // The file being edited (only one at a time).
    let current = { path: null, text: '', version: 0 };

    const directories = new Set(['/', '/src']);
    for (const p of files.keys()) {
      const parts = p.split('/');
      for (let i = 2; i < parts.length; i++) directories.add(parts.slice(0, i).join('/'));
    }

    const read = (p) => (p === current.path ? current.text : files.get(p));
    const host = {
      getScriptFileNames: () => (current.path ? [current.path] : []),
      getScriptVersion: (p) => (p === current.path ? String(current.version) : '0'),
      getScriptSnapshot: (p) => {
        const text = read(p);
        return text === undefined ? undefined : ts.ScriptSnapshot.fromString(text);
      },
      getCurrentDirectory: () => '/src',
      getCompilationSettings: () => compilerOptions(ts),
      getDefaultLibFileName: () => '/lib/lib.d.ts',
      fileExists: (p) => p === current.path || files.has(p),
      readFile: read,
      directoryExists: (d) => directories.has(d.replace(/\/$/, '') || '/'),
      getDirectories: () => [],
      useCaseSensitiveFileNames: () => true,
    };

    const service = ts.createLanguageService(host, ts.createDocumentRegistry());
    return {
      ts,
      service,
      setDocument(path, text) {
        if (path === current.path && text === current.text) return;
        current = { path, text, version: current.version + 1 };
      },
    };
  })();
  return servicePromise;
}

/** Start loading the compiler early (e.g. when a TypeScript exercise opens). */
export function preloadTypeScript() {
  getService().catch(() => {});
}

function severity(ts, category) {
  if (category === ts.DiagnosticCategory.Error) return 'error';
  if (category === ts.DiagnosticCategory.Warning) return 'warning';
  return 'info';
}

const COMPLETION_TYPES = {
  method: 'method',
  function: 'function',
  property: 'property',
  getter: 'property',
  setter: 'property',
  var: 'variable',
  let: 'variable',
  const: 'constant',
  class: 'class',
  interface: 'interface',
  type: 'type',
  enum: 'enum',
  keyword: 'keyword',
};

/** CodeMirror extensions for editing `fileName` (e.g. 'pricing.ts') with TypeScript checking. */
export function typescriptSupport(fileName) {
  const path = `/src/${fileName}`;
  const sync = async (state) => {
    const s = await getService();
    s.setDocument(path, state.doc.toString());
    return s;
  };

  const diagnostics = linter(
    async (view) => {
      const { ts, service } = await sync(view.state);
      const length = view.state.doc.length;
      return [...service.getSyntacticDiagnostics(path), ...service.getSemanticDiagnostics(path)]
        .filter((d) => d.start != null)
        .map((d) => {
          const from = Math.min(d.start, length);
          return {
            from,
            to: Math.min(from + Math.max(d.length ?? 0, 1), length),
            severity: severity(ts, d.category),
            message: ts.flattenDiagnosticMessageText(d.messageText, '\n'),
            source: `ts(${d.code})`,
          };
        });
    },
    { delay: 350 }
  );

  const hover = hoverTooltip(async (view, pos) => {
    const { ts, service } = await sync(view.state);
    const info = service.getQuickInfoAtPosition(path, pos);
    if (!info) return null;
    const signature = ts.displayPartsToString(info.displayParts);
    const docs = ts.displayPartsToString(info.documentation ?? []);
    return {
      pos: info.textSpan.start,
      end: info.textSpan.start + info.textSpan.length,
      above: true,
      create() {
        const dom = document.createElement('div');
        dom.className = 'ts-hover';
        const code = document.createElement('pre');
        code.textContent = signature;
        dom.append(code);
        if (docs) {
          const p = document.createElement('p');
          p.textContent = docs;
          dom.append(p);
        }
        return { dom };
      },
    };
  });

  // Completions after a dot (object members), where TypeScript knows best.
  const memberCompletions = async (context) => {
    const word = context.matchBefore(/[\w$]*/);
    const dot = word ? word.from - 1 : context.pos - 1;
    if (context.state.sliceDoc(dot, dot + 1) !== '.') return null;
    const { ts, service } = await sync(context.state);
    const result = service.getCompletionsAtPosition(path, context.pos, {});
    if (!result) return null;
    return {
      from: word ? word.from : context.pos,
      validFor: /^[\w$]*$/,
      options: result.entries
        .filter((e) => !e.name.startsWith('__'))
        .map((e) => ({
          label: e.name,
          type: COMPLETION_TYPES[e.kind] ?? 'property',
          boost: e.sortText < '11' ? 1 : 0,
          info: () => {
            const details = service.getCompletionEntryDetails(path, context.pos, e.name, {}, e.source, {}, e.data);
            if (!details) return null;
            const pre = document.createElement('pre');
            pre.className = 'ts-completion-info';
            pre.textContent = ts.displayPartsToString(details.displayParts);
            return pre;
          },
        })),
    };
  };

  return [
    diagnostics,
    lintGutter(),
    hover,
    // An extra completion source alongside the language's own.
    EditorState.languageData.of(() => [{ autocomplete: memberCompletions }]),
  ];
}
