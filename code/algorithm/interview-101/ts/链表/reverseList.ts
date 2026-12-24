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
 * @param pHead 原链表头结点
 * @returns 反转后的链表头结点
 */
export function reverseList(pHead: ListNode | null): ListNode | null {
  let prev: ListNode | null = null
  let current: ListNode | null = pHead
  while (current !== null) {
    // 先保存后继结点，防止断链
    const next: ListNode | null = current.next
    current.next = prev
    prev = current
    current = next
  }
  return prev
}
