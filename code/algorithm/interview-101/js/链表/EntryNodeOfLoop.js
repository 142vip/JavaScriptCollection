/**
 * 链表中环的入口结点
 * 思路：快慢指针先找到相遇点，再把一个指针放回头结点，两个指针同步前进，再次相遇处就是环的入口
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

class ListNode {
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
  // 先判断是否有环，并找到相遇点
  while (fast !== null && fast.next !== null) {
    slow = slow.next
    fast = fast.next.next
    if (slow === fast)
      break
  }
  if (fast === null || fast.next === null)
    return null

  // 一个指针回到头结点，两个指针同步前进
  let left = pHead
  let right = slow
  while (left !== right) {
    left = left.next
    right = right.next
  }
  return left
}

/**
 * 把结点转换成输出文本，空结点输出 null
 * @param {ListNode | null} node 结点
 * @returns {string} 结点值文本
 */
function label(node) {
  return node === null ? 'null' : String(node.val)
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

// 构造带环链表：1 -> 2 -> 3 -> 4 -> 5，尾结点指回 3，入口为 3
const loopHead = buildList([1, 2, 3, 4, 5])
let tail = loopHead
while (tail.next !== null)
  tail = tail.next
tail.next = loopHead.next.next
// 构造无环链表：1 -> 2 -> 3
const plainHead = buildList([1, 2, 3])
console.log(`环的入口结点：${label(entryNodeOfLoop(loopHead))}`)
console.log(`无环链表的返回结果：${label(entryNodeOfLoop(plainHead))}`)
