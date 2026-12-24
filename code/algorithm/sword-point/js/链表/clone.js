export class RandomListNode {
  constructor(label, next = null, random = null) {
    this.label = label
    this.next = next
    this.random = random
  }
}

/**
 * 复杂链表的深拷贝
 * @param {RandomListNode | null} pHead 原链表头结点
 * @returns {RandomListNode | null} 复制后的链表头结点
 */
export function clone(pHead) {
  if (pHead === null)
    return null

  // 记录原结点到新结点的映射
  const map = new Map()
  let current = pHead
  while (current !== null) {
    map.set(current, new RandomListNode(current.label))
    current = current.next
  }

  current = pHead
  while (current !== null) {
    const copied = map.get(current)
    copied.next = current.next === null ? null : map.get(current.next)
    copied.random = current.random === null ? null : map.get(current.random)
    current = current.next
  }
  return map.get(pHead)
}
