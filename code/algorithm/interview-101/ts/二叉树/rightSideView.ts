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
 * 输出二叉树的右视图
 * @param root 二叉树根结点
 * @returns 从右侧能看到的结点值
 */
export function rightSideView(root: TreeNode | null): number[] {
  const result: number[] = []
  if (root === null)
    return result
  const queue: TreeNode[] = [root]
  while (queue.length > 0) {
    const size = queue.length
    for (let i = 0; i < size; i++) {
      const node = queue.shift()
      if (node === undefined)
        continue
      if (i === size - 1)
        result.push(node.val)
      if (node.left !== null)
        queue.push(node.left)
      if (node.right !== null)
        queue.push(node.right)
    }
  }
  return result
}
