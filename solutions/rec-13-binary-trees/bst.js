export function insert(root, value) {
  if (root === null) return { value, left: null, right: null };
  if (value < root.value) root.left = insert(root.left, value);
  else if (value > root.value) root.right = insert(root.right, value);
  return root;
}

export function inOrder(root) {
  if (root === null) return [];
  return [...inOrder(root.left), root.value, ...inOrder(root.right)];
}

export function height(root) {
  if (root === null) return 0;
  return 1 + Math.max(height(root.left), height(root.right));
}

export function isValidBST(root, min = -Infinity, max = Infinity) {
  if (root === null) return true;
  if (root.value <= min || root.value >= max) return false;
  return isValidBST(root.left, min, root.value) && isValidBST(root.right, root.value, max);
}

export function invert(root) {
  if (root === null) return null;
  return { value: root.value, left: invert(root.right), right: invert(root.left) };
}
