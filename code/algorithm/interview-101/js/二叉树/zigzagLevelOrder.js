export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 二叉树的之字形层序遍历
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number[][]} 按层分组、奇数层反向的遍历结果
 */
export function zigzagLevelOrder(root) {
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
    // 第二层开始交替反向
    if (result.length % 2 === 1)
      level.reverse()
    result.push(level)
  }
  return result
}
