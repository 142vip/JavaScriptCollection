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
 * 按层打印二叉树，每层一行
 * @param root 二叉树根结点
 * @returns 每层的结点值
 */
export function print(root: TreeNode | null): number[][] {
  if (root === null)
    return []
  const result: number[][] = []
  const queue: TreeNode[] = [root]
  while (queue.length > 0) {
    // 先固定当前层结点数
    const size = queue.length
    const level: number[] = []
    for (let i = 0; i < size; i++) {
      const node = queue.shift() as TreeNode
      level.push(node.val)
      if (node.left !== null)
        queue.push(node.left)
      if (node.right !== null)
        queue.push(node.right)
    }
    result.push(level)
  }
  return result
}
