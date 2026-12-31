/**
 * 合并两个排序的链表
 * 思路：哨兵结点 + 双指针逐个比较，把较小结点接到结果链表末尾，剩余部分整段接上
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
 * 合并两个递增排序的链表
 */
function merge(pHead1: ListNode | null, pHead2: ListNode | null): ListNode | null {
  const dummy: ListNode = new ListNode(0) // 哨兵结点，省掉头结点的特判
  let current: ListNode = dummy
  let l1: ListNode | null = pHead1
  let l2: ListNode | null = pHead2

  while (l1 !== null && l2 !== null) {
    if (l1.val <= l2.val) {
      current.next = l1
      l1 = l1.next
    }
    else {
      current.next = l2
      l2 = l2.next
    }
    current = current.next
  }

  // 剩余的链表整段接上
  current.next = l1 ?? l2
  return dummy.next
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

/**
 * 把链表转成数组，方便打印结果
 */
function listToArray(head: ListNode | null): number[] {
  const result: number[] = []
  let current: ListNode | null = head
  while (current !== null) {
    result.push(current.val)
    current = current.next
  }
  return result
}

const merged: ListNode | null = merge(buildList([1, 3, 5]), buildList([2, 4, 6]))
console.log(`合并结果：[${listToArray(merged).join(', ')}]`)
