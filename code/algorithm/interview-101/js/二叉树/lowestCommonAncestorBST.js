export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 二叉搜索树的最近公共祖先
 * @param {TreeNode | null} root 二叉搜索树根结点
 * @param {TreeNode} p 结点 p
 * @param {TreeNode} q 结点 q
 * @returns {TreeNode | null} 最近公共祖先结点
 */
export function lowestCommonAncestorBST(root, p, q) {
  let current = root
  while (current !== null) {
    if (current.val > p.val && current.val > q.val)
      current = current.left
    else if (current.val < p.val && current.val < q.val)
      current = current.right
    else
      return current
  }
  return null
}
