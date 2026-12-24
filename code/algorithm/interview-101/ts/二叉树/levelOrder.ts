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
 * 二叉树的层序遍历
 * @param root 二叉树根结点
 * @returns 按层分组的遍历结果
 */
export function levelOrder(root: TreeNode | null): number[][] {
  if (root === null)
    return []

  const result: number[][] = []
  const queue: TreeNode[] = [root]
  let head = 0
  while (head < queue.length) {
    const level: number[] = []
    const size = queue.length - head
    for (let i = 0; i < size; i++) {
      const node = queue[head]
      head++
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
