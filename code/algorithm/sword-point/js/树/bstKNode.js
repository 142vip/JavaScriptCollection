export class TreeNode {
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
export function bstKNode(root, k) {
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
