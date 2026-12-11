const isContainer = (v) => v !== null && typeof v === 'object';

export function flattenObject(obj, prefix = '', out = {}) {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (isContainer(value) && Object.keys(value).length > 0) flattenObject(value, path, out);
    else out[path] = value; // a leaf, or an empty object / array
  }
  return out;
}

function setIn(target, [segment, ...rest], value) {
  if (rest.length === 0) {
    target[segment] = value;
    return;
  }
  // Create the child container if missing: an array if the next segment is an index.
  target[segment] ??= /^\d+$/.test(rest[0]) ? [] : {};
  setIn(target[segment], rest, value);
}

export function unflatten(flat) {
  const root = {};
  for (const [path, value] of Object.entries(flat)) setIn(root, path.split('.'), value);
  return root;
}
