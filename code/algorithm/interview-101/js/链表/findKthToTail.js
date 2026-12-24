export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 寻找链表倒数第 k 个结点
 * @param {ListNode | null} pHead 链表头结点
 * @param {number} k 倒数位置，从 1 开始
 * @returns {ListNode | null} 倒数第 k 个结点，不存在时返回 null
 */
export function findKthToTail(pHead, k) {
  if (pHead === null || k <= 0)
    return null

  let fast = pHead
  let slow = pHead
  // 快指针先走 k 步
  for (let i = 0; i < k; i++) {
    if (fast === null)
      return null
    fast = fast.next
  }
  // 同步前进，快指针到底时慢指针即为答案
  while (fast !== null) {
    fast = fast.next
    slow = slow.next
  }
  return slow
}
