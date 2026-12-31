/**
 * 两个链表的第一个公共结点
 * 思路：两指针走到末尾后切到对方链表头继续走，相交时会在第一个公共结点相遇，不相交时同时为 null
 * 时间复杂度 O(m + n)，空间复杂度 O(1)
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

// 链表 A：1 -> 2 -> 3，链表 B：4 -> 5 -> 3，两者共用结点 3
const headA = buildList([1, 2, 3])
const tailA = headA.next.next
const headB = buildList([4, 5])
headB.next.next = tailA

const common = findFirstCommonNode(headA, headB)
console.log(`公共结点：${common === null ? 'null' : common.val}`)

// 不相交的两条链表
const noCommon = findFirstCommonNode(buildList([1, 2]), buildList([3, 4]))
console.log(`无公共结点结果：${noCommon === null ? 'null' : noCommon.val}`)
