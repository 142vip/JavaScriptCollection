/**
 * 二叉树的前序遍历
 * 思路：递归按「根结点-左子树-右子树」的顺序收集结点值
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
 * 二叉树前序遍历
 */
function preorderTraversal(root: TreeNode | null): number[] {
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

// 构造示例用的二叉树：{1, 2, 3, 4, 5}
const root: TreeNode = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
const result: number[] = preorderTraversal(root)
console.log(`前序遍历结果：[${result.join(', ')}]`)
