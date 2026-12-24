export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 二叉树的层序遍历
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number[][]} 按层分组的遍历结果
 */
export function levelOrder(root) {
  if (root === null)
    return []

  const result = []
  const queue = [root]
  let head = 0
  while (head < queue.length) {
    const level = []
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
