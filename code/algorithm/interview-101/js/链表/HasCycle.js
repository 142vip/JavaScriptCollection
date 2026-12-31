/**
 * 判断链表中是否有环
 * 思路：快慢指针，快指针每次走两步，慢指针每次走一步，如果两者相遇则存在环
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 判断链表是否有环
 * @param {ListNode | null} head 链表头结点
 * @returns {boolean} 是否存在环
 */
function hasCycle(head) {
  let slow = head
  let fast = head
  while (fast !== null && fast.next !== null) {
    slow = slow.next
    fast = fast.next.next
    if (slow === fast)
      return true
  }
  return false
}

/**
 * 把数组构建成单链表
 * @param {number[]} values 结点值数组
 * @returns {ListNode | null} 链表头结点
 */
function buildList(values) {
  const dummy = new ListNode(0)
  let tail = dummy
  for (const value of values) {
    tail.next = new ListNode(value)
    tail = tail.next
  }
  return dummy.next
}

// 有环链表：1 -> 2 -> 3 -> 4，尾结点指回 2
const loopHead = buildList([1, 2, 3, 4])
let tail = loopHead
while (tail.next !== null)
  tail = tail.next
tail.next = loopHead.next
// 无环链表：1 -> 2 -> 3
const plainHead = buildList([1, 2, 3])
console.log(`有环链表：${hasCycle(loopHead)}`)
console.log(`无环链表：${hasCycle(plainHead)}`)
