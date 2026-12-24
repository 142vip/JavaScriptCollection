export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 统计二叉树中和为 sum 的向下路径条数
 * @param {TreeNode | null} root 二叉树根结点
 * @param {number} sum 目标和
 * @returns {number} 路径条数
 */
export function findPathSumThree(root, sum) {
  let count = 0
  const prefixCount = new Map([[0, 1]])

  function dfs(node, prefix) {
    if (node === null)
      return
    const current = prefix + node.val
    // 当前前缀和减去 sum 出现过几次，就有几条路径以当前结点结尾
    count += prefixCount.get(current - sum) || 0
    prefixCount.set(current, (prefixCount.get(current) || 0) + 1)
    dfs(node.left, current)
    dfs(node.right, current)
    // 离开当前子树时恢复计数
    const previous = prefixCount.get(current) || 0
    if (previous <= 1)
      prefixCount.delete(current)
    else
      prefixCount.set(current, previous - 1)
  }

  dfs(root, 0)
  return count
}
