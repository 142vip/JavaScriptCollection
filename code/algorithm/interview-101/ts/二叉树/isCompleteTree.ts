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
 * 判断是不是完全二叉树
 * @param root 二叉树根结点
 * @returns 是否是完全二叉树
 */
export function isCompleteTree(root: TreeNode | null): boolean {
  if (root === null)
    return true
  const queue: Array<TreeNode | null> = [root]
  let missing = false
  while (queue.length > 0) {
    const current = queue.shift()
    if (current === undefined)
      break
    if (current === null) {
      missing = true
      continue
    }
    if (missing)
      return false
    queue.push(current.left, current.right)
  }
  return true
}
