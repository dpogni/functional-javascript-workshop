import { generateParentheses, letterCombinations } from '@ex/rec-16-generate/generate.js';

const isBalanced = (s) => {
  let depth = 0;
  for (const c of s) {
    depth += c === '(' ? 1 : -1;
    if (depth < 0) return false;
  }
  return depth === 0;
};

describe('16 · Generate valid strings', () => {
  test('generateParentheses for 0 to 3 pairs', () => {
    expect(generateParentheses(0)).toEqual(['']);
    expect(generateParentheses(1)).toEqual(['()']);
    expect([...generateParentheses(2)].sort()).toEqual(['(())', '()()']);
    expect([...generateParentheses(3)].sort()).toEqual(['((()))', '(()())', '(())()', '()(())', '()()()']);
  });

  test('generateParentheses(10): all 16,796, distinct and balanced, quickly', () => {
    const start = performance.now();
    const result = generateParentheses(10);
    expect(performance.now() - start).toBeLessThan(500);
    expect(result).toHaveLength(16796);
    expect(new Set(result).size).toBe(16796);
    expect(result.every((s) => s.length === 20 && isBalanced(s))).toBe(true);
  });

  test('letterCombinations', () => {
    expect(letterCombinations('')).toEqual([]);
    expect([...letterCombinations('2')].sort()).toEqual(['a', 'b', 'c']);
    expect([...letterCombinations('23')].sort()).toEqual(['ad', 'ae', 'af', 'bd', 'be', 'bf', 'cd', 'ce', 'cf']);
  });

  test('letterCombinations with 4-letter keys', () => {
    const words = letterCombinations('79');
    expect(words).toHaveLength(16);
    expect(words).toContain('pw');
    expect(words).toContain('sz');
    const long = letterCombinations('234789');
    expect(long).toHaveLength(3 * 3 * 3 * 4 * 3 * 4);
    expect(new Set(long).size).toBe(long.length);
    expect(long).toContain('cfisvz');
  });
});
