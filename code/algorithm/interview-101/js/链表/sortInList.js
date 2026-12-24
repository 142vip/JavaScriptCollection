export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 合并两个递增排序的链表
 * @param {ListNode | null} l1 第一个链表的头结点
 * @param {ListNode | null} l2 第二个链表的头结点
 * @returns {ListNode | null} 合并后的链表头结点
 */
function mergeTwo(l1, l2) {
  const dummy = new ListNode(0)
  let current = dummy
  let a = l1
  let b = l2
  while (a !== null && b !== null) {
    if (a.val <= b.val) {
      current.next = a
      a = a.next
    }
    else {
      current.next = b
      b = b.next
    }
    current = current.next
  }
  current.next = a !== null ? a : b
  return dummy.next
}

/**
 * 对单链表进行升序排序
 * @param {ListNode | null} head 链表头结点
 * @returns {ListNode | null} 排序后的链表头结点
 */
export function sortInList(head) {
  if (head === null || head.next === null)
    return head
  // 快慢指针找中点
  let slow = head
  let fast = head.next
  while (fast !== null && fast.next !== null) {
    slow = slow.next
    fast = fast.next.next
  }
  // 断开链表
  const right = slow.next
  slow.next = null
  return mergeTwo(sortInList(head), sortInList(right))
}
