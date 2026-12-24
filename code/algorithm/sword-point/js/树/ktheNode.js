export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 二叉搜索树中第 k 大的结点值
 * @param {TreeNode | null} root 二叉搜索树根结点
 * @param {number} k 第 k 大（从 1 开始）
 * @returns {number} 第 k 大的结点值，不存在时返回 -1
 */
export function kthLargest(root, k) {
  if (root === null || k <= 0)
    return -1

  const stack = []
  let current = root
  let count = 0
  while (current !== null || stack.length > 0) {
    // 一路向右，得到降序遍历
    while (current !== null) {
      stack.push(current)
      current = current.right
    }
    const node = stack.pop()
    count++
    if (count === k)
      return node.val
    current = node.left
  }
  return -1
}
