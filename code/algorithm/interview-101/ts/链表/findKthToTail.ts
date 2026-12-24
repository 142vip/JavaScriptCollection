export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 寻找链表倒数第 k 个结点
 * @param pHead 链表头结点
 * @param k 倒数位置，从 1 开始
 * @returns 倒数第 k 个结点，不存在时返回 null
 */
export function findKthToTail(pHead: ListNode | null, k: number): ListNode | null {
  if (pHead === null || k <= 0)
    return null

  let fast: ListNode | null = pHead
  let slow: ListNode | null = pHead
  // 快指针先走 k 步
  for (let i = 0; i < k; i++) {
    if (fast === null)
      return null
    fast = fast.next
  }
  // 同步前进，快指针到底时慢指针即为答案
  while (fast !== null) {
    fast = fast.next
    slow = slow === null ? null : slow.next
  }
  return slow
}
