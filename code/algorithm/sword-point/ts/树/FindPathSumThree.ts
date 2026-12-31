/**
 * 二叉树中和为某一值的路径（任意结点出发向下）
 * 思路：DFS 维护根到当前结点的前缀和，用哈希表记录祖先链上前缀和出现的次数
 * 时间复杂度 O(n)，空间复杂度 O(n)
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
 * 统计二叉树中和为 sum 的向下路径条数
 */
function findPathSumThree(root: TreeNode | null, sum: number): number {
  let count: number = 0
  const prefixCount: Map<number, number> = new Map()
  prefixCount.set(0, 1)

  /**
   * DFS 统计路径条数
   */
  function dfs(node: TreeNode | null, prefix: number): void {
    if (node === null)
      return
    const current: number = prefix + node.val
    // 当前前缀和减去 sum 出现过几次，就有几条路径以当前结点结尾
    count += prefixCount.get(current - sum) || 0
    prefixCount.set(current, (prefixCount.get(current) || 0) + 1)
    dfs(node.left, current)
    dfs(node.right, current)
    // 离开当前子树时恢复计数
    const previous: number = prefixCount.get(current) || 0
    if (previous <= 1)
      prefixCount.delete(current)
    else
      prefixCount.set(current, previous - 1)
  }

  dfs(root, 0)
  return count
}

// 构造示例用的二叉树：{10, 5, -3, 3, 2, null, 11, 3, -2, null, 1}
const root: TreeNode = new TreeNode(10, new TreeNode(5, new TreeNode(3, new TreeNode(3), new TreeNode(-2)), new TreeNode(2, null, new TreeNode(1))), new TreeNode(-3, null, new TreeNode(11)))
console.log(`和为 8 的路径条数：${findPathSumThree(root, 8)}`)
