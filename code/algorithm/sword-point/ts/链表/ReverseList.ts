/**
 * 反转链表
 * 思路：三指针迭代，先用 next 保存后继，再把当前结点的 next 指回前驱
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 单链表结点定义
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
    // 先保存后继，再改指针方向
    const next: ListNode | null = current.next
    current.next = prev
    prev = current
    current = next
  }
  return prev
}

/**
 * 把数组构建成链表，方便本地演示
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
 * 把链表转成数组，方便打印结果
 */
function listToArray(head: ListNode | null): number[] {
  const result: number[] = []
  let current: ListNode | null = head
  while (current !== null) {
    result.push(current.val)
    current = current.next
  }
  return result
}

const reversed: ListNode | null = reverseList(buildList([1, 2, 3]))
console.log(`反转结果：[${listToArray(reversed).join(', ')}]`)
