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
 * 求二叉树的高度，不平衡时返回 -1
 * @param node 当前结点
 * @returns 子树高度或 -1
 */
function height(node: TreeNode | null): number {
  if (node === null)
    return 0
  const left = height(node.left)
  if (left === -1)
    return -1
  const right = height(node.right)
  if (right === -1)
    return -1
  if (Math.abs(left - right) > 1)
    return -1
  return Math.max(left, right) + 1
}

/**
 * 判断是不是平衡二叉树
 * @param root 二叉树根结点
 * @returns 是否是平衡二叉树
 */
export function isBalanced(root: TreeNode | null): boolean {
  return height(root) !== -1
}
