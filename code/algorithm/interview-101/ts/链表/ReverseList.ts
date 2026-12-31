/**
 * 反转链表
 * 思路：遍历链表并用 prev 指针记录已反转部分的头结点，逐个把当前结点的 next 指回 prev
 * 时间复杂度 O(n)，空间复杂度 O(1)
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
function reverseList(pHead: ListNode | null): ListNode | null {
  let prev: ListNode | null = null
  let current: ListNode | null = pHead
  while (current !== null) {
    // 先保存后继结点，防止断链
    const next: ListNode | null = current.next
    current.next = prev
    prev = current
    current = next
  }
  return prev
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

// 反转 1 -> 2 -> 3
const result: ListNode | null = reverseList(buildList([1, 2, 3]))
console.log(`反转结果：[${listToArray(result).join(', ')}]`)
