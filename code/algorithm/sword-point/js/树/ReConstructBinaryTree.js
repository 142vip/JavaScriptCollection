/**
 * 重建二叉树
 * 思路：前序第一个值是根结点，在中序中找到根的位置即可划分左右子树，递归重建
 * 时间复杂度 O(n^2)，空间复杂度 O(n)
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
 * @param {number[]} pre 前序遍历
 * @param {number[]} vin 中序遍历
 * @returns {TreeNode | null} 重建后的根结点
 */
function reConstructBinaryTree(pre, vin) {
  if (pre.length === 0 || vin.length === 0 || pre.length !== vin.length)
    return null

  const rootVal = pre[0]
  const rootIndex = vin.indexOf(rootVal)
  if (rootIndex === -1)
    return null

  const root = new TreeNode(rootVal)
  // 左子树结点个数等于根在中序中的下标
  root.left = reConstructBinaryTree(pre.slice(1, rootIndex + 1), vin.slice(0, rootIndex))
  root.right = reConstructBinaryTree(pre.slice(rootIndex + 1), vin.slice(rootIndex + 1))
  return root
}

/**
 * 前序遍历收集结点值
 * @param {TreeNode | null} node 当前结点
 * @param {number[]} result 收集结果的数组
 */
function collectPreOrder(node, result) {
  if (node === null)
    return
  result.push(node.val)
  collectPreOrder(node.left, result)
  collectPreOrder(node.right, result)
}

/**
 * 中序遍历收集结点值
 * @param {TreeNode | null} node 当前结点
 * @param {number[]} result 收集结果的数组
 */
function collectInOrder(node, result) {
  if (node === null)
    return
  collectInOrder(node.left, result)
  result.push(node.val)
  collectInOrder(node.right, result)
}

const pre = [1, 2, 4, 7, 3, 5, 6, 8]
const vin = [4, 7, 2, 1, 5, 3, 8, 6]
const root = reConstructBinaryTree(pre, vin)
const preOrder = []
const inOrder = []
collectPreOrder(root, preOrder)
collectInOrder(root, inOrder)
console.log(`重建结果的前序遍历：${preOrder.join(', ')}`)
console.log(`重建结果的中序遍历：${inOrder.join(', ')}`)
