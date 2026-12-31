/**
 * 二叉树的之字形层序遍历
 * 思路：在层序遍历的基础上，从第二层开始交替将每层结果反转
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
 * 二叉树之字形层序遍历
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number[][]} 按层分组、奇数层反向的遍历结果
 */
function zigzagLevelOrder(root) {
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
    // 第二层开始交替反向
    if (result.length % 2 === 1)
      level.reverse()
    result.push(level)
  }
  return result
}

// 构造示例用的二叉树：{1, 2, 3, 4, 5}
const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
const result = zigzagLevelOrder(root)
const text = result.map(level => `[${level.join(', ')}]`).join(', ')
console.log(`之字形层序遍历结果：[${text}]`)
