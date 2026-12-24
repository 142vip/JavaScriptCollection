export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 反转链表中第 m 个到第 n 个结点
 * @param head 链表头结点
 * @param m 反转起始位置，从 1 开始
 * @param n 反转结束位置，从 1 开始
 * @returns 反转后的链表头结点
 */
export function reverseBetween(head: ListNode | null, m: number, n: number): ListNode | null {
  // 哨兵结点，便于处理 m = 1
  const dummy = new ListNode(0)
  dummy.next = head
  let prev: ListNode = dummy
  // 找到第 m 个结点的前驱
  for (let i = 1; i < m; i++) {
    if (prev.next === null)
      break
    prev = prev.next
  }

  const current: ListNode = prev.next ?? dummy
  for (let i = 0; i < n - m; i++) {
    // 把 current 的后继插到 prev 后面
    const next: ListNode | null = current.next
    if (next === null)
      break
    current.next = next.next
    next.next = prev.next
    prev.next = next
  }
  return dummy.next
}
