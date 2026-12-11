import { evaluate } from '@ex/rec-22-calculator/calc.js';
import { sourceOf, expectNot } from './source.js';

describe('22 · Calculator', () => {
  test('numbers and whitespace', () => {
    expect(evaluate('7')).toBe(7);
    expect(evaluate('  42  ')).toBe(42);
    expect(evaluate('3.5')).toBe(3.5);
    expect(evaluate('.5')).toBe(0.5);
  });

  test('the four operators', () => {
    expect(evaluate('1 + 2')).toBe(3);
    expect(evaluate('5 - 8')).toBe(-3);
    expect(evaluate('6 * 7')).toBe(42);
    expect(evaluate('10 / 4')).toBe(2.5);
    expect(evaluate('1.5*4')).toBe(6);
  });

  test('precedence: * and / before + and -', () => {
    expect(evaluate('2 + 3 * 4')).toBe(14);
    expect(evaluate('2 * 3 + 4 * 5')).toBe(26);
    expect(evaluate('10 - 6 / 2')).toBe(7);
  });

  test('left associativity', () => {
    expect(evaluate('8 - 3 - 2')).toBe(3);
    expect(evaluate('100 - 10 - 1')).toBe(89);
    expect(evaluate('8 / 4 / 2')).toBe(1);
    expect(evaluate('2 * 6 / 3 * 2')).toBe(8);
  });

  test('parentheses, nested', () => {
    expect(evaluate('(2 + 3) * 4')).toBe(20);
    expect(evaluate('2 * (3 + 4) * (5 - 1)')).toBe(56);
    expect(evaluate('((((1))))')).toBe(1);
    expect(evaluate('(1 + (2 * (3 + (4 - 1)))) / 13')).toBe(1);
    expect(evaluate('('.repeat(200) + '1' + ')'.repeat(200))).toBe(1);
  });

  test('unary minus and plus', () => {
    expect(evaluate('-5')).toBe(-5);
    expect(evaluate('2 * -3')).toBe(-6);
    expect(evaluate('-(2 + 3) * 2')).toBe(-10);
    expect(evaluate('--4')).toBe(4);
    expect(evaluate('2 * (3 + 4) - -1')).toBe(15);
    expect(evaluate('+3 - +1')).toBe(2);
  });

  test('invalid input throws a SyntaxError', () => {
    for (const bad of ['', '   ', '2 +', '(1', '1)', '2 3', '2 * x', '()', '* 2', '(2 + 3))', '4 / (']) {
      expect(() => evaluate(bad), JSON.stringify(bad)).toThrow(SyntaxError);
    }
  });

  test('no eval or Function', async () => {
    const src = await sourceOf('rec-22-calculator', 'calc.js');
    expectNot(src, { pattern: /\beval\s*\(|\bFunction\s*\(/, message: 'eval / Function' });
  });
});
