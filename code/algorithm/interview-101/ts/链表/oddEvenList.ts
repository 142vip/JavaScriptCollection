export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 将链表的奇数位结点和偶数位结点分别排在一起
 * @param head 链表头结点
 * @returns 重排后的链表头结点
 */
export function oddEvenList(head: ListNode | null): ListNode | null {
  if (head === null || head.next === null)
    return head
  let odd: ListNode = head
  let even: ListNode | null = head.next
  // 保存偶数链表的头结点，最后拼接
  const evenHead: ListNode | null = even
  while (even !== null && even.next !== null) {
    const nextOdd: ListNode = even.next
    odd.next = nextOdd
    odd = nextOdd
    const nextEven: ListNode | null = nextOdd.next
    even.next = nextEven
    even = nextEven
  }
  odd.next = evenHead
  return head
}
