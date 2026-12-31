/**
 * 删除链表中重复的结点
 * 思路：链表有序，重复结点一定相邻；用哨兵结点配合 prev/current 跳过整段相同值的结点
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
 * 删除排序链表中所有重复的结点
 * @param {ListNode | null} pHead 链表头结点
 * @returns {ListNode | null} 处理后的链表头结点
 */
function deleteDuplication(pHead) {
  const dummy = new ListNode(0)
  dummy.next = pHead
  let prev = dummy
  let current = pHead

  while (current !== null) {
    const next = current.next
    if (next !== null && next.val === current.val) {
      // 跳过所有与 current 值相同的结点
      let temp = next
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

const result = deleteDuplication(buildList([1, 2, 3, 3, 4, 4, 5]))
console.log(`删除重复结点：[${listToArray(result).join(', ')}]`)
