/**
 * 两个链表的第一个公共结点
 * 思路：两个指针分别从两个链表头出发，走完当前链表后切换到另一个链表头，相遇处即第一个公共结点
 * 时间复杂度 O(n + m)，空间复杂度 O(1)
 */

class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 寻找两个链表的第一个公共结点
 * @param {ListNode | null} pHead1 第一个链表头结点
 * @param {ListNode | null} pHead2 第二个链表头结点
 * @returns {ListNode | null} 第一个公共结点，不存在时返回 null
 */
function findFirstCommonNode(pHead1, pHead2) {
  let a = pHead1
  let b = pHead2
  // 两个指针每轮各前进一步，走到末尾后切到另一个链表头
  while (a !== b) {
    a = a === null ? pHead2 : a.next
    b = b === null ? pHead1 : b.next
  }
  return a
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

// 两个链表共享尾部 6 -> 7
const common = buildList([6, 7])
const head1 = buildList([1, 2, 3])
let tail1 = head1
while (tail1.next !== null)
  tail1 = tail1.next
tail1.next = common
const head2 = buildList([4, 5])
let tail2 = head2
while (tail2.next !== null)
  tail2 = tail2.next
tail2.next = common
// 与链表一不相交的链表
const other = buildList([9])
console.log(`第一个公共结点的值：${label(findFirstCommonNode(head1, head2))}`)
console.log(`不相交链表的返回结果：${label(findFirstCommonNode(head1, other))}`)
