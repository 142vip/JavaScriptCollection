/**
 * 链表中倒数最后 k 个结点
 * 思路：快指针先走 k 步，然后快慢指针同步前进，快指针走到末尾时慢指针指向倒数第 k 个结点
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 寻找链表倒数第 k 个结点
 * @param {ListNode | null} pHead 链表头结点
 * @param {number} k 倒数位置，从 1 开始
 * @returns {ListNode | null} 倒数第 k 个结点，不存在时返回 null
 */
function findKthToTail(pHead, k) {
  if (pHead === null || k <= 0)
    return null

  let fast = pHead
  let slow = pHead
  // 快指针先走 k 步
  for (let i = 0; i < k; i++) {
    if (fast === null)
      return null
    fast = fast.next
  }
  // 同步前进，快指针到底时慢指针即为答案
  while (fast !== null) {
    fast = fast.next
    slow = slow.next
  }
  return slow
}

/**
 * 把结点转换成输出文本，空结点输出 null
 * @param {ListNode | null} node 结点
 * @returns {string} 结点值文本
 */
function label(node) {
  return node === null ? 'null' : String(node.val)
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

// 链表：1 -> 2 -> 3 -> 4 -> 5，倒数第 2 个结点是 4
const head = buildList([1, 2, 3, 4, 5])
console.log(`倒数第 2 个结点的值：${label(findKthToTail(head, 2))}`)
console.log(`k 超出长度时的返回结果：${label(findKthToTail(head, 10))}`)
