export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 求二叉树的镜像
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {TreeNode | null} 镜像后的二叉树根结点
 */
export function mirrorTree(root) {
  if (root === null)
    return null
  const left = mirrorTree(root.left)
  const right = mirrorTree(root.right)
  root.left = right
  root.right = left
  return root
}
