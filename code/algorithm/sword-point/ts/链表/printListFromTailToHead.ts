export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 从尾到头返回链表的结点值
 * @param head 链表头结点
 * @returns 逆序的结点值数组
 */
export function printListFromTailToHead(head: ListNode | null): number[] {
  const result: number[] = []
  let current = head
  while (current !== null) {
    result.push(current.val)
    current = current.next
  }
  return result.reverse()
}
