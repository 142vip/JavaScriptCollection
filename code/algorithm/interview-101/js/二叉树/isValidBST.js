export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 判断二叉树是否为二叉搜索树
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {boolean} 是否为二叉搜索树
 */
export function isValidBST(root) {
  function validate(node, low, high) {
    if (node === null)
      return true
    // 当前结点必须在 (low, high) 开区间内
    if (low !== null && node.val <= low)
      return false
    if (high !== null && node.val >= high)
      return false
    return validate(node.left, low, node.val) && validate(node.right, node.val, high)
  }

  return validate(root, null, null)
}
