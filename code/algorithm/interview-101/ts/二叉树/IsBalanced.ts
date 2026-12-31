/**
 * 判断是否为平衡二叉树
 * 思路：后序遍历求子树高度，任一子树左右高度差超过 1 或子树已不平衡时返回 -1 作为标记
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
 * 求子树高度，不平衡时返回 -1
 */
function height(node: TreeNode | null): number {
  if (node === null)
    return 0
  const left: number = height(node.left)
  if (left === -1)
    return -1
  const right: number = height(node.right)
  if (right === -1)
    return -1
  if (Math.abs(left - right) > 1)
    return -1
  return Math.max(left, right) + 1
}

/**
 * 判断二叉树是否为平衡二叉树
 */
function isBalanced(root: TreeNode | null): boolean {
  return height(root) !== -1
}

// 平衡二叉树：{1, 2, 3, 4, 5}
const balanced: TreeNode = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
// 不平衡二叉树：{1, 2, 3, 4, null, 5, null, 6}
const unbalanced: TreeNode = new TreeNode(1, new TreeNode(2, new TreeNode(4, new TreeNode(6), null), new TreeNode(5)), new TreeNode(3))
console.log(`平衡二叉树：${isBalanced(balanced)}`)
console.log(`不平衡二叉树：${isBalanced(unbalanced)}`)
