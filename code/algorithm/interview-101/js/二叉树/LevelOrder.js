/**
 * 二叉树的层序遍历
 * 思路：借助队列逐层遍历，每轮记录当前层结点个数并收集该层的结点值
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 二叉树层序遍历
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number[][]} 按层分组的结点值
 */
function levelOrder(root) {
  if (root === null)
    return []
  const result = []
  const queue = [root]
  let head = 0
  while (head < queue.length) {
    const size = queue.length - head
    const level = []
    for (let i = 0; i < size; i++) {
      const node = queue[head]
      head += 1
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

// 构造示例用的二叉树：{1, 2, 3, 4, 5}
const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
const result = levelOrder(root)
const text = result.map(level => `[${level.join(', ')}]`).join(', ')
console.log(`层序遍历结果：[${text}]`)
