export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 删除有序链表中的重复元素，每个元素只保留一个
 * @param {ListNode | null} head 有序链表头结点
 * @returns {ListNode | null} 删除后的链表头结点
 */
export function deleteDuplicates(head) {
  if (head === null)
    return null
  let current = head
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
