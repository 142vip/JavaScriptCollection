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
 * 在二叉树中找到两个节点的最近公共祖先
 * @param root 二叉树根结点
 * @param p 结点 p
 * @param q 结点 q
 * @returns 最近公共祖先结点
 */
export function lowestCommonAncestor(root: TreeNode | null, p: TreeNode, q: TreeNode): TreeNode | null {
  if (root === null || root === p || root === q)
    return root
  const left = lowestCommonAncestor(root.left, p, q)
  const right = lowestCommonAncestor(root.right, p, q)
  if (left !== null && right !== null)
    return root
  return left !== null ? left : right
}
