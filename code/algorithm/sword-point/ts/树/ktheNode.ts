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
 * 二叉搜索树中第 k 大的结点值
 * @param root 二叉搜索树根结点
 * @param k 第 k 大（从 1 开始）
 * @returns 第 k 大的结点值，不存在时返回 -1
 */
export function kthLargest(root: TreeNode | null, k: number): number {
  if (root === null || k <= 0)
    return -1

  const stack: TreeNode[] = []
  let current: TreeNode | null = root
  let count = 0
  while (current !== null || stack.length > 0) {
    // 一路向右，得到降序遍历
    while (current !== null) {
      stack.push(current)
      current = current.right
    }
    const node = stack.pop()
    if (!node)
      break
    count++
    if (count === k)
      return node.val
    current = node.left
  }
  return -1
}
