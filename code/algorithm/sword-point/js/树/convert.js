export class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val
    this.left = left
    this.right = right
  }
}

/**
 * 二叉搜索树转换成排序的双向链表
 * @param {TreeNode | null} pRootOfTree 二叉搜索树根结点
 * @returns {TreeNode | null} 双向链表的头结点
 */
export function convert(pRootOfTree) {
  // 中序遍历过程中跨递归层级共享的状态
  const state = { head: null, prev: null }

  function inOrder(node) {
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
