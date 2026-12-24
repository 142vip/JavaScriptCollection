export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 反转链表中第 m 个到第 n 个结点
 * @param {ListNode | null} head 链表头结点
 * @param {number} m 反转起始位置，从 1 开始
 * @param {number} n 反转结束位置，从 1 开始
 * @returns {ListNode | null} 反转后的链表头结点
 */
export function reverseBetween(head, m, n) {
  // 哨兵结点，便于处理 m = 1
  const dummy = new ListNode(0)
  dummy.next = head
  let prev = dummy
  // 找到第 m 个结点的前驱
  for (let i = 1; i < m; i++) {
    prev = prev.next
  }

  const current = prev.next
  for (let i = 0; i < n - m; i++) {
    // 把 current 的后继插到 prev 后面
    const next = current.next
    current.next = next.next
    next.next = prev.next
    prev.next = next
  }
  return dummy.next
}
