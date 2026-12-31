/**
 * 二叉树的右视图
 * 思路：层序遍历每层结点，每层最后一个结点即为从右侧能看到的结点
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
 * 输出二叉树的右视图
 */
function rightSideView(root: TreeNode | null): number[] {
  const result: number[] = []
  if (root === null)
    return result
  const queue: TreeNode[] = [root]
  let head: number = 0
  while (head < queue.length) {
    const size: number = queue.length - head
    for (let i: number = 0; i < size; i++) {
      const node: TreeNode = queue[head]
      head += 1
      // 当前层的最后一个结点即右视图中的结点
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

// 构造示例用的二叉树：{1, 2, 3, 4, 5}
const root: TreeNode = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
const result: number[] = rightSideView(root)
console.log(`右视图：[${result.join(', ')}]`)
