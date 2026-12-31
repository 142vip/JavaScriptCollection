/**
 * 链表中环的入口结点
 * 思路：快慢指针判环，相遇后一个指针回到头结点，两指针同步前进再次相遇即为入口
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
 * 寻找链表中环的入口结点
 */
function entryNodeOfLoop(pHead: ListNode | null): ListNode | null {
  let slow: ListNode | null = pHead
  let fast: ListNode | null = pHead

  while (fast !== null && fast.next !== null) {
    slow = slow!.next
    fast = fast.next.next
    if (slow === fast) {
      // 一个指针回头结点，两者同步前进，再次相遇即为入口
      let entry: ListNode | null = pHead
      while (entry !== slow) {
        entry = entry!.next
        slow = slow!.next
      }
      return entry
    }
  }
  return null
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

// 构造带环链表：1 -> 2 -> 3 -> 4 -> 5，且 5 指回 3
const head: ListNode | null = buildList([1, 2, 3, 4, 5])
const nodes: ListNode[] = []
let cursor: ListNode | null = head
while (cursor !== null) {
  nodes.push(cursor)
  cursor = cursor.next
}
nodes[4].next = nodes[2]

const entry: ListNode | null = entryNodeOfLoop(head)
console.log(`环入口结点：${entry === null ? 'null' : entry.val}`)
const noLoop: ListNode | null = entryNodeOfLoop(buildList([1, 2]))
console.log(`无环链表结果：${noLoop === null ? 'null' : noLoop.val}`)
