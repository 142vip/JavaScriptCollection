export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 二叉树后序遍历
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number[]} 后序遍历序列
 */
export function postorderTraversal(root) {
  const result = []

  function dfs(node) {
    if (node === null)
      return
    dfs(node.left)
    dfs(node.right)
    result.push(node.val)
  }

  dfs(root)
  return result
}
