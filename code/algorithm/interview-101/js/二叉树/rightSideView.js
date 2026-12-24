export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 输出二叉树的右视图
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number[]} 从右侧能看到的结点值
 */
export function rightSideView(root) {
  const result = []
  if (root === null)
    return result
  const queue = [root]
  while (queue.length > 0) {
    const size = queue.length
    for (let i = 0; i < size; i++) {
      const node = queue.shift()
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
