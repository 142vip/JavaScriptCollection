/**
 * 根据前序遍历和中序遍历重建二叉树
 * 思路：前序遍历首元素为根结点，在中序遍历中找到根结点的位置划分左右子树区间，递归重建左右子树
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
 * 根据前序遍历和中序遍历重建二叉树
 */
function reConstructBinaryTree(preorder: number[], inorder: number[]): TreeNode | null {
  if (preorder.length === 0 || inorder.length === 0)
    return null
  const rootValue: number = preorder[0]
  const root: TreeNode = new TreeNode(rootValue)
  const middle: number = inorder.indexOf(rootValue)
  if (middle === -1)
    return null
  root.left = reConstructBinaryTree(preorder.slice(1, middle + 1), inorder.slice(0, middle))
  root.right = reConstructBinaryTree(preorder.slice(middle + 1), inorder.slice(middle + 1))
  return root
}

/**
 * 二叉树前序遍历
 */
function preorderTraversal(root: TreeNode | null): number[] {
  const result: number[] = []

  /**
   * 递归收集结点值
   */
  function dfs(node: TreeNode | null): void {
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
const preorder: number[] = [1, 2, 4, 5, 3]
const inorder: number[] = [4, 2, 5, 1, 3]
const root: TreeNode | null = reConstructBinaryTree(preorder, inorder)
console.log(`重建后二叉树的前序遍历：[${preorderTraversal(root).join(', ')}]`)
