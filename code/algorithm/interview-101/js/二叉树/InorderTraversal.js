/**
 * 二叉树的中序遍历
 * 思路：递归按「左子树-根结点-右子树」的顺序收集结点值
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 二叉树中序遍历
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number[]} 中序遍历序列
 */
function inorderTraversal(root) {
  const result = []

  /**
   * 递归收集结点值
   * @param {TreeNode | null} node 当前结点
   */
  function dfs(node) {
    if (node === null)
      return
    dfs(node.left)
    result.push(node.val)
    dfs(node.right)
  }

  dfs(root)
  return result
}

// 构造示例用的二叉树：{1, 2, 3, 4, 5}
const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3))
const result = inorderTraversal(root)
console.log(`中序遍历结果：[${result.join(', ')}]`)
