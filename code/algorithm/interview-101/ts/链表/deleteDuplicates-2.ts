export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 删除有序链表中所有重复出现的元素，只保留只出现一次的元素
 * @param head 有序链表头结点
 * @returns 删除后的链表头结点
 */
export function deleteDuplicatesII(head: ListNode | null): ListNode | null {
  // 哨兵结点，便于处理头结点被删除的情况
  const dummy = new ListNode(0)
  dummy.next = head
  let prev: ListNode = dummy
  let current: ListNode | null = head

  while (current !== null) {
    if (current.next !== null && current.next.val === current.val) {
      // 跳过所有值相同的结点
      const value = current.val
      while (current !== null && current.val === value) {
        current = current.next
      }
      prev.next = current
    }
    else {
      prev = current
      current = current.next
    }
  }
  return dummy.next
}
