/**
 * 两个链表的第一个公共结点
 * 思路：两个指针分别从两个链表头出发，走完当前链表后切换到另一个链表头，相遇处即第一个公共结点
 * 时间复杂度 O(n + m)，空间复杂度 O(1)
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
 * 把结点转换成输出文本，空结点输出 null
 */
function label(node: ListNode | null): string {
  return node === null ? 'null' : String(node.val)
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

// 两个链表共享尾部 6 -> 7
const common: ListNode | null = buildList([6, 7])
const head1: ListNode | null = buildList([1, 2, 3])
let tail1: ListNode = head1!
while (tail1.next !== null)
  tail1 = tail1.next
tail1.next = common
const head2: ListNode | null = buildList([4, 5])
let tail2: ListNode = head2!
while (tail2.next !== null)
  tail2 = tail2.next
tail2.next = common
// 与链表一不相交的链表
const other: ListNode | null = buildList([9])
console.log(`第一个公共结点的值：${label(findFirstCommonNode(head1, head2))}`)
console.log(`不相交链表的返回结果：${label(findFirstCommonNode(head1, other))}`)
