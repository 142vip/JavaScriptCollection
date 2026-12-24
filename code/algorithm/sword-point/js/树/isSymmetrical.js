export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 判断两棵树是否互为镜像
 * @param {TreeNode | null} a 左子树结点
 * @param {TreeNode | null} b 右子树结点
 * @returns {boolean} 是否互为镜像
 */
function compare(a, b) {
  if (a === null && b === null)
    return true
  if (a === null || b === null)
    return false
  if (a.val !== b.val)
    return false
  return compare(a.left, b.right) && compare(a.right, b.left)
}

/**
 * 判断二叉树是否对称
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {boolean} 是否对称
 */
export function isSymmetrical(root) {
  if (root === null)
    return true
  return compare(root.left, root.right)
}
