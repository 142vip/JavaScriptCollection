/**
 * 反转链表
 * 思路：三指针迭代，先用 next 保存后继，再把当前结点的 next 指回前驱
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 单链表结点定义
 */
class ListNode {
  /**
   * @param {number} val 结点值
   * @param {ListNode | null} next 后继结点
   */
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
    // 先保存后继，再改指针方向
    const next = current.next
    current.next = prev
    prev = current
    current = next
  }
  return prev
}

/**
 * 把数组构建成链表，方便本地演示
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
 * 把链表转成数组，方便打印结果
 * @param {ListNode | null} head 链表头结点
 * @returns {number[]} 结点值数组
 */
function listToArray(head) {
  const result = []
  let current = head
  while (current !== null) {
    result.push(current.val)
    current = current.next
  }
  return result
}

const reversed = reverseList(buildList([1, 2, 3]))
console.log(`反转结果：[${listToArray(reversed).join(', ')}]`)
