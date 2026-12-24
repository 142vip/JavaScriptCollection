export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 判断链表是否有环
 * @param {ListNode | null} head 链表头结点
 * @returns {boolean} 是否存在环
 */
export function hasCycle(head) {
  let slow = head
  let fast = head
  while (fast !== null && fast.next !== null) {
    slow = slow.next
    fast = fast.next.next
    if (slow === fast)
      return true
  }
  return false
}
