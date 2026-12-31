/**
 * 验证二叉搜索树
 * 思路：递归校验每个结点的值是否落在由祖先结点决定的上下界开区间内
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
 * 判断二叉树是否为二叉搜索树
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {boolean} 是否为二叉搜索树
 */
function isValidBST(root) {
  /**
   * 递归校验结点值是否落在上下界开区间内
   * @param {TreeNode | null} node 当前结点
   * @param {number | null} low 下界，null 表示无下界
   * @param {number | null} high 上界，null 表示无上界
   * @returns {boolean} 当前子树是否为二叉搜索树
   */
  function validate(node, low, high) {
    if (node === null)
      return true
    if (low !== null && node.val <= low)
      return false
    if (high !== null && node.val >= high)
      return false
    return validate(node.left, low, node.val) && validate(node.right, node.val, high)
  }

  return validate(root, null, null)
}

// 二叉搜索树：{2, 1, 3}
const valid = new TreeNode(2, new TreeNode(1), new TreeNode(3))
// 非二叉搜索树：{5, 1, 4, null, null, 3, 6}
const invalid = new TreeNode(5, new TreeNode(1), new TreeNode(4, new TreeNode(3), new TreeNode(6)))
console.log(`二叉树 [2, 1, 3] 是否为二叉搜索树：${isValidBST(valid)}`)
console.log(`二叉树 [5, 1, 4, null, null, 3, 6] 是否为二叉搜索树：${isValidBST(invalid)}`)
