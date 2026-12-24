export class RandomListNode {
  label: number
  next: RandomListNode | null
  random: RandomListNode | null

  constructor(label: number, next: RandomListNode | null = null, random: RandomListNode | null = null) {
    this.label = label
    this.next = next
    this.random = random
  }
}

/**
 * 复杂链表的深拷贝
 * @param pHead 原链表头结点
 * @returns 复制后的链表头结点
 */
export function clone(pHead: RandomListNode | null): RandomListNode | null {
  if (pHead === null)
    return null

  // 记录原结点到新结点的映射
  const map = new Map<RandomListNode, RandomListNode>()
  let current: RandomListNode | null = pHead
  while (current !== null) {
    map.set(current, new RandomListNode(current.label))
    current = current.next
  }

  current = pHead
  while (current !== null) {
    const copied = map.get(current)
    if (copied) {
      copied.next = current.next === null ? null : (map.get(current.next) ?? null)
      copied.random = current.random === null ? null : (map.get(current.random) ?? null)
    }
    current = current.next
  }
  return map.get(pHead) ?? null
}
