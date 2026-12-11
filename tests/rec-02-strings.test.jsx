import { reverse, countChar, isPalindrome } from '@ex/rec-02-strings/strings.js';
import { sourceOf, expectNot, expectRecursive } from './source.js';

describe('02 · Recursion on strings', () => {
  test('reverse', () => {
    expect(reverse('')).toBe('');
    expect(reverse('a')).toBe('a');
    expect(reverse('abc')).toBe('cba');
    expect(reverse('recursion')).toBe('noisrucer');
  });

  test('countChar', () => {
    expect(countChar('', 'a')).toBe(0);
    expect(countChar('banana', 'a')).toBe(3);
    expect(countChar('banana', 'n')).toBe(2);
    expect(countChar('banana', 'z')).toBe(0);
  });

  test('isPalindrome: simple words', () => {
    expect(isPalindrome('')).toBe(true);
    expect(isPalindrome('a')).toBe(true);
    expect(isPalindrome('abba')).toBe(true);
    expect(isPalindrome('racecar')).toBe(true);
    expect(isPalindrome('abca')).toBe(false);
    expect(isPalindrome('ab')).toBe(false);
  });

  test('isPalindrome ignores case, spaces and punctuation', () => {
    expect(isPalindrome('Never odd or even')).toBe(true);
    expect(isPalindrome('A man, a plan, a canal: Panama!')).toBe(true);
    expect(isPalindrome('Hello, olleh?')).toBe(true);
    expect(isPalindrome('Not a palindrome')).toBe(false);
  });

  test('recursive, with no loops or array methods', async () => {
    const src = await sourceOf('rec-02-strings', 'strings.js');
    expectNot(src, 'loops', 'arrayLoops', { pattern: /\.split\s*\(|\[\s*\.\.\./, message: 'split / spreading the string into an array' });
    expectRecursive(src, 'reverse', 'countChar');
  });
});
