export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 在二叉树中找到两个节点的最近公共祖先
 * @param {TreeNode | null} root 二叉树根结点
 * @param {TreeNode} p 结点 p
 * @param {TreeNode} q 结点 q
 * @returns {TreeNode | null} 最近公共祖先结点
 */
export function lowestCommonAncestor(root, p, q) {
  if (root === null || root === p || root === q)
    return root
  const left = lowestCommonAncestor(root.left, p, q)
  const right = lowestCommonAncestor(root.right, p, q)
  if (left !== null && right !== null)
    return root
  return left !== null ? left : right
}
