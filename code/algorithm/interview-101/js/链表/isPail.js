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
 * 判断链表是否为回文结构
 * @param {ListNode | null} head 链表头结点
 * @returns {boolean} 是否为回文
 */
export function isPail(head) {
  if (head === null || head.next === null)
    return true
  // 快慢指针找到中点
  let slow = head
  let fast = head
  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next
    fast = fast.next.next
  }
  // 反转后半段
  let left = head
  let right = reverse(slow.next)
  while (right !== null) {
    if (left.val !== right.val)
      return false
    left = left.next
    right = right.next
  }
  return true
}
