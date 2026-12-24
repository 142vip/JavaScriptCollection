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
 * 计算二叉树的深度
 * @param root 二叉树根结点
 * @returns 树的深度
 */
export function treeDepth(root: TreeNode | null): number {
  if (root === null)
    return 0
  return Math.max(treeDepth(root.left), treeDepth(root.right)) + 1
}
