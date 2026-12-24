export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 找出所有根结点到叶子结点路径和等于 target 的路径
 * @param {TreeNode | null} root 二叉树根结点
 * @param {number} target 目标和
 * @returns {number[][]} 所有满足条件的路径
 */
export function findPath(root, target) {
  const result = []
  const path = []

  function dfs(node, remain) {
    if (node === null)
      return
    path.push(node.val)
    const rest = remain - node.val
    if (node.left === null && node.right === null && rest === 0)
      result.push([...path])
    dfs(node.left, rest)
    dfs(node.right, rest)
    path.pop()
  }

  dfs(root, target)
  return result
}
