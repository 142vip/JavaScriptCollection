export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 判断是不是完全二叉树
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {boolean} 是否是完全二叉树
 */
export function isCompleteTree(root) {
  if (root === null)
    return true
  const queue = [root]
  let missing = false
  while (queue.length > 0) {
    const current = queue.shift()
    if (current === null) {
      missing = true
      continue
    }
    if (missing)
      return false
    queue.push(current.left, current.right)
  }
  return true
}
