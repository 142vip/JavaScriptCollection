/**
 * 单链表的排序
 * 思路：归并排序，快慢指针找到中点并把链表断开，递归排序两段后合并两个有序链表
 * 时间复杂度 O(n log n)，空间复杂度 O(log n)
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
function mergeTwo(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const dummy: ListNode = new ListNode(0)
  let current: ListNode = dummy
  let a: ListNode | null = l1
  let b: ListNode | null = l2
  while (a !== null && b !== null) {
    if (a.val <= b.val) {
      current.next = a
      a = a.next
    }
    else {
      current.next = b
      b = b.next
    }
    current = current.next
  }
  current.next = a !== null ? a : b
  return dummy.next
}

/**
 * 对单链表进行升序排序
 */
function sortInList(head: ListNode | null): ListNode | null {
  if (head === null || head.next === null)
    return head
  // 快慢指针找中点
  let slow: ListNode = head
  let fast: ListNode | null = head.next
  while (fast !== null && fast.next !== null) {
    slow = slow.next!
    fast = fast.next.next
  }
  // 断开链表
  const right: ListNode | null = slow.next
  slow.next = null
  return mergeTwo(sortInList(head), sortInList(right))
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

// 排序 4 -> 2 -> 1 -> 3
const result: ListNode | null = sortInList(buildList([4, 2, 1, 3]))
console.log(`排序结果：[${listToArray(result).join(', ')}]`)
