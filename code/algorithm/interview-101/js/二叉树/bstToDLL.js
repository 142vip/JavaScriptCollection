export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 将二叉搜索树转换为有序双向链表
 * @param {TreeNode | null} root 二叉搜索树根结点
 * @returns {TreeNode | null} 双向链表的头结点
 */
export function bstToDLL(root) {
  let head = null
  let prev = null

  function inorder(node) {
    if (node === null)
      return
    inorder(node.left)
    const previous = prev
    if (previous === null) {
      head = node
    }
    else {
      previous.right = node
      node.left = previous
    }
    prev = node
    inorder(node.right)
  }

  inorder(root)
  return head
}
