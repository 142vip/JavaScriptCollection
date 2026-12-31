/**
 * 链表中环的入口结点
 * 思路：快慢指针判环，相遇后一个指针回到头结点，两指针同步前进再次相遇即为入口
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 单链表结点定义
 */
class ListNode {
  /**
   * @param {number} val 结点值
   * @param {ListNode | null} next 后继结点
   */
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 寻找链表中环的入口结点
 * @param {ListNode | null} pHead 链表头结点
 * @returns {ListNode | null} 环的入口结点，无环时返回 null
 */
function entryNodeOfLoop(pHead) {
  let slow = pHead
  let fast = pHead

  while (fast !== null && fast.next !== null) {
    slow = slow.next
    fast = fast.next.next
    if (slow === fast) {
      // 一个指针回头结点，两者同步前进，再次相遇即为入口
      let entry = pHead
      while (entry !== slow) {
        entry = entry.next
        slow = slow.next
      }
      return entry
    }
  }
  return null
}

/**
 * 把数组构建成链表，方便本地演示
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

// 构造带环链表：1 -> 2 -> 3 -> 4 -> 5，且 5 指回 3
const head = buildList([1, 2, 3, 4, 5])
const nodes = []
let cursor = head
while (cursor !== null) {
  nodes.push(cursor)
  cursor = cursor.next
}
nodes[4].next = nodes[2]

const entry = entryNodeOfLoop(head)
console.log(`环入口结点：${entry === null ? 'null' : entry.val}`)
const noLoop = entryNodeOfLoop(buildList([1, 2]))
console.log(`无环链表结果：${noLoop === null ? 'null' : noLoop.val}`)
