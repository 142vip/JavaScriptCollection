export class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null

  constructor(val: number, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 判断是否存在根到叶子的路径和等于 sum
 * @param root 二叉树根结点
 * @param sum 目标和
 * @returns 是否存在满足条件的路径
 */
export function hasPathSum(root: TreeNode | null, sum: number): boolean {
  if (root === null)
    return false
  // 叶子结点：直接比较当前值
  if (root.left === null && root.right === null)
    return root.val === sum
  return hasPathSum(root.left, sum - root.val) || hasPathSum(root.right, sum - root.val)
}
