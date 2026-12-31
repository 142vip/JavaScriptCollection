import { log } from 'node:console'

/**
 * 判断一个链表是否为回文结构
 * 思路：快慢指针找到中点并反转后半段，再从头结点和后半段头结点逐位比较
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
 * 反转单链表
 */
function reverse(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null
  let current: ListNode | null = head
  while (current !== null) {
    const next: ListNode | null = current.next
    current.next = prev
    prev = current
    current = next
  }
  return prev
}

/**
 * 判断链表是否为回文结构
 */
function isPail(head: ListNode | null): boolean {
  if (head === null || head.next === null)
    return true
  // 快慢指针找到中点
  let slow: ListNode = head
  let fast: ListNode = head
  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next!
    fast = fast.next.next
  }
  // 反转后半段
  let left: ListNode | null = head
  const second = reverse(slow.next)
  let right = second
  while (left !== null && right !== null && left.val === right.val) {
    left = left.next
    right = right.next
  }
  // 无论是否为回文，都恢复后半段，避免改变调用方的链表。
  slow.next = reverse(second)
  return right === null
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

// 回文链表 1 -> 2 -> 2 -> 1 与非回文链表 1 -> 2 -> 3
log(`链表 [1, 2, 2, 1] 是否为回文：${isPail(buildList([1, 2, 2, 1]))}`)
log(`链表 [1, 2, 3] 是否为回文：${isPail(buildList([1, 2, 3]))}`)
