/**
 * 判断链表中是否有环
 * 思路：快慢指针，快指针每次走两步，慢指针每次走一步，如果两者相遇则存在环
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
 * 判断链表是否有环
 */
function hasCycle(head: ListNode | null): boolean {
  let slow: ListNode | null = head
  let fast: ListNode | null = head
  while (fast !== null && fast.next !== null) {
    slow = slow!.next
    fast = fast.next.next
    if (slow === fast)
      return true
  }
  return false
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

// 有环链表：1 -> 2 -> 3 -> 4，尾结点指回 2
const loopHead: ListNode | null = buildList([1, 2, 3, 4])
let tail: ListNode = loopHead!
while (tail.next !== null)
  tail = tail.next
tail.next = loopHead!.next
// 无环链表：1 -> 2 -> 3
const plainHead: ListNode | null = buildList([1, 2, 3])
console.log(`有环链表：${hasCycle(loopHead)}`)
console.log(`无环链表：${hasCycle(plainHead)}`)
