export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 合并两棵二叉树
 * @param {TreeNode | null} t1 第一棵二叉树根结点
 * @param {TreeNode | null} t2 第二棵二叉树根结点
 * @returns {TreeNode | null} 合并后的二叉树根结点
 */
export function mergeTrees(t1, t2) {
  if (t1 === null)
    return t2
  if (t2 === null)
    return t1
  t1.val += t2.val
  t1.left = mergeTrees(t1.left, t2.left)
  t1.right = mergeTrees(t1.right, t2.right)
  return t1
}
