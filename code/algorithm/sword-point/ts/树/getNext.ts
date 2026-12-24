export class TreeLinkNode {
  val: number
  left: TreeLinkNode | null
  right: TreeLinkNode | null
  next: TreeLinkNode | null

  constructor(val: number, left: TreeLinkNode | null = null, right: TreeLinkNode | null = null, next: TreeLinkNode | null = null) {
    this.val = val
    this.left = left
    this.right = right
    this.next = next
  }
}

/**
 * 获取二叉树中序遍历的下一个结点
 * @param pNode 当前结点
 * @returns 中序遍历的下一个结点
 */
export function getNext(pNode: TreeLinkNode | null): TreeLinkNode | null {
  if (pNode === null)
    return null

  // 情况 1：有右子树，回到右子树的最左结点
  if (pNode.right !== null) {
    let node: TreeLinkNode = pNode.right
    while (node.left !== null)
      node = node.left
    return node
  }

  // 情况 2、3：向上找第一个「当前结点在左子树」的父结点
  let current: TreeLinkNode = pNode
  let parent: TreeLinkNode | null = current.next
  while (parent !== null && parent.right === current) {
    current = parent
    parent = parent.next
  }
  return parent
}
