export class TreeNode {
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
 * 将二叉搜索树转换为有序双向链表
 * @param root 二叉搜索树根结点
 * @returns 双向链表的头结点
 */
export function bstToDLL(root: TreeNode | null): TreeNode | null {
  let head: TreeNode | null = null
  let prev: TreeNode | null = null

  function inorder(node: TreeNode | null): void {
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
