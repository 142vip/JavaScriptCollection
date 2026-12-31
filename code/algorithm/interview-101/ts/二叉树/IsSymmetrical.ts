/**
 * 对称的二叉树
 * 思路：对称意味着左右子树互为镜像，递归比较左子树的左孩子与右子树的右孩子、左子树的右孩子与右子树的左孩子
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
 * 判断两棵子树是否互为镜像
 */
function isMirror(a: TreeNode | null, b: TreeNode | null): boolean {
  if (a === null && b === null)
    return true
  if (a === null || b === null)
    return false
  return a.val === b.val && isMirror(a.left, b.right) && isMirror(a.right, b.left)
}

/**
 * 判断二叉树是否对称
 */
function isSymmetrical(root: TreeNode | null): boolean {
  if (root === null)
    return true
  return isMirror(root.left, root.right)
}

// 对称的二叉树：{1, 2, 2, 3, 4, 4, 3}
const symmetric: TreeNode = new TreeNode(1, new TreeNode(2, new TreeNode(3), new TreeNode(4)), new TreeNode(2, new TreeNode(4), new TreeNode(3)))
// 不对称的二叉树：{1, 2, 2, null, 3, null, 3}
const asymmetric: TreeNode = new TreeNode(1, new TreeNode(2, null, new TreeNode(3)), new TreeNode(2, null, new TreeNode(3)))
console.log(`二叉树 [1, 2, 2, 3, 4, 4, 3] 是否对称：${isSymmetrical(symmetric)}`)
console.log(`二叉树 [1, 2, 2, null, 3, null, 3] 是否对称：${isSymmetrical(asymmetric)}`)
