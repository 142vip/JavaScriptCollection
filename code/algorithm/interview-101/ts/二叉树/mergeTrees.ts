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
 * 合并两棵二叉树
 * @param t1 第一棵二叉树根结点
 * @param t2 第二棵二叉树根结点
 * @returns 合并后的二叉树根结点
 */
export function mergeTrees(t1: TreeNode | null, t2: TreeNode | null): TreeNode | null {
  if (t1 === null)
    return t2
  if (t2 === null)
    return t1
  t1.val += t2.val
  t1.left = mergeTrees(t1.left, t2.left)
  t1.right = mergeTrees(t1.right, t2.right)
  return t1
}
