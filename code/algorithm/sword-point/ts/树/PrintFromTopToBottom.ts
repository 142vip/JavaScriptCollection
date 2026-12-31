/**
 * 从上往下打印二叉树
 * 思路：用队列做层序遍历，每个结点出队时把其左右孩子依次入队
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
 * 从上往下打印二叉树
 */
function printFromTopToBottom(root: TreeNode | null): number[] {
  if (root === null)
    return []
  const result: number[] = []
  const queue: TreeNode[] = [root]
  while (queue.length > 0) {
    const node: TreeNode = queue.shift()!
    result.push(node.val)
    // 先左后右入队
    if (node.left !== null)
      queue.push(node.left)
    if (node.right !== null)
      queue.push(node.right)
  }
  return result
}

// 构造示例用的二叉树：{1, 2, 3, 4, 5}
const root: TreeNode = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
console.log(`层序遍历结果：[${printFromTopToBottom(root).join(', ')}]`)
