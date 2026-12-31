/**
 * 二叉搜索树转为双向链表
 * 思路：中序遍历二叉搜索树得到有序序列，遍历过程中把相邻结点用 right 指向后继、left 指向前驱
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
 * 将二叉搜索树转换为有序双向链表
 */
function bstToDLL(root: TreeNode | null): TreeNode | null {
  let head: TreeNode | null = null
  let prev: TreeNode | null = null

  /**
   * 中序遍历，依次串联相邻结点
   */
  function inorder(node: TreeNode | null): void {
    if (node === null)
      return
    inorder(node.left)
    const previous: TreeNode | null = prev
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

// 构造示例用的二叉搜索树：{5, 3, 7, 2, 4, 6, 8}
const root: TreeNode = new TreeNode(5, new TreeNode(3, new TreeNode(2), new TreeNode(4)), new TreeNode(7, new TreeNode(6), new TreeNode(8)))
const head: TreeNode | null = bstToDLL(root)
const values: number[] = []
let current: TreeNode | null = head
while (current !== null) {
  values.push(current.val)
  current = current.right
}
console.log(`双向链表：${values.join(', ')}`)
