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
 * 求二叉树的最大深度
 * @param root 二叉树根结点
 * @returns 最大深度
 */
export function maxDepth(root: TreeNode | null): number {
  if (root === null)
    return 0
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right))
}
