export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 反转链表，每 k 个结点一组
 * @param head 链表头结点
 * @param k 每组结点数
 * @returns 翻转后的链表头结点
 */
export function reverseGroup(head: ListNode | null, k: number): ListNode | null {
  if (head === null || k <= 1)
    return head
  // 哨兵结点，统一处理第一组
  const dummy = new ListNode(0)
  dummy.next = head
  let groupPrev: ListNode = dummy
  let current: ListNode | null = head

  while (current !== null) {
    // 检查剩余结点是否够 k 个
    let last: ListNode = current
    for (let i = 1; i < k; i++) {
      if (last.next === null)
        return dummy.next
      last = last.next
    }
    const nextGroup: ListNode | null = last.next
    // 反转 current 到 last 这一组
    const groupHead: ListNode = current
    let prev: ListNode | null = nextGroup
    let node: ListNode | null = current
    while (node !== nextGroup) {
      if (node === null)
        break
      const next: ListNode | null = node.next
      node.next = prev
      prev = node
      node = next
    }
    // 接上上一组
    groupPrev.next = last
    groupPrev = groupHead
    current = nextGroup
  }
  return dummy.next
}
