export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 二叉树前序遍历
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number[]} 前序遍历序列
 */
export function preorderTraversal(root) {
  const result = []

  function dfs(node) {
    if (node === null)
      return
    result.push(node.val)
    dfs(node.left)
    dfs(node.right)
  }

  dfs(root)
  return result
}
