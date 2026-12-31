/**
 * 二叉搜索树转换成排序的双向链表
 * 思路：中序遍历二叉搜索树得到递增序列，遍历时把当前结点和上一个结点双向连接
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */

class TreeNode {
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
function convert(pRootOfTree) {
  // 中序遍历过程中跨递归层级共享的状态
  const state = { head: null, prev: null }

  /**
   * 中序遍历并串联双向链表
   * @param {TreeNode | null} node 当前结点
   */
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

// 构造示例用的二叉搜索树：4(2(1, 3), 5)
const root = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(5))
const head = convert(root)
const values = []
let current = head
while (current !== null) {
  values.push(current.val)
  current = current.right
}
console.log(`双向链表：${values.join(', ')}`)
