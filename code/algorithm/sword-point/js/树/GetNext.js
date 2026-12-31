/**
 * 二叉树的下一个结点
 * 思路：有右子树时答案是右子树的最左结点；否则向上找第一个「当前结点在左子树」的父结点
 * 时间复杂度 O(h)，空间复杂度 O(1)，h 为树高
 */

class TreeLinkNode {
  constructor(val, left = null, right = null, next = null) {
    this.val = val
    this.left = left
    this.right = right
    this.next = next
  }
}

/**
 * 获取二叉树中序遍历的下一个结点
 * @param {TreeLinkNode | null} pNode 当前结点
 * @returns {TreeLinkNode | null} 中序遍历的下一个结点
 */
function getNext(pNode) {
  if (pNode === null)
    return null

  // 情况 1：有右子树，回到右子树的最左结点
  if (pNode.right !== null) {
    let node = pNode.right
    while (node.left !== null)
      node = node.left
    return node
  }

  // 情况 2、3：向上找第一个「当前结点在左子树」的父结点
  let current = pNode
  let parent = current.next
  while (parent !== null && parent.right === current) {
    current = parent
    parent = parent.next
  }
  return parent
}

/**
 * 把结点转换成输出文本，空结点输出 null
 * @param {TreeLinkNode | null} node 结点
 * @returns {string} 结点值文本
 */
function label(node) {
  return node === null ? 'null' : String(node.val)
}

// 构造示例用的二叉树，并补齐指向父结点的 next 指针
//       1
//      / \
//     2   3
//    / \
//   4   5
const node1 = new TreeLinkNode(1)
const node2 = new TreeLinkNode(2)
const node3 = new TreeLinkNode(3)
const node4 = new TreeLinkNode(4)
const node5 = new TreeLinkNode(5)
node1.left = node2
node1.right = node3
node2.left = node4
node2.right = node5
node2.next = node1
node3.next = node1
node4.next = node2
node5.next = node2

console.log(`结点 4 的后继：${label(getNext(node4))}`)
console.log(`结点 2 的后继：${label(getNext(node2))}`)
console.log(`结点 5 的后继：${label(getNext(node5))}`)
console.log(`结点 3 的后继：${label(getNext(node3))}`)
