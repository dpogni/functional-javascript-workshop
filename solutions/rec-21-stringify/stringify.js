const ESCAPES = { '"': '\\"', '\\': '\\\\', '\n': '\\n', '\r': '\\r', '\t': '\\t', '\b': '\\b', '\f': '\\f' };

function quote(str) {
  let out = '"';
  for (const ch of str) {
    const code = ch.charCodeAt(0);
    out += ESCAPES[ch] ?? (code < 0x20 ? '\\u' + code.toString(16).padStart(4, '0') : ch);
  }
  return out + '"';
}

// Returns the JSON text, or undefined for values JSON skips.
export function stringify(value, ancestors = new Set()) {
  if (value !== null && typeof value === 'object' && typeof value.toJSON === 'function') value = value.toJSON();

  switch (typeof value) {
    case 'string':
      return quote(value);
    case 'number':
      return Number.isFinite(value) ? String(value) : 'null';
    case 'boolean':
      return String(value);
    case 'bigint':
      throw new TypeError('Do not know how to serialize a BigInt');
    case 'undefined':
    case 'function':
    case 'symbol':
      return undefined;
  }
  if (value === null) return 'null';

  // Only an object inside itself is a cycle; a shared object is just written twice.
  if (ancestors.has(value)) throw new TypeError('Converting circular structure to JSON');
  ancestors.add(value);
  let out;
  if (Array.isArray(value)) {
    out = `[${value.map((item) => stringify(item, ancestors) ?? 'null').join(',')}]`;
  } else {
    const parts = [];
    for (const key of Object.keys(value)) {
      const s = stringify(value[key], ancestors);
      if (s !== undefined) parts.push(`${quote(key)}:${s}`);
    }
    out = `{${parts.join(',')}}`;
  }
  ancestors.delete(value);
  return out;
}
