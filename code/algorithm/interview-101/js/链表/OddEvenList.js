/**
 * 链表的奇偶重排
 * 思路：用两个指针分别串起奇数位和偶数位结点，最后把偶数位链表接到奇数位链表末尾
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

class ListNode {
  constructor(val, next = null) {
    this.val = val
    this.next = next
  }
}

/**
 * 将链表的奇数位结点和偶数位结点分别排在一起
 * @param {ListNode | null} head 链表头结点
 * @returns {ListNode | null} 重排后的链表头结点
 */
function oddEvenList(head) {
  if (head === null || head.next === null)
    return head
  let odd = head
  let even = head.next
  // 保存偶数链表的头结点，最后拼接
  const evenHead = even
  while (even !== null && even.next !== null) {
    const nextOdd = even.next
    odd.next = nextOdd
    odd = nextOdd
    even.next = nextOdd.next
    even = nextOdd.next
  }
  odd.next = evenHead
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

// 奇偶重排 1 -> 2 -> 3 -> 4 -> 5
const result = oddEvenList(buildList([1, 2, 3, 4, 5]))
console.log(`奇偶重排结果：[${listToArray(result).join(', ')}]`)
