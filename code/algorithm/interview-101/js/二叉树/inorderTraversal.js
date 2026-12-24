export class TreeNode {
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
export function inorderTraversal(root) {
  const result = []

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
