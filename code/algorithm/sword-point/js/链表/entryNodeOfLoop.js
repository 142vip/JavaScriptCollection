export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 寻找链表中环的入口结点
 * @param {ListNode | null} pHead 链表头结点
 * @returns {ListNode | null} 环的入口结点，无环时返回 null
 */
export function entryNodeOfLoop(pHead) {
  let slow = pHead
  let fast = pHead

  while (fast !== null && fast.next !== null) {
    slow = slow.next
    fast = fast.next.next
    if (slow === fast) {
      // 一个指针回头结点，两者同步前进，再次相遇即为入口
      let entry = pHead
      while (entry !== slow) {
        entry = entry.next
        slow = slow.next
      }
      return entry
    }
  }
  return null
}
