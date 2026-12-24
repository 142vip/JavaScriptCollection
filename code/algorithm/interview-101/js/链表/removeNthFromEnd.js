export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 删除链表的倒数第 n 个结点
 * @param {ListNode | null} head 链表头结点
 * @param {number} n 倒数位置，从 1 开始
 * @returns {ListNode | null} 删除后的链表头结点
 */
export function removeNthFromEnd(head, n) {
  // 哨兵结点，处理删除头结点的场景
  const dummy = new ListNode(0)
  dummy.next = head
  let fast = dummy
  let slow = dummy

  // 快指针先走 n 步
  for (let i = 0; i < n; i++) {
    if (fast === null)
      return dummy.next
    fast = fast.next
  }
  // 快指针走到最后一个结点时，慢指针在待删结点的前驱
  if (fast === null)
    return dummy.next
  while (fast.next !== null) {
    fast = fast.next
    slow = slow.next
  }
  slow.next = slow.next.next
  return dummy.next
}
