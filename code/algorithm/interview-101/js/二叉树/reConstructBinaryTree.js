export class TreeNode {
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
export function reConstructBinaryTree(preorder, inorder) {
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
