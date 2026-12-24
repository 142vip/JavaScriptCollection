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
 * 两个链表代表的整数相加
 * @param head1 第一个链表头结点，头结点为高位
 * @param head2 第二个链表头结点，头结点为高位
 * @returns 相加结果链表的头结点
 */
export function addInList(head1: ListNode | null, head2: ListNode | null): ListNode | null {
  let l1 = reverse(head1)
  let l2 = reverse(head2)
  const dummy = new ListNode(0)
  let current: ListNode = dummy
  let carry = 0
  while (l1 !== null || l2 !== null || carry !== 0) {
    const sum = (l1 !== null ? l1.val : 0) + (l2 !== null ? l2.val : 0) + carry
    current.next = new ListNode(sum % 10)
    current = current.next
    carry = Math.floor(sum / 10)
    if (l1 !== null)
      l1 = l1.next
    if (l2 !== null)
      l2 = l2.next
  }
  return reverse(dummy.next)
}
