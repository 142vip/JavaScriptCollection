export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 合并两个递增排序的链表
 * @param {ListNode | null} pHead1 第一个链表的头结点
 * @param {ListNode | null} pHead2 第二个链表的头结点
 * @returns {ListNode | null} 合并后的链表头结点
 */
export function merge(pHead1, pHead2) {
  const dummy = new ListNode(0)
  let current = dummy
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
  current.next = l1 !== null ? l1 : l2
  return dummy.next
}
