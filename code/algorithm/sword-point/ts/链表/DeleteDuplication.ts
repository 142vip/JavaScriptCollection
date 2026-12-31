/**
 * 删除链表中重复的结点
 * 思路：链表有序，重复结点一定相邻；用哨兵结点配合 prev/current 跳过整段相同值的结点
 * 时间复杂度 O(n)，空间复杂度 O(1)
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
 * 删除排序链表中所有重复的结点
 */
function deleteDuplication(pHead: ListNode | null): ListNode | null {
  const dummy: ListNode = new ListNode(0)
  dummy.next = pHead
  let prev: ListNode = dummy
  let current: ListNode | null = pHead

  while (current !== null) {
    const next: ListNode | null = current.next
    if (next !== null && next.val === current.val) {
      // 跳过所有与 current 值相同的结点
      let temp: ListNode | null = next
      while (temp !== null && temp.val === current.val)
        temp = temp.next
      prev.next = temp
      current = temp
    }
    else {
      prev = current
      current = next
    }
  }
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

const result: ListNode | null = deleteDuplication(buildList([1, 2, 3, 3, 4, 4, 5]))
console.log(`删除重复结点：[${listToArray(result).join(', ')}]`)
