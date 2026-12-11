export function reverse(str) {
  if (str === '') return '';
  return reverse(str.slice(1)) + str[0];
}

export function countChar(str, ch) {
  if (str === '') return 0;
  return (str[0] === ch ? 1 : 0) + countChar(str.slice(1), ch);
}

export function isPalindrome(str) {
  // Normalise once, then compare the two ends and recurse on the middle.
  const check = (s) => s.length <= 1 || (s[0] === s.at(-1) && check(s.slice(1, -1)));
  return check(str.toLowerCase().replace(/[^a-z0-9]/g, ''));
}
