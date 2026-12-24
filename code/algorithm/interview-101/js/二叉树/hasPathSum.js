export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 判断二叉树中是否存在一条从根结点到叶子结点的路径，使路径上所有结点值之和等于目标值
 * @param {TreeNode | null} root 二叉树根结点
 * @param {number} sum 目标和
 * @returns {boolean} 是否存在这样的路径
 */
export function hasPathSum(root, sum) {
  if (root === null)
    return false
  // 叶子结点：路径已经走完，判断剩余目标是否等于当前值
  if (root.left === null && root.right === null)
    return root.val === sum
  return hasPathSum(root.left, sum - root.val) || hasPathSum(root.right, sum - root.val)
}
