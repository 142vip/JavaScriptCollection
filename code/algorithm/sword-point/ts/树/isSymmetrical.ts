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
 * 判断两棵树是否互为镜像
 * @param a 左子树结点
 * @param b 右子树结点
 * @returns 是否互为镜像
 */
function compare(a: TreeNode | null, b: TreeNode | null): boolean {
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
 * @param root 二叉树根结点
 * @returns 是否对称
 */
export function isSymmetrical(root: TreeNode | null): boolean {
  if (root === null)
    return true
  return compare(root.left, root.right)
}
