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
 * 找出所有根结点到叶子结点路径和等于 target 的路径
 * @param root 二叉树根结点
 * @param target 目标和
 * @returns 所有满足条件的路径
 */
export function findPath(root: TreeNode | null, target: number): number[][] {
  const result: number[][] = []
  const path: number[] = []

  function dfs(node: TreeNode | null, remain: number): void {
    if (node === null)
      return
    path.push(node.val)
    const rest = remain - node.val
    if (node.left === null && node.right === null && rest === 0)
      result.push([...path])
    dfs(node.left, rest)
    dfs(node.right, rest)
    path.pop()
  }

  dfs(root, target)
  return result
}
