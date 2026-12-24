export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 求二叉树的最大深度
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number} 最大深度
 */
export function maxDepth(root) {
  if (root === null)
    return 0
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right))
}
