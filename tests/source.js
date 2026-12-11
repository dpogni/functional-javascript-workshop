// Reads the code under test as text, for rules like "solve it without a loop".
// Works in Node (npm run check) and in the browser workshop (the runner puts
// the editor's code in globalThis.__sourceJob).

export async function sourceOf(exercise, file) {
  const job = globalThis.__sourceJob;
  if (job && job.exercise === exercise) return job.code;
  const fs = await import(/* @vite-ignore */ ['node', 'fs'].join(':'));
  const dir = process.env.USE_SOLUTIONS ? 'solutions' : 'exercises';
  return fs.readFileSync(`${process.cwd()}/${dir}/${exercise}/${file}`, 'utf8');
}

/**
 * The code with comments removed and the text inside strings blanked out,
 * so a rule about `for` isn't tripped by a comment that says "for".
 */
export function codeOnly(src) {
  let out = '';
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    const next = src[i + 1];
    if (c === '/' && next === '/') {
      while (i < src.length && src[i] !== '\n') i++;
    } else if (c === '/' && next === '*') {
      i = src.indexOf('*/', i + 2);
      i = i === -1 ? src.length : i + 2;
      out += ' ';
    } else if (c === '"' || c === "'" || c === '`') {
      i++;
      while (i < src.length && src[i] !== c) {
        if (src[i] === '\\') i++;
        else if (c === '`' && src[i] === '$' && src[i + 1] === '{') {
          // keep the code inside ${...}
          let depth = 1;
          i += 2;
          out += c + '${';
          while (i < src.length && depth > 0) {
            if (src[i] === '{') depth++;
            if (src[i] === '}') depth--;
            if (depth > 0) out += src[i];
            i++;
          }
          out += '}' + c;
          continue;
        }
        i++;
      }
      i++;
      out += c + c;
    } else {
      out += c;
      i++;
    }
  }
  return out;
}

const RULES = {
  loops: { pattern: /\b(for|while)\s*\(|\bdo\s*\{/, message: 'a loop (for / while / do)' },
  arrayLoops: {
    pattern: /\.(forEach|map|filter|reduce|reduceRight|some|every|find|findIndex|findLast|indexOf|lastIndexOf|includes|join|reverse|flat|flatMap|sort|toReversed|toSorted)\s*\(/,
    message: 'an array method that loops for you (map, reduce, includes, join, reverse, ...)',
  },
};

/**
 * Throws a readable error if the code uses something the exercise rules out.
 * Each rule is a name from RULES, or { pattern, message }.
 */
export function expectNot(src, ...rules) {
  const code = codeOnly(src);
  for (const r of rules) {
    const rule = typeof r === 'string' ? RULES[r] : r;
    const match = code.match(rule.pattern);
    if (match) {
      throw new Error(`Solve this one recursively: your code uses ${rule.message} (found \`${match[0].trim()}\`).`);
    }
  }
}

/** Throws unless every listed function refers to itself (calls itself, or passes itself to map etc.). */
export function expectRecursive(src, ...names) {
  const code = codeOnly(src);
  for (const name of names) {
    // One mention is the definition (`function name(` or `const name =`); any other is a use.
    const mentions = code.match(new RegExp(`(?<![\\w$])(?<![^.]\\.)${name}(?![\\w$])`, 'g'))?.length ?? 0;
    if (mentions < 2) throw new Error(`\`${name}\` should call itself (it's a recursion exercise).`);
  }
}
