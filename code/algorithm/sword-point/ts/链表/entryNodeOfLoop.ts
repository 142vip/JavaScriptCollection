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

  while (fast !== null && fast.next !== null) {
    slow = slow === null ? null : slow.next
    fast = fast.next.next
    if (slow !== null && slow === fast) {
      // 一个指针回头结点，两者同步前进，再次相遇即为入口
      let entry: ListNode | null = pHead
      let meet: ListNode | null = slow
      while (entry !== meet) {
        entry = entry === null ? null : entry.next
        meet = meet === null ? null : meet.next
      }
      return entry
    }
  }
  return null
}
