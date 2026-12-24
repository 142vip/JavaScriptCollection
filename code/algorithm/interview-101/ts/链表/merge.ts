export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 合并两个递增排序的链表
 * @param pHead1 第一个链表的头结点
 * @param pHead2 第二个链表的头结点
 * @returns 合并后的链表头结点
 */
export function merge(pHead1: ListNode | null, pHead2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0)
  let current: ListNode = dummy
  let l1 = pHead1
  let l2 = pHead2

  while (l1 !== null && l2 !== null) {
    if (l1.val <= l2.val) {
      current.next = l1
      l1 = l1.next
    }
    else {
      current.next = l2
      l2 = l2.next
    }
    current = current.next
  }

  // 剩余的链表整段接上
  current.next = l1 ?? l2
  return dummy.next
}
