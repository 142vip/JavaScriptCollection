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
 * 从上往下打印二叉树
 * @param root 二叉树根结点
 * @returns 层序遍历结果
 */
export function printFromTopToBottom(root: TreeNode | null): number[] {
  if (root === null)
    return []
  const result: number[] = []
  const queue: TreeNode[] = [root]
  while (queue.length > 0) {
    const node = queue.shift() as TreeNode
    result.push(node.val)
    // 先左后右入队
    if (node.left !== null)
      queue.push(node.left)
    if (node.right !== null)
      queue.push(node.right)
  }
  return result
}
