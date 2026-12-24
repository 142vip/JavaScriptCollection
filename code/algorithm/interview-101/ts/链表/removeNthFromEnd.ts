export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 删除链表的倒数第 n 个结点
 * @param head 链表头结点
 * @param n 倒数位置，从 1 开始
 * @returns 删除后的链表头结点
 */
export function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  // 哨兵结点，处理删除头结点的场景
  const dummy = new ListNode(0)
  dummy.next = head
  let fast: ListNode | null = dummy
  let slow: ListNode | null = dummy

  // 快指针先走 n 步
  for (let i = 0; i < n; i++) {
    if (fast === null)
      return dummy.next
    fast = fast.next
  }
  // 快指针走到最后一个结点时，慢指针在待删结点的前驱
  while (fast !== null && fast.next !== null) {
    fast = fast.next
    slow = slow === null ? null : slow.next
  }
  if (slow !== null && slow.next !== null)
    slow.next = slow.next.next
  return dummy.next
}
