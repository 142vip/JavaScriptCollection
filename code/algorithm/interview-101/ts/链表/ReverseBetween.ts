/**
 * 链表内指定区间反转
 * 思路：哨兵结点定位第 m 个结点的前驱，再逐个把区间内后续结点插到前驱之后完成反转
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
 * 反转链表中第 m 个到第 n 个结点
 */
function reverseBetween(head: ListNode | null, m: number, n: number): ListNode | null {
  // 哨兵结点，便于处理 m = 1
  const dummy: ListNode = new ListNode(0)
  dummy.next = head
  let prev: ListNode = dummy
  // 找到第 m 个结点的前驱
  for (let i: number = 1; i < m; i++) {
    prev = prev.next!
  }

  const current: ListNode = prev.next!
  for (let i: number = 0; i < n - m; i++) {
    // 把 current 的后继插到 prev 后面
    const next: ListNode = current.next!
    current.next = next.next
    next.next = prev.next
    prev.next = next
  }
  return dummy.next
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

/**
 * 把链表转换成数组
 */
function listToArray(head: ListNode | null): number[] {
  const values: number[] = []
  let current: ListNode | null = head
  while (current !== null) {
    values.push(current.val)
    current = current.next
  }
  return values
}

// 反转 1 -> 2 -> 3 -> 4 -> 5 中第 2 到第 4 个结点
const result: ListNode | null = reverseBetween(buildList([1, 2, 3, 4, 5]), 2, 4)
console.log(`反转第 2 到第 4 个结点后：[${listToArray(result).join(', ')}]`)
