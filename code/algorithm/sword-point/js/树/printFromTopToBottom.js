export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 从上往下打印二叉树
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number[]} 层序遍历结果
 */
export function printFromTopToBottom(root) {
  if (root === null)
    return []
  const result = []
  const queue = [root]
  while (queue.length > 0) {
    const node = queue.shift()
    result.push(node.val)
    // 先左后右入队
    if (node.left !== null)
      queue.push(node.left)
    if (node.right !== null)
      queue.push(node.right)
  }
  return result
}
