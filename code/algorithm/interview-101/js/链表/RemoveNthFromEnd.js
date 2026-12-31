/**
 * 删除链表的倒数第 n 个结点
 * 思路：哨兵结点配合快慢指针，快指针先走 n 步，再同步前进，快指针走到末尾时慢指针在待删结点的前驱
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 删除链表的倒数第 n 个结点
 * @param {ListNode | null} head 链表头结点
 * @param {number} n 倒数位置，从 1 开始
 * @returns {ListNode | null} 删除后的链表头结点
 */
function removeNthFromEnd(head, n) {
  // 哨兵结点，处理删除头结点的场景
  const dummy = new ListNode(0)
  dummy.next = head
  let fast = dummy
  let slow = dummy

  // 快指针先走 n 步
  for (let i = 0; i < n; i++) {
    if (fast === null)
      return dummy.next
    fast = fast.next
  }
  // 快指针走到最后一个结点时，慢指针在待删结点的前驱
  if (fast === null)
    return dummy.next
  while (fast.next !== null) {
    fast = fast.next
    slow = slow.next
  }
  slow.next = slow.next.next
  return dummy.next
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

// 删除 1 -> 2 -> 3 -> 4 -> 5 的倒数第 2 个结点
const result = removeNthFromEnd(buildList([1, 2, 3, 4, 5]), 2)
console.log(`删除倒数第 2 个结点后：[${listToArray(result).join(', ')}]`)
