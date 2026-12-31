/**
 * 链表相加（二）
 * 思路：先反转两个链表使低位在头部，逐位相加并记录进位，最后把结果链表再反转回来
 * 时间复杂度 O(n + m)，空间复杂度 O(1)
 */

class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 反转单链表
 */
function reverse(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null
  let current: ListNode | null = head
  while (current !== null) {
    const next: ListNode | null = current.next
    current.next = prev
    prev = current
    current = next
  }
  return prev
}

/**
 * 两个链表代表的整数相加
 */
function addInList(head1: ListNode | null, head2: ListNode | null): ListNode | null {
  let l1: ListNode | null = reverse(head1)
  let l2: ListNode | null = reverse(head2)
  const dummy: ListNode = new ListNode(0)
  let current: ListNode = dummy
  let carry: number = 0
  while (l1 !== null || l2 !== null || carry !== 0) {
    const sum: number = (l1 !== null ? l1.val : 0) + (l2 !== null ? l2.val : 0) + carry
    current.next = new ListNode(sum % 10)
    current = current.next
    carry = Math.floor(sum / 10)
    if (l1 !== null)
      l1 = l1.next
    if (l2 !== null)
      l2 = l2.next
  }
  return reverse(dummy.next)
}

/**
 * 把数组构建成单链表
 */
function buildList(values: number[]): ListNode | null {
  const dummy: ListNode = new ListNode(0)
  let tail: ListNode = dummy
  for (const value of values) {
    tail.next = new ListNode(value)
    tail = tail.next
  }
  return dummy.next
}

/**
 * 把链表转换成数组
 */
function listToArray(head: ListNode | null): number[] {
  const values: number[] = []
  let current: ListNode | null = head
  while (current !== null) {
    values.push(current.val)
    current = current.next
  }
  return values
}

const result: ListNode | null = addInList(buildList([1, 2, 3]), buildList([9, 9]))
console.log(`两数相加结果：[${listToArray(result).join(', ')}]`)
