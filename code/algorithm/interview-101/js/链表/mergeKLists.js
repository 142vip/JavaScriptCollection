export class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 合并两个递增排序的链表
 * @param {ListNode | null} l1 第一个链表的头结点
 * @param {ListNode | null} l2 第二个链表的头结点
 * @returns {ListNode | null} 合并后的链表头结点
 */
function mergeTwo(l1, l2) {
  const dummy = new ListNode(0)
  let current = dummy
  let a = l1
  let b = l2
  while (a !== null && b !== null) {
    if (a.val <= b.val) {
      current.next = a
      a = a.next
    }
    else {
      current.next = b
      b = b.next
    }
    current = current.next
  }
  current.next = a !== null ? a : b
  return dummy.next
}

/**
 * 合并 k 个递增排序的链表
 * @param {Array<ListNode | null>} lists 链表头结点数组
 * @returns {ListNode | null} 合并后的链表头结点
 */
export function mergeKLists(lists) {
  if (lists.length === 0)
    return null
  let current = [...lists]
  // 两两合并，直到只剩一个链表
  while (current.length > 1) {
    const next = []
    for (let i = 0; i < current.length; i += 2) {
      const right = i + 1 < current.length ? current[i + 1] : null
      next.push(mergeTwo(current[i], right))
    }
    current = next
  }
  return current[0]
}
