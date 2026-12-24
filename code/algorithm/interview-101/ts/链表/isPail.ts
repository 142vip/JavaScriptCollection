export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 反转单链表
 * @param head 链表头结点
 * @returns 反转后的链表头结点
 */
function reverse(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null
  let current: ListNode | null = head
  while (current !== null) {
    const next: ListNode | null = current.next
    current.next = prev
    prev = current
    current = next
  }
  return prev
}

/**
 * 判断链表是否为回文结构
 * @param head 链表头结点
 * @returns 是否为回文
 */
export function isPail(head: ListNode | null): boolean {
  if (head === null || head.next === null)
    return true
  // 快慢指针找到中点
  let slow: ListNode = head
  let fast: ListNode = head
  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next ?? slow
    fast = fast.next.next
  }
  // 反转后半段
  let left: ListNode | null = head
  let right: ListNode | null = reverse(slow.next)
  while (right !== null) {
    if (left === null || left.val !== right.val)
      return false
    left = left.next
    right = right.next
  }
  return true
}
