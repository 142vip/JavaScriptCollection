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
 * 二叉搜索树转换成排序的双向链表
 * @param pRootOfTree 二叉搜索树根结点
 * @returns 双向链表的头结点
 */
export function convert(pRootOfTree: TreeNode | null): TreeNode | null {
  // 中序遍历过程中跨递归层级共享的状态
  const state: { head: TreeNode | null, prev: TreeNode | null } = { head: null, prev: null }

  function inOrder(node: TreeNode | null): void {
    if (node === null)
      return
    inOrder(node.left)
    if (state.prev === null) {
      // 中序第一个结点，作为链表头
      state.head = node
    }
    else {
      state.prev.right = node
      node.left = state.prev
    }
    state.prev = node
    inOrder(node.right)
  }

  inOrder(pRootOfTree)
  if (state.prev !== null)
    state.prev.right = null
  return state.head
}
