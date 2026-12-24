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
 * 二叉树前序遍历
 * @param root 二叉树根结点
 * @returns 前序遍历序列
 */
export function preorderTraversal(root: TreeNode | null): number[] {
  const result: number[] = []

  function dfs(node: TreeNode | null): void {
    if (node === null)
      return
    result.push(node.val)
    dfs(node.left)
    dfs(node.right)
  }

  dfs(root)
  return result
}
