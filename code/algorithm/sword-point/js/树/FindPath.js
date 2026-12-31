/**
 * 二叉树中和为某一值的路径
 * 思路：DFS 遍历时维护当前路径和剩余目标值，到达叶子且剩余值为 0 时记录整条路径
 * 时间复杂度 O(n^2)（最坏情况需要复制所有路径），空间复杂度 O(n)
 */

class TreeNode {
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
function findPath(root, target) {
  const result = []
  const path = []

  /**
   * DFS 收集路径
   * @param {TreeNode | null} node 当前结点
   * @param {number} remain 剩余目标和
   */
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

// 构造示例用的二叉树：{5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1}
const root = new TreeNode(5, new TreeNode(4, new TreeNode(11, new TreeNode(7), new TreeNode(2))), new TreeNode(8, new TreeNode(13), new TreeNode(4, new TreeNode(5), new TreeNode(1))))
const paths = findPath(root, 22)
const text = paths.map(path => `[${path.join(', ')}]`).join(', ')
console.log(`路径为：[${text}]`)
