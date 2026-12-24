export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 按层打印二叉树，每层一行
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number[][]} 每层的结点值
 */
export function print(root) {
  if (root === null)
    return []
  const result = []
  const queue = [root]
  while (queue.length > 0) {
    // 先固定当前层结点数
    const size = queue.length
    const level = []
    for (let i = 0; i < size; i++) {
      const node = queue.shift()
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
