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
 * 求二叉树的镜像
 * @param root 二叉树根结点
 * @returns 镜像后的二叉树根结点
 */
export function mirrorTree(root: TreeNode | null): TreeNode | null {
  if (root === null)
    return null
  const left = mirrorTree(root.left)
  const right = mirrorTree(root.right)
  root.left = right
  root.right = left
  return root
}
