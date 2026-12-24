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
 * 二叉搜索树的最近公共祖先
 * @param root 二叉搜索树根结点
 * @param p 结点 p
 * @param q 结点 q
 * @returns 最近公共祖先结点
 */
export function lowestCommonAncestorBST(root: TreeNode | null, p: TreeNode, q: TreeNode): TreeNode | null {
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
