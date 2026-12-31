/**
 * 链表中倒数第K个结点
 * 思路：快指针先走 k 步，再和慢指针同步前进，快指针到底时慢指针就是倒数第 k 个结点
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
 * 寻找链表倒数第 k 个结点
 * @param {ListNode | null} pHead 链表头结点
 * @param {number} k 倒数位置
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

const head = buildList([1, 2, 3, 4, 5])
const node = findKthToTail(head, 2)
console.log(`倒数第 2 个结点：${node === null ? 'null' : node.val}`)
console.log(`k 越界结果：${findKthToTail(head, 6) === null ? 'null' : '非空'}`)
