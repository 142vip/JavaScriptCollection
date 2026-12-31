/**
 * 二叉树的最近公共祖先
 * 思路：后序遍历递归查找，左右子树分别返回找到的结点，若左右都非空则当前结点即为最近公共祖先，否则返回非空的一侧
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
 * 在二叉树中找到两个结点的最近公共祖先
 */
function lowestCommonAncestor(root: TreeNode | null, p: TreeNode, q: TreeNode): TreeNode | null {
  if (root === null || root === p || root === q)
    return root
  const left: TreeNode | null = lowestCommonAncestor(root.left, p, q)
  const right: TreeNode | null = lowestCommonAncestor(root.right, p, q)
  if (left !== null && right !== null)
    return root
  return left !== null ? left : right
}

/**
 * 按结点值在树中查找结点
 */
function findNode(root: TreeNode | null, val: number): TreeNode | null {
  if (root === null)
    return null
  if (root.val === val)
    return root
  return findNode(root.left, val) || findNode(root.right, val)
}

// 构造示例用的二叉树：{3, 5, 1, 6, 2, 0, 8, null, null, 7, 4}
const root: TreeNode = new TreeNode(3, new TreeNode(5, new TreeNode(6), new TreeNode(2, new TreeNode(7), new TreeNode(4))), new TreeNode(1, new TreeNode(0), new TreeNode(8)))
const node5: TreeNode | null = findNode(root, 5)
const node1: TreeNode | null = findNode(root, 1)
const node4: TreeNode | null = findNode(root, 4)
const first: TreeNode | null = lowestCommonAncestor(root, node5!, node1!)
const second: TreeNode | null = lowestCommonAncestor(root, node5!, node4!)
console.log(`结点 5 和结点 1 的最近公共祖先：${first!.val}`)
console.log(`结点 5 和结点 4 的最近公共祖先：${second!.val}`)
