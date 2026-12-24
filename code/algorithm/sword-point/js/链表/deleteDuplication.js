export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 删除排序链表中所有重复的结点
 * @param {ListNode | null} pHead 链表头结点
 * @returns {ListNode | null} 处理后的链表头结点
 */
export function deleteDuplication(pHead) {
  const dummy = new ListNode(0)
  dummy.next = pHead
  let prev = dummy
  let current = pHead

  while (current !== null) {
    const next = current.next
    if (next !== null && next.val === current.val) {
      // 跳过所有与 current 值相同的结点
      let temp = next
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
