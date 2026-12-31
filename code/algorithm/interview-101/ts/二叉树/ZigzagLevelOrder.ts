/**
 * 二叉树的之字形层序遍历
 * 思路：在层序遍历的基础上，从第二层开始交替将每层结果反转
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

class TreeNode {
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
 * 二叉树之字形层序遍历
 */
function zigzagLevelOrder(root: TreeNode | null): number[][] {
  if (root === null)
    return []
  const result: number[][] = []
  const queue: TreeNode[] = [root]
  let head: number = 0
  while (head < queue.length) {
    const size: number = queue.length - head
    const level: number[] = []
    for (let i: number = 0; i < size; i++) {
      const node: TreeNode = queue[head]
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
const root: TreeNode = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
const result: number[][] = zigzagLevelOrder(root)
const text: string = result.map((level: number[]): string => `[${level.join(', ')}]`).join(', ')
console.log(`之字形层序遍历结果：[${text}]`)
