/**
 * 把二叉树打印成多行
 * 思路：层序遍历，每一轮先记录当前队列长度作为本层结点数，处理完这一批结点后收集为一层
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
 * 按层打印二叉树，每层一行
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number[][]} 每层的结点值
 */
function print(root) {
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

// 构造示例用的二叉树：{1, 2, 3, 4, 5}
const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
const levels = print(root)
const text = levels.map(level => `[${level.join(', ')}]`).join(', ')
console.log(`按层打印结果：[${text}]`)
