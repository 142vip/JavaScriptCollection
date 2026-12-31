/**
 * 二叉树的最大深度
 * 思路：递归求左右子树的最大深度，取较大值再加一即为当前子树的深度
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
 * 求二叉树的最大深度
 */
function maxDepth(root: TreeNode | null): number {
  if (root === null)
    return 0
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right))
}

// 构造示例用的二叉树：{1, 2, 3, 4, 5}
const root: TreeNode = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
console.log(`二叉树的最大深度：${maxDepth(root)}`)
