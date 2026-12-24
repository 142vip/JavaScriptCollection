export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 删除有序链表中的重复元素，每个元素只保留一个
 * @param head 有序链表头结点
 * @returns 删除后的链表头结点
 */
export function deleteDuplicates(head: ListNode | null): ListNode | null {
  if (head === null)
    return null
  let current: ListNode = head
  while (current.next !== null) {
    if (current.val === current.next.val) {
      // 跳过重复结点
      current.next = current.next.next
    }
    else {
      current = current.next
    }
  }
  return head
}
