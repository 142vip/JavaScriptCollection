/**
 * 链表相加（二）
 * 思路：先反转两个链表使低位在头部，逐位相加并记录进位，最后把结果链表再反转回来
 * 时间复杂度 O(n + m)，空间复杂度 O(1)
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
 * 两个链表代表的整数相加
 * @param {ListNode | null} head1 第一个链表头结点，头结点为高位
 * @param {ListNode | null} head2 第二个链表头结点，头结点为高位
 * @returns {ListNode | null} 相加结果链表的头结点
 */
function addInList(head1, head2) {
  let l1 = reverse(head1)
  let l2 = reverse(head2)
  const dummy = new ListNode(0)
  let current = dummy
  let carry = 0
  while (l1 !== null || l2 !== null || carry !== 0) {
    const sum = (l1 !== null ? l1.val : 0) + (l2 !== null ? l2.val : 0) + carry
    current.next = new ListNode(sum % 10)
    current = current.next
    carry = Math.floor(sum / 10)
    if (l1 !== null)
      l1 = l1.next
    if (l2 !== null)
      l2 = l2.next
  }
  return reverse(dummy.next)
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

/**
 * 把链表转换成数组
 * @param {ListNode | null} head 链表头结点
 * @returns {number[]} 结点值数组
 */
function listToArray(head) {
  const values = []
  let current = head
  while (current !== null) {
    values.push(current.val)
    current = current.next
  }
  return values
}

const result = addInList(buildList([1, 2, 3]), buildList([9, 9]))
console.log(`两数相加结果：[${listToArray(result).join(', ')}]`)
