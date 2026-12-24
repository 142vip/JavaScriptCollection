export class TreeNode {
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
export function reConstructBinaryTree(pre, vin) {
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
