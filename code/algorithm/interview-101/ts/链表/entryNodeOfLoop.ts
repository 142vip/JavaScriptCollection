export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 寻找链表中环的入口结点
 * @param pHead 链表头结点
 * @returns 环的入口结点，无环时返回 null
 */
export function entryNodeOfLoop(pHead: ListNode | null): ListNode | null {
  let slow: ListNode | null = pHead
  let fast: ListNode | null = pHead
  // 先判断是否有环，并找到相遇点
  while (fast !== null && fast.next !== null) {
    slow = slow === null ? null : slow.next
    fast = fast.next.next
    if (slow === fast)
      break
  }
  if (fast === null || fast.next === null)
    return null

  // 一个指针回到头结点，两个指针同步前进
  let left: ListNode | null = pHead
  let right: ListNode | null = slow
  while (left !== right) {
    left = left === null ? null : left.next
    right = right === null ? null : right.next
  }
  return left
}
