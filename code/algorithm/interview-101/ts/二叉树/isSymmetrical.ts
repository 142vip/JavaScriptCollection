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
 * 比较两棵子树是否互为镜像
 * @param a 左子树结点
 * @param b 右子树结点
 * @returns 是否互为镜像
 */
function isMirror(a: TreeNode | null, b: TreeNode | null): boolean {
  if (a === null && b === null)
    return true
  if (a === null || b === null)
    return false
  if (a.val !== b.val)
    return false
  return isMirror(a.left, b.right) && isMirror(a.right, b.left)
}

/**
 * 判断二叉树是否是对称的
 * @param root 二叉树根结点
 * @returns 是否对称
 */
export function isSymmetrical(root: TreeNode | null): boolean {
  if (root === null)
    return true
  return isMirror(root.left, root.right)
}
