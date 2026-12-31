/**
 * 链表中的结点每 k 个一组翻转
 * 思路：哨兵结点定位每组的前驱，检查剩余结点是否够 k 个后原地反转该组，再把上一组接到本组新的头结点上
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
 * 反转链表，每 k 个结点一组
 */
function reverseGroup(head: ListNode | null, k: number): ListNode | null {
  if (head === null || k <= 1)
    return head
  // 哨兵结点，统一处理第一组
  const dummy: ListNode = new ListNode(0)
  dummy.next = head
  let groupPrev: ListNode = dummy
  let current: ListNode | null = head

  while (current !== null) {
    // 检查剩余结点是否够 k 个
    let last: ListNode | null = current
    for (let i: number = 1; i < k; i++) {
      last = last!.next
      if (last === null)
        return dummy.next
    }
    const nextGroup: ListNode | null = last!.next
    // 反转 current 到 last 这一组
    const groupHead: ListNode = current
    let prev: ListNode | null = nextGroup
    while (current !== null && current !== nextGroup) {
      const next: ListNode | null = current.next
      current.next = prev
      prev = current
      current = next
    }
    // 接上上一组
    groupPrev.next = last
    groupPrev = groupHead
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

// 1 -> 2 -> 3 -> 4 -> 5 每 2 个一组翻转，末尾不足 2 个的保持原样
const result: ListNode | null = reverseGroup(buildList([1, 2, 3, 4, 5]), 2)
console.log(`每 2 个一组翻转后：[${listToArray(result).join(', ')}]`)
