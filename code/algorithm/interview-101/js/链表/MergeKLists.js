/**
 * 合并 k 个已排序的链表
 * 思路：分治两两合并，每轮把相邻的两条链表合并成一条，链表数量减半，直到只剩一条
 * 时间复杂度 O(n log k)，空间复杂度 O(1)
 */

class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 合并两个递增排序的链表
 * @param {ListNode | null} l1 第一个链表的头结点
 * @param {ListNode | null} l2 第二个链表的头结点
 * @returns {ListNode | null} 合并后的链表头结点
 */
function mergeTwo(l1, l2) {
  const dummy = new ListNode(0)
  let current = dummy
  let a = l1
  let b = l2
  while (a !== null && b !== null) {
    if (a.val <= b.val) {
      current.next = a
      a = a.next
    }
    else {
      current.next = b
      b = b.next
    }
    current = current.next
  }
  current.next = a !== null ? a : b
  return dummy.next
}

/**
 * 合并 k 个递增排序的链表
 * @param {Array<ListNode | null>} lists 链表头结点数组
 * @returns {ListNode | null} 合并后的链表头结点
 */
function mergeKLists(lists) {
  if (lists.length === 0)
    return null
  let current = [...lists]
  // 两两合并，直到只剩一个链表
  while (current.length > 1) {
    const next = []
    for (let i = 0; i < current.length; i += 2) {
      const right = i + 1 < current.length ? current[i + 1] : null
      next.push(mergeTwo(current[i], right))
    }
    current = next
  }
  return current[0]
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

// 合并 [1, 4, 5]、[1, 3, 4]、[2, 6] 三条有序链表
const lists = [buildList([1, 4, 5]), buildList([1, 3, 4]), buildList([2, 6])]
const result = mergeKLists(lists)
console.log(`合并 3 条有序链表：[${listToArray(result).join(', ')}]`)
