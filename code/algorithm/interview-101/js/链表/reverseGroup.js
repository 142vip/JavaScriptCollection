export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 反转链表，每 k 个结点一组
 * @param {ListNode | null} head 链表头结点
 * @param {number} k 每组结点数
 * @returns {ListNode | null} 翻转后的链表头结点
 */
export function reverseGroup(head, k) {
  if (head === null || k <= 1)
    return head
  // 哨兵结点，统一处理第一组
  const dummy = new ListNode(0)
  dummy.next = head
  let groupPrev = dummy
  let current = head

  while (current !== null) {
    // 检查剩余结点是否够 k 个
    let last = current
    for (let i = 1; i < k; i++) {
      last = last.next
      if (last === null)
        return dummy.next
    }
    const nextGroup = last.next
    // 反转 current 到 last 这一组
    const groupHead = current
    let prev = nextGroup
    while (current !== nextGroup) {
      const next = current.next
      current.next = prev
      prev = current
      current = next
    }
    // 接上上一组
    groupPrev.next = last
    groupPrev = groupHead
  }
  return dummy.next
}
