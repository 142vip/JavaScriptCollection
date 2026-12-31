/**
 * 二叉树的深度
 * 思路：递归求左右子树深度的较大值，再加 1 得到当前子树的深度
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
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
 * 计算二叉树的深度
 */
function treeDepth(root: TreeNode | null): number {
  if (root === null)
    return 0
  return Math.max(treeDepth(root.left), treeDepth(root.right)) + 1
}

// 构造示例用的二叉树：{1, 2, 3, 4}
const root: TreeNode = new TreeNode(1, new TreeNode(2, new TreeNode(4)), new TreeNode(3))
console.log(`二叉树的深度：${treeDepth(root)}`)
