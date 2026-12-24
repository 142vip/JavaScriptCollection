export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 反转单链表
 * @param {ListNode | null} head 链表头结点
 * @returns {ListNode | null} 反转后的链表头结点
 */
function reverse(head) {
  let prev = null
  let current = head
  while (current !== null) {
    const next = current.next
    current.next = prev
    prev = current
    current = next
  }
  return prev
}

/**
 * 两个链表代表的整数相加
 * @param {ListNode | null} head1 第一个链表头结点，头结点为高位
 * @param {ListNode | null} head2 第二个链表头结点，头结点为高位
 * @returns {ListNode | null} 相加结果链表的头结点
 */
export function addInList(head1, head2) {
  let l1 = reverse(head1)
  let l2 = reverse(head2)
  const dummy = new ListNode(0)
  let current = dummy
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
