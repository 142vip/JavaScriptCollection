/**
 * 删除有序链表中重复的元素（一）
 * 思路：遍历链表，当前结点与下一个结点值相同时跳过下一个结点，否则指针后移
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
 * 删除有序链表中的重复元素，每个元素只保留一个
 */
function deleteDuplicates(head: ListNode | null): ListNode | null {
  if (head === null)
    return null
  let current: ListNode = head
  while (current.next !== null) {
    if (current.val === current.next.val) {
      // 跳过重复结点
      current.next = current.next.next
    }
    else {
      current = current.next
    }
  }
  return head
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

const result: ListNode | null = deleteDuplicates(buildList([1, 1, 2, 3, 3]))
console.log(`删除重复元素后的链表：[${listToArray(result).join(', ')}]`)
