export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 判断链表是否有环
 * @param head 链表头结点
 * @returns 是否存在环
 */
export function hasCycle(head: ListNode | null): boolean {
  let slow: ListNode | null = head
  let fast: ListNode | null = head
  while (fast !== null && fast.next !== null) {
    slow = slow === null ? null : slow.next
    fast = fast.next.next
    if (slow === fast)
      return true
  }
  return false
}
