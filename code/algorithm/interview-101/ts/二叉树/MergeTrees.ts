/**
 * 合并二叉树
 * 思路：两棵树同步递归，结点都存在时值相加，某棵树的结点为空时直接返回另一棵树的结点
 * 时间复杂度 O(m + n)，空间复杂度 O(h)，h 为树高
 */

class TreeNode {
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
 */
function mergeTrees(t1: TreeNode | null, t2: TreeNode | null): TreeNode | null {
  if (t1 === null)
    return t2
  if (t2 === null)
    return t1
  t1.val += t2.val
  t1.left = mergeTrees(t1.left, t2.left)
  t1.right = mergeTrees(t1.right, t2.right)
  return t1
}

/**
 * 二叉树前序遍历
 */
function preorder(root: TreeNode | null): number[] {
  const result: number[] = []

  /**
   * 递归收集结点值
   */
  function dfs(node: TreeNode | null): void {
    if (node === null)
      return
    result.push(node.val)
    dfs(node.left)
    dfs(node.right)
  }

  dfs(root)
  return result
}

// 第一棵树：{1, 3, 2, 5}，第二棵树：{2, 1, 3, null, 4, null, 7}
const t1: TreeNode = new TreeNode(1, new TreeNode(3, new TreeNode(5), null), new TreeNode(2))
const t2: TreeNode = new TreeNode(2, new TreeNode(1, null, new TreeNode(4)), new TreeNode(3, null, new TreeNode(7)))
const merged: TreeNode | null = mergeTrees(t1, t2)
console.log(`合并后的前序遍历：[${preorder(merged).join(', ')}]`)
