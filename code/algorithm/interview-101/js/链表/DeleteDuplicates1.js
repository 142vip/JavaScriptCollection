/**
 * 删除有序链表中重复的元素（一）
 * 思路：遍历链表，当前结点与下一个结点值相同时跳过下一个结点，否则指针后移
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 删除有序链表中的重复元素，每个元素只保留一个
 * @param {ListNode | null} head 有序链表头结点
 * @returns {ListNode | null} 删除后的链表头结点
 */
function deleteDuplicates(head) {
  if (head === null)
    return null
  let current = head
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

const result = deleteDuplicates(buildList([1, 1, 2, 3, 3]))
console.log(`删除重复元素后的链表：[${listToArray(result).join(', ')}]`)
