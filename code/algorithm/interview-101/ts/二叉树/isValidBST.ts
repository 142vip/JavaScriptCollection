export class TreeNode {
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
 * 判断二叉树是否为二叉搜索树
 * @param root 二叉树根结点
 * @returns 是否为二叉搜索树
 */
export function isValidBST(root: TreeNode | null): boolean {
  function validate(node: TreeNode | null, low: number | null, high: number | null): boolean {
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
