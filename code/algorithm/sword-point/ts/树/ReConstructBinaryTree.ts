/**
 * 重建二叉树
 * 思路：前序第一个值是根结点，在中序中找到根的位置即可划分左右子树，递归重建
 * 时间复杂度 O(n^2)，空间复杂度 O(n)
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
 * 根据前序遍历和中序遍历重建二叉树
 */
function reConstructBinaryTree(pre: number[], vin: number[]): TreeNode | null {
  if (pre.length === 0 || vin.length === 0 || pre.length !== vin.length)
    return null

  const rootVal: number = pre[0]
  const rootIndex: number = vin.indexOf(rootVal)
  if (rootIndex === -1)
    return null

  const root: TreeNode = new TreeNode(rootVal)
  // 左子树结点个数等于根在中序中的下标
  root.left = reConstructBinaryTree(pre.slice(1, rootIndex + 1), vin.slice(0, rootIndex))
  root.right = reConstructBinaryTree(pre.slice(rootIndex + 1), vin.slice(rootIndex + 1))
  return root
}

/**
 * 前序遍历收集结点值
 */
function collectPreOrder(node: TreeNode | null, result: number[]): void {
  if (node === null)
    return
  result.push(node.val)
  collectPreOrder(node.left, result)
  collectPreOrder(node.right, result)
}

/**
 * 中序遍历收集结点值
 */
function collectInOrder(node: TreeNode | null, result: number[]): void {
  if (node === null)
    return
  collectInOrder(node.left, result)
  result.push(node.val)
  collectInOrder(node.right, result)
}

const pre: number[] = [1, 2, 4, 7, 3, 5, 6, 8]
const vin: number[] = [4, 7, 2, 1, 5, 3, 8, 6]
const root: TreeNode | null = reConstructBinaryTree(pre, vin)
const preOrder: number[] = []
const inOrder: number[] = []
collectPreOrder(root, preOrder)
collectInOrder(root, inOrder)
console.log(`重建结果的前序遍历：${preOrder.join(', ')}`)
console.log(`重建结果的中序遍历：${inOrder.join(', ')}`)
