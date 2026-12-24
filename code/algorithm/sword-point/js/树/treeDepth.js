export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 计算二叉树的深度
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number} 树的深度
 */
export function treeDepth(root) {
  if (root === null)
    return 0
  return Math.max(treeDepth(root.left), treeDepth(root.right)) + 1
}
