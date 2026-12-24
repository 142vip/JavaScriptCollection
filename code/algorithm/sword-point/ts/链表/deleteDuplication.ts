export class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 删除排序链表中所有重复的结点
 * @param pHead 链表头结点
 * @returns 处理后的链表头结点
 */
export function deleteDuplication(pHead: ListNode | null): ListNode | null {
  const dummy = new ListNode(0)
  dummy.next = pHead
  let prev: ListNode = dummy
  let current = pHead

  while (current !== null) {
    const next = current.next
    if (next !== null && next.val === current.val) {
      // 跳过所有与 current 值相同的结点
      let temp: ListNode | null = next
      while (temp !== null && temp.val === current.val)
        temp = temp.next
      prev.next = temp
      current = temp
    }
    else {
      prev = current
      current = next
    }
  }
  return dummy.next
}
