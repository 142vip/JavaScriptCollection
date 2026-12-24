export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 反转单链表
 * @param {ListNode | null} pHead 原链表头结点
 * @returns {ListNode | null} 反转后的链表头结点
 */
export function reverseList(pHead) {
  let prev = null
  let current = pHead
  while (current !== null) {
    // 先保存后继，再改指针方向
    const next = current.next
    current.next = prev
    prev = current
    current = next
  }
  return prev
}
