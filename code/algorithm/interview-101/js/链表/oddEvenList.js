export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 将链表的奇数位结点和偶数位结点分别排在一起
 * @param {ListNode | null} head 链表头结点
 * @returns {ListNode | null} 重排后的链表头结点
 */
export function oddEvenList(head) {
  if (head === null || head.next === null)
    return head
  let odd = head
  let even = head.next
  // 保存偶数链表的头结点，最后拼接
  const evenHead = even
  while (even !== null && even.next !== null) {
    const nextOdd = even.next
    odd.next = nextOdd
    odd = nextOdd
    even.next = nextOdd.next
    even = nextOdd.next
  }
  odd.next = evenHead
  return head
}
