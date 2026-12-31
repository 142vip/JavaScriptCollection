/**
 * 从尾到头打印链表
 * 思路：从头遍历把结点值收集到数组，最后翻转数组输出
 * 时间复杂度 O(n)，空间复杂度 O(n)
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
 * 从尾到头返回链表的结点值
 * @param {ListNode | null} head 链表头结点
 * @returns {number[]} 逆序的结点值数组
 */
function printListFromTailToHead(head) {
  const result = []
  let current = head
  while (current !== null) {
    result.push(current.val)
    current = current.next
  }
  return result.reverse()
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

const values = printListFromTailToHead(buildList([1, 2, 3]))
console.log(`从尾到头：[${values.join(', ')}]`)
