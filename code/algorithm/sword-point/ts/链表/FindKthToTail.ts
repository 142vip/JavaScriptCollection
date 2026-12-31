import { log } from 'node:console'

/**
 * 链表中倒数第K个结点
 * 思路：快指针先走 k 步，再和慢指针同步前进，快指针到底时慢指针就是倒数第 k 个结点
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 单链表结点定义
 */
class ListNode {
  val: number
  next: ListNode | null

  constructor(val: number, next: ListNode | null = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 寻找链表倒数第 k 个结点
 */
function findKthToTail(pHead: ListNode | null, k: number): ListNode | null {
  if (pHead === null || k <= 0)
    return null

  let fast: ListNode | null = pHead
  let slow: ListNode | null = pHead
  // 快指针先走 k 步
  for (let i = 0; i < k; i++) {
    if (fast === null)
      return null
    fast = fast.next
  }
  // 同步前进，快指针到底时慢指针即为答案
  while (fast !== null && slow !== null) {
    fast = fast.next
    slow = slow.next
  }
  return slow
}

/**
 * 把数组构建成链表，方便本地演示
 */
function buildList(values: number[]): ListNode | null {
  const dummy: ListNode = new ListNode(0)
  let tail: ListNode = dummy
  for (const value of values) {
    tail.next = new ListNode(value)
    tail = tail.next
  }
  return dummy.next
}

const head: ListNode | null = buildList([1, 2, 3, 4, 5])
const node: ListNode | null = findKthToTail(head, 2)
log(`倒数第 2 个结点：${node === null ? 'null' : node.val}`)
log(`k 越界结果：${findKthToTail(head, 6) === null ? 'null' : '非空'}`)
