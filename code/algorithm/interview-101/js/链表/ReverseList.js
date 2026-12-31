/**
 * 反转链表
 * 思路：遍历链表并用 prev 指针记录已反转部分的头结点，逐个把当前结点的 next 指回 prev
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
 * @param {ListNode | null} pHead 原链表头结点
 * @returns {ListNode | null} 反转后的链表头结点
 */
function reverseList(pHead) {
  let prev = null
  let current = pHead
  while (current !== null) {
    // 先保存后继结点，防止断链
    const next = current.next
    current.next = prev
    prev = current
    current = next
  }
  return prev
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

// 反转 1 -> 2 -> 3
const result = reverseList(buildList([1, 2, 3]))
console.log(`反转结果：[${listToArray(result).join(', ')}]`)
