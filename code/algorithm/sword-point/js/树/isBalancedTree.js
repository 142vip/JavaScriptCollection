export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 求树高，同时判断是否平衡
 * @param {TreeNode | null} node 当前结点
 * @returns {number} 树高；不平衡时返回 -1
 */
function height(node) {
  if (node === null)
    return 0
  const left = height(node.left)
  if (left === -1)
    return -1
  const right = height(node.right)
  if (right === -1)
    return -1
  if (Math.abs(left - right) > 1)
    return -1
  return Math.max(left, right) + 1
}

/**
 * 判断是否为平衡二叉树
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {boolean} 是否平衡
 */
export function isBalanced(root) {
  return height(root) !== -1
}
