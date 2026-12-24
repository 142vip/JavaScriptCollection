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
 * @param l1 第一个链表的头结点
 * @param l2 第二个链表的头结点
 * @returns 合并后的链表头结点
 */
function mergeTwo(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const dummy = new ListNode(0)
  let current: ListNode = dummy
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
  current.next = a ?? b
  return dummy.next
}

/**
 * 对单链表进行升序排序
 * @param head 链表头结点
 * @returns 排序后的链表头结点
 */
export function sortInList(head: ListNode | null): ListNode | null {
  if (head === null || head.next === null)
    return head
  // 快慢指针找中点
  let slow: ListNode = head
  let fast: ListNode | null = head.next
  while (fast !== null && fast.next !== null) {
    if (slow.next === null)
      break
    slow = slow.next
    fast = fast.next.next
  }
  // 断开链表
  const right: ListNode | null = slow.next
  slow.next = null
  return mergeTwo(sortInList(head), sortInList(right))
}
