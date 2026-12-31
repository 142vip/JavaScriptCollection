/**
 * 二叉搜索树的第 k 大节点
 * 思路：反向中序遍历（右-根-左）得到递减序列，遍历到第 k 个结点即为答案
 * 时间复杂度 O(h + k)，空间复杂度 O(h)，h 为树高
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
 * 二叉搜索树中第 k 大的结点值，不存在时返回 -1
 */
function kthLargest(root: TreeNode | null, k: number): number {
  if (root === null || k <= 0)
    return -1

  const stack: TreeNode[] = []
  let current: TreeNode | null = root
  let count: number = 0
  while (current !== null || stack.length > 0) {
    // 一路向右，得到降序遍历
    while (current !== null) {
      stack.push(current)
      current = current.right
    }
    const node: TreeNode = stack.pop()!
    count++
    if (count === k)
      return node.val
    current = node.left
  }
  return -1
}

// 构造示例用的二叉搜索树：5(3(2, 4), 7(6, 8))
const root: TreeNode = new TreeNode(5, new TreeNode(3, new TreeNode(2), new TreeNode(4)), new TreeNode(7, new TreeNode(6), new TreeNode(8)))
console.log(`第 3 大的结点值：${kthLargest(root, 3)}`)
