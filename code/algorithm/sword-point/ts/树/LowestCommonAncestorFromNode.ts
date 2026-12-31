/**
 * 二叉树中两个结点的最近公共祖先
 * 思路：后序遍历，遇到目标结点直接返回；左右子树各返回一个结点时当前结点就是最近公共祖先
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
 * 在二叉树中寻找两个结点的最近公共祖先
 */
function find(node: TreeNode | null, o1: number, o2: number): TreeNode | null {
  if (node === null)
    return null
  if (node.val === o1 || node.val === o2)
    return node
  const left: TreeNode | null = find(node.left, o1, o2)
  const right: TreeNode | null = find(node.right, o1, o2)
  // 左右子树各找到一个，当前结点就是最近公共祖先
  if (left !== null && right !== null)
    return node
  return left !== null ? left : right
}

/**
 * 在二叉树中寻找两个结点的最近公共祖先
 */
function lowestCommonAncestorFromNode(root: TreeNode | null, o1: number, o2: number): number {
  const result: TreeNode | null = find(root, o1, o2)
  return result === null ? -1 : result.val
}

// 构造示例用的二叉树：{3, 5, 1, 6, 2, 0, 8, null, null, 7, 4}
const root: TreeNode = new TreeNode(3, new TreeNode(5, new TreeNode(6), new TreeNode(2, new TreeNode(7), new TreeNode(4))), new TreeNode(1, new TreeNode(0), new TreeNode(8)))
console.log(`结点 5 和 1 的最近公共祖先：${lowestCommonAncestorFromNode(root, 5, 1)}`)
