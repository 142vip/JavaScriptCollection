export class TreeLinkNode {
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
export function getNext(pNode) {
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
