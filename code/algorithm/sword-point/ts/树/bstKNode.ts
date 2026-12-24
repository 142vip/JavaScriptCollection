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
 * 二叉搜索树中第 k 小的结点
 * @param root 二叉搜索树根结点
 * @param k 第 k 小（从 1 开始）
 * @returns 第 k 小的结点
 */
export function bstKNode(root: TreeNode | null, k: number): TreeNode | null {
  if (root === null || k <= 0)
    return null

  const stack: TreeNode[] = []
  let current: TreeNode | null = root
  while (current !== null || stack.length > 0) {
    // 一路向左，压入所有左子树的根
    while (current !== null) {
      stack.push(current)
      current = current.left
    }
    const node = stack.pop()
    if (!node)
      break
    k--
    if (k === 0)
      return node
    current = node.right
  }
  return null
}
