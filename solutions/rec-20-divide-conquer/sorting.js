import { countCall } from './callCounter.js';

export function binarySearch(sorted, target, lo = 0, hi = sorted.length - 1) {
  countCall('binarySearch');
  if (lo > hi) return -1; // empty range
  const mid = Math.floor((lo + hi) / 2);
  if (sorted[mid] === target) return mid;
  return sorted[mid] < target
    ? binarySearch(sorted, target, mid + 1, hi)
    : binarySearch(sorted, target, lo, mid - 1);
}

function merge(left, right, compare) {
  const out = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    // <= 0: on a tie take from the left, which keeps the sort stable
    out.push(compare(left[i], right[j]) <= 0 ? left[i++] : right[j++]);
  }
  return out.concat(left.slice(i), right.slice(j));
}

export function mergeSort(items, compare = (a, b) => a - b) {
  if (items.length <= 1) return items.slice();
  const mid = Math.floor(items.length / 2);
  return merge(mergeSort(items.slice(0, mid), compare), mergeSort(items.slice(mid), compare), compare);
}
