export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 从尾到头返回链表的结点值
 * @param {ListNode | null} head 链表头结点
 * @returns {number[]} 逆序的结点值数组
 */
export function printListFromTailToHead(head) {
  const result = []
  let current = head
  while (current !== null) {
    result.push(current.val)
    current = current.next
  }
  return result.reverse()
}
