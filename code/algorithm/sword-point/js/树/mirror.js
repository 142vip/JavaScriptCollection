export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 求二叉树的镜像（原地修改并返回根结点）
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {TreeNode | null} 镜像后的根结点
 */
export function mirror(root) {
  if (root === null)
    return null
  // 先分别镜像左右子树，再交换
  const left = mirror(root.left)
  const right = mirror(root.right)
  root.left = right
  root.right = left
  return root
}
