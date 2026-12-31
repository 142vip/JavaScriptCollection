/**
 * 链表中倒数最后 k 个结点
 * 思路：快指针先走 k 步，然后快慢指针同步前进，快指针走到末尾时慢指针指向倒数第 k 个结点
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
 * 寻找链表倒数第 k 个结点
 */
function findKthToTail(pHead: ListNode | null, k: number): ListNode | null {
  if (pHead === null || k <= 0)
    return null

  let fast: ListNode | null = pHead
  let slow: ListNode | null = pHead
  // 快指针先走 k 步
  for (let i: number = 0; i < k; i++) {
    if (fast === null)
      return null
    fast = fast.next
  }
  // 同步前进，快指针到底时慢指针即为答案
  while (fast !== null) {
    fast = fast.next
    slow = slow!.next
  }
  return slow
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

// 链表：1 -> 2 -> 3 -> 4 -> 5，倒数第 2 个结点是 4
const head: ListNode | null = buildList([1, 2, 3, 4, 5])
console.log(`倒数第 2 个结点的值：${label(findKthToTail(head, 2))}`)
console.log(`k 超出长度时的返回结果：${label(findKthToTail(head, 10))}`)
