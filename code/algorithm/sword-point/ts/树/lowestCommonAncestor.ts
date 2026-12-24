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
 * 二叉搜索树中两个结点的最近公共祖先
 * @param root 二叉搜索树根结点
 * @param p 第一个结点的值
 * @param q 第二个结点的值
 * @returns 最近公共祖先结点的值
 */
export function lowestCommonAncestor(root: TreeNode | null, p: number, q: number): number {
  let node: TreeNode | null = root
  while (node !== null) {
    if (p < node.val && q < node.val) {
      node = node.left
    }
    else if (p > node.val && q > node.val) {
      node = node.right
    }
    else {
      // 两点分居两侧，或者其中一个就是当前结点
      return node.val
    }
  }
  return -1
}
