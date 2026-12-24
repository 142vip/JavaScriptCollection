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
 * 在二叉树中寻找两个结点的最近公共祖先
 * @param node 当前结点
 * @param o1 结点值 1
 * @param o2 结点值 2
 * @returns 找到的祖先结点
 */
function find(node: TreeNode | null, o1: number, o2: number): TreeNode | null {
  if (node === null)
    return null
  if (node.val === o1 || node.val === o2)
    return node
  const left = find(node.left, o1, o2)
  const right = find(node.right, o1, o2)
  // 左右子树各找到一个，当前结点就是最近公共祖先
  if (left !== null && right !== null)
    return node
  return left ?? right
}

/**
 * 在二叉树中寻找两个结点的最近公共祖先
 * @param root 二叉树根结点
 * @param o1 结点值 1
 * @param o2 结点值 2
 * @returns 最近公共祖先结点的值
 */
export function lowestCommonAncestorFromNode(root: TreeNode | null, o1: number, o2: number): number {
  const result = find(root, o1, o2)
  return result === null ? -1 : result.val
}
