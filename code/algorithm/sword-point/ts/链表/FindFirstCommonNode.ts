/**
 * 两个链表的第一个公共结点
 * 思路：两指针走到末尾后切到对方链表头继续走，相交时会在第一个公共结点相遇，不相交时同时为 null
 * 时间复杂度 O(m + n)，空间复杂度 O(1)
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
 * 寻找两个链表的第一个公共结点
 */
function findFirstCommonNode(pHead1: ListNode | null, pHead2: ListNode | null): ListNode | null {
  let a: ListNode | null = pHead1
  let b: ListNode | null = pHead2
  // 两个指针每轮各前进一步，走到末尾后切到另一个链表头
  while (a !== b) {
    a = a === null ? pHead2 : a.next
    b = b === null ? pHead1 : b.next
  }
  return a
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

// 链表 A：1 -> 2 -> 3，链表 B：4 -> 5 -> 3，两者共用结点 3
const headA: ListNode | null = buildList([1, 2, 3])
const tailA: ListNode | null = headA!.next!.next
const headB: ListNode | null = buildList([4, 5])
headB!.next!.next = tailA

const common: ListNode | null = findFirstCommonNode(headA, headB)
console.log(`公共结点：${common === null ? 'null' : common.val}`)

// 不相交的两条链表
const noCommon: ListNode | null = findFirstCommonNode(buildList([1, 2]), buildList([3, 4]))
console.log(`无公共结点结果：${noCommon === null ? 'null' : noCommon.val}`)
