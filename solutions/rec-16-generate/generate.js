export function generateParentheses(n) {
  const result = [];
  function build(current, open, close) {
    if (current.length === 2 * n) {
      result.push(current);
      return;
    }
    if (open < n) build(current + '(', open + 1, close); // can still open one
    if (close < open) build(current + ')', open, close + 1); // only close what's open
  }
  build('', 0, 0);
  return result;
}

const KEYS = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' };

export function letterCombinations(digits) {
  if (digits === '') return [];
  const result = [];
  function build(i, word) {
    if (i === digits.length) {
      result.push(word);
      return;
    }
    for (const letter of KEYS[digits[i]]) build(i + 1, word + letter);
  }
  build(0, '');
  return result;
}
