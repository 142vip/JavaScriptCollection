/**
 * 根据前序遍历和中序遍历重建二叉树
 * 思路：前序遍历首元素为根结点，在中序遍历中找到根结点的位置划分左右子树区间，递归重建左右子树
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 根据前序遍历和中序遍历重建二叉树
 * @param {number[]} preorder 前序遍历序列
 * @param {number[]} inorder 中序遍历序列
 * @returns {TreeNode | null} 重建后的二叉树根结点
 */
function reConstructBinaryTree(preorder, inorder) {
  if (preorder.length === 0 || inorder.length === 0)
    return null
  const rootValue = preorder[0]
  const root = new TreeNode(rootValue)
  const middle = inorder.indexOf(rootValue)
  if (middle === -1)
    return null
  root.left = reConstructBinaryTree(preorder.slice(1, middle + 1), inorder.slice(0, middle))
  root.right = reConstructBinaryTree(preorder.slice(middle + 1), inorder.slice(middle + 1))
  return root
}

/**
 * 二叉树前序遍历
 * @param {TreeNode | null} root 二叉树根结点
 * @returns {number[]} 前序遍历序列
 */
function preorderTraversal(root) {
  const result = []

  /**
   * 递归收集结点值
   * @param {TreeNode | null} node 当前结点
   */
  function dfs(node) {
    if (node === null)
      return
    result.push(node.val)
    dfs(node.left)
    dfs(node.right)
  }

  dfs(root)
  return result
}

// 前序遍历：[1, 2, 4, 5, 3]，中序遍历：[4, 2, 5, 1, 3]
const preorder = [1, 2, 4, 5, 3]
const inorder = [4, 2, 5, 1, 3]
const root = reConstructBinaryTree(preorder, inorder)
console.log(`重建后二叉树的前序遍历：[${preorderTraversal(root).join(', ')}]`)
