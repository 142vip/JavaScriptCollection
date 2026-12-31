/**
 * 二叉树中和为某一值的路径（必须到叶子）
 * 思路：递归时用目标和减去当前结点值，到达叶子时判断剩余值是否等于该结点值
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
 * 判断是否存在根到叶子的路径和等于 sum
 * @param {TreeNode | null} root 二叉树根结点
 * @param {number} sum 目标和
 * @returns {boolean} 是否存在满足条件的路径
 */
function hasPathSum(root, sum) {
  if (root === null)
    return false
  // 叶子结点：直接比较当前值
  if (root.left === null && root.right === null)
    return root.val === sum
  return hasPathSum(root.left, sum - root.val) || hasPathSum(root.right, sum - root.val)
}

// 构造示例用的二叉树：{5, 4, 8, 11, null, 13, 4, 7, 2}
const root = new TreeNode(5, new TreeNode(4, new TreeNode(11, new TreeNode(7), new TreeNode(2))), new TreeNode(8, new TreeNode(13), new TreeNode(4)))
console.log(`是否存在路径和 22：${hasPathSum(root, 22)}`)
