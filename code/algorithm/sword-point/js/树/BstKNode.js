/**
 * 二叉搜索树中第 k 小的结点
 * 思路：中序遍历二叉搜索树得到递增序列，遍历到第 k 个结点即为答案
 * 时间复杂度 O(h + k)，空间复杂度 O(h)，h 为树高
 */

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 二叉搜索树中第 k 小的结点
 * @param {TreeNode | null} root 二叉搜索树根结点
 * @param {number} k 第 k 小（从 1 开始）
 * @returns {TreeNode | null} 第 k 小的结点
 */
function bstKNode(root, k) {
  if (root === null || k <= 0)
    return null

  const stack = []
  let current = root
  while (current !== null || stack.length > 0) {
    // 一路向左，压入所有左子树的根
    while (current !== null) {
      stack.push(current)
      current = current.left
    }
    const node = stack.pop()
    k--
    if (k === 0)
      return node
    current = node.right
  }
  return null
}

// 构造示例用的二叉搜索树：5(3(2, 4), 7(6, 8))
const root = new TreeNode(5, new TreeNode(3, new TreeNode(2), new TreeNode(4)), new TreeNode(7, new TreeNode(6), new TreeNode(8)))
const node = bstKNode(root, 3)
console.log(`第 3 小的结点：${node === null ? 'null' : node.val}`)
