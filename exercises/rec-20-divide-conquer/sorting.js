import { countCall } from './callCounter.js';

export function binarySearch(sorted, target) {
  countCall('binarySearch'); // keep this line: the test counts calls
  // TODO
}

export function mergeSort(items, compare = (a, b) => a - b) {
  // TODO: no sort / toSorted
}
