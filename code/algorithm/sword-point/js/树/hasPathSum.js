export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 判断是否存在根到叶子的路径和等于 sum
 * @param {TreeNode | null} root 二叉树根结点
 * @param {number} sum 目标和
 * @returns {boolean} 是否存在满足条件的路径
 */
export function hasPathSum(root, sum) {
  if (root === null)
    return false
  // 叶子结点：直接比较当前值
  if (root.left === null && root.right === null)
    return root.val === sum
  return hasPathSum(root.left, sum - root.val) || hasPathSum(root.right, sum - root.val)
}
