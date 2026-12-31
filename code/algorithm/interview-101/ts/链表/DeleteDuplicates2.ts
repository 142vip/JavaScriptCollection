/**
 * 删除有序链表中重复的元素（二）
 * 思路：用哨兵结点记录待删除结点的前驱，遇到连续重复的值时整段跳过，否则前驱指针后移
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
 * 删除有序链表中所有重复出现的元素，只保留只出现一次的元素
 */
function deleteDuplicatesII(head: ListNode | null): ListNode | null {
  // 哨兵结点，便于处理头结点被删除的情况
  const dummy: ListNode = new ListNode(0)
  dummy.next = head
  let prev: ListNode = dummy
  let current: ListNode | null = head

  while (current !== null) {
    if (current.next !== null && current.next.val === current.val) {
      // 跳过所有值相同的结点
      const value: number = current.val
      while (current !== null && current.val === value) {
        current = current.next
      }
      prev.next = current
    }
    else {
      prev = current
      current = current.next
    }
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

const result: ListNode | null = deleteDuplicatesII(buildList([1, 1, 2, 3, 3, 4]))
console.log(`删除所有重复元素后的链表：[${listToArray(result).join(', ')}]`)
