/**
 * 从尾到头打印链表
 * 思路：从头遍历把结点值收集到数组，最后翻转数组输出
 * 时间复杂度 O(n)，空间复杂度 O(n)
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
 * 从尾到头返回链表的结点值
 */
function printListFromTailToHead(head: ListNode | null): number[] {
  const result: number[] = []
  let current: ListNode | null = head
  while (current !== null) {
    result.push(current.val)
    current = current.next
  }
  return result.reverse()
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

const values: number[] = printListFromTailToHead(buildList([1, 2, 3]))
console.log(`从尾到头：[${values.join(', ')}]`)
