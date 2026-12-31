/**
 * 平衡二叉树
 * 思路：后序遍历求树高，子树不平衡时直接返回 -1，任意结点左右子树高度差超过 1 视为不平衡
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
 * 求树高，同时判断是否平衡
 * @param {TreeNode | null} node 当前结点
 * @returns {number} 树高；不平衡时返回 -1
 */
function height(node) {
  if (node === null)
    return 0
  const left = height(node.left)
  if (left === -1)
    return -1
  const right = height(node.right)
  if (right === -1)
    return -1
  if (Math.abs(left - right) > 1)
    return -1
  return Math.max(left, right) + 1
}

/**
 * 判断是否为平衡二叉树
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {boolean} 是否平衡
 */
function isBalanced(root) {
  return height(root) !== -1
}

// 第一棵树：{1, 2, 3}，左右子树高度都是 1
const balanced = new TreeNode(1, new TreeNode(2), new TreeNode(3))
// 第二棵树：{1, 2, null, 3}，左子树高度 2、右子树高度 0
const unbalanced = new TreeNode(1, new TreeNode(2, new TreeNode(3)))
console.log(`第一棵树是否平衡：${isBalanced(balanced)}`)
console.log(`第二棵树是否平衡：${isBalanced(unbalanced)}`)
