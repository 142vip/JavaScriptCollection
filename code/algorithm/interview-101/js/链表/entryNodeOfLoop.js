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
  // 先判断是否有环，并找到相遇点
  while (fast !== null && fast.next !== null) {
    slow = slow.next
    fast = fast.next.next
    if (slow === fast)
      break
  }
  if (fast === null || fast.next === null)
    return null

  // 一个指针回到头结点，两个指针同步前进
  let left = pHead
  let right = slow
  while (left !== right) {
    left = left.next
    right = right.next
  }
  return left
}
