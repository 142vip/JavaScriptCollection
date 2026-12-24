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
 * 判断 rootB 是否为 rootA 的子结构
 * @param pRoot1 树 A 的根结点
 * @param pRoot2 树 B 的根结点
 * @returns 是否为子结构
 */
export function hasSubtree(pRoot1: TreeNode | null, pRoot2: TreeNode | null): boolean {
  if (pRoot1 === null || pRoot2 === null)
    return false
  return isSame(pRoot1, pRoot2)
    || hasSubtree(pRoot1.left, pRoot2)
    || hasSubtree(pRoot1.right, pRoot2)
}

/**
 * 判断两棵树从当前结点开始是否结构相同
 * @param a 树 A 的结点
 * @param b 树 B 的结点
 * @returns 是否匹配
 */
function isSame(a: TreeNode | null, b: TreeNode | null): boolean {
  if (b === null)
    return true
  if (a === null)
    return false
  if (a.val !== b.val)
    return false
  return isSame(a.left, b.left) && isSame(a.right, b.right)
}
