export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 寻找两个链表的第一个公共结点
 * @param pHead1 第一个链表头结点
 * @param pHead2 第二个链表头结点
 * @returns 第一个公共结点，不存在时返回 null
 */
export function findFirstCommonNode(pHead1: ListNode | null, pHead2: ListNode | null): ListNode | null {
  let a = pHead1
  let b = pHead2
  // 两个指针每轮各前进一步，走到末尾后切到另一个链表头
  while (a !== b) {
    a = a === null ? pHead2 : a.next
    b = b === null ? pHead1 : b.next
  }
  return a
}
