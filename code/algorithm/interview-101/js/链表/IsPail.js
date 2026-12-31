/**
 * 判断一个链表是否为回文结构
 * 思路：快慢指针找到中点并反转后半段，再从头结点和后半段头结点逐位比较
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 反转单链表
 * @param {ListNode | null} head 链表头结点
 * @returns {ListNode | null} 反转后的链表头结点
 */
function reverse(head) {
  let prev = null
  let current = head
  while (current !== null) {
    const next = current.next
    current.next = prev
    prev = current
    current = next
  }
  return prev
}

/**
 * 判断链表是否为回文结构
 * @param {ListNode | null} head 链表头结点
 * @returns {boolean} 是否为回文
 */
function isPail(head) {
  if (head === null || head.next === null)
    return true
  // 快慢指针找到中点
  let slow = head
  let fast = head
  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next
    fast = fast.next.next
  }
  // 反转后半段
  let left = head
  let right = reverse(slow.next)
  while (right !== null) {
    if (left.val !== right.val)
      return false
    left = left.next
    right = right.next
  }
  return true
}

/**
 * 把数组构建成单链表
 * @param {number[]} values 结点值数组
 * @returns {ListNode | null} 链表头结点
 */
function buildList(values) {
  const dummy = new ListNode(0)
  let tail = dummy
  for (const value of values) {
    tail.next = new ListNode(value)
    tail = tail.next
  }
  return dummy.next
}

// 回文链表 1 -> 2 -> 2 -> 1 与非回文链表 1 -> 2 -> 3
console.log(`链表 [1, 2, 2, 1] 是否为回文：${isPail(buildList([1, 2, 2, 1]))}`)
console.log(`链表 [1, 2, 3] 是否为回文：${isPail(buildList([1, 2, 3]))}`)
