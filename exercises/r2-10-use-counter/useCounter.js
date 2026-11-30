// TODO: implement useCounter (see README.md)
export default function useCounter({ initial = 0, min = -Infinity, max = Infinity, step = 1 } = {}) {
  return { count: initial, increment() {}, decrement() {}, reset() {}, set() {} };
}
