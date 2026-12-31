/**
 * 对称的二叉树
 * 思路：比较一棵树的左子树和右子树是否互为镜像，递归时交叉比较外侧与内侧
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
 * 判断两棵树是否互为镜像
 * @param {TreeNode | null} a 左子树结点
 * @param {TreeNode | null} b 右子树结点
 * @returns {boolean} 是否互为镜像
 */
function compare(a, b) {
  if (a === null && b === null)
    return true
  if (a === null || b === null)
    return false
  if (a.val !== b.val)
    return false
  return compare(a.left, b.right) && compare(a.right, b.left)
}

/**
 * 判断二叉树是否对称
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {boolean} 是否对称
 */
function isSymmetrical(root) {
  if (root === null)
    return true
  return compare(root.left, root.right)
}

// 第一棵树：{1, 2, 2, 3, 4, 4, 3}
const symmetrical = new TreeNode(1, new TreeNode(2, new TreeNode(3), new TreeNode(4)), new TreeNode(2, new TreeNode(4), new TreeNode(3)))
// 第二棵树：{1, 2, 2, null, 3, null, 3}
const asymmetrical = new TreeNode(1, new TreeNode(2, null, new TreeNode(3)), new TreeNode(2, null, new TreeNode(3)))
console.log(`第一棵树是否对称：${isSymmetrical(symmetrical)}`)
console.log(`第二棵树是否对称：${isSymmetrical(asymmetrical)}`)
