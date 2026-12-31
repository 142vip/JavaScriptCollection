import { log } from 'node:console'

/**
 * 二叉搜索树转换成排序的双向链表
 * 思路：中序遍历二叉搜索树得到递增序列，遍历时把当前结点和上一个结点双向连接
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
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
 * 二叉搜索树转换成排序的双向链表
 */
function convert(pRootOfTree: TreeNode | null): TreeNode | null {
  // 中序遍历过程中跨递归层级共享的状态
  let head: TreeNode | null = null
  let prev: TreeNode | null = null

  /**
   * 中序遍历并串联双向链表
   */
  function inOrder(node: TreeNode | null): void {
    if (node === null)
      return
    inOrder(node.left)
    if (prev === null) {
      // 中序第一个结点，作为链表头
      head = node
    }
    else {
      prev.right = node
      node.left = prev
    }
    prev = node
    inOrder(node.right)
  }

  inOrder(pRootOfTree)
  // 最后访问的是原树的最右结点，它的右指针本来就是空指针。
  return head
}

// 构造示例用的二叉搜索树：4(2(1, 3), 5)
const root: TreeNode = new TreeNode(4, new TreeNode(2, new TreeNode(1), new TreeNode(3)), new TreeNode(5))
const head: TreeNode | null = convert(root)
const values: number[] = []
let current: TreeNode | null = head
while (current !== null) {
  values.push(current.val)
  current = current.right
}
log(`双向链表：${values.join(', ')}`)
