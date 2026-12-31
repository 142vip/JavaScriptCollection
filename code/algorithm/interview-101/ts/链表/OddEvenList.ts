/**
 * 链表的奇偶重排
 * 思路：用两个指针分别串起奇数位和偶数位结点，最后把偶数位链表接到奇数位链表末尾
 * 时间复杂度 O(n)，空间复杂度 O(1)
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
 * 将链表的奇数位结点和偶数位结点分别排在一起
 */
function oddEvenList(head: ListNode | null): ListNode | null {
  if (head === null || head.next === null)
    return head
  let odd: ListNode = head
  let even: ListNode | null = head.next
  // 保存偶数链表的头结点，最后拼接
  const evenHead: ListNode = even
  while (even !== null && even.next !== null) {
    const nextOdd: ListNode = even.next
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

/**
 * 把链表转换成数组
 */
function listToArray(head: ListNode | null): number[] {
  const values: number[] = []
  let current: ListNode | null = head
  while (current !== null) {
    values.push(current.val)
    current = current.next
  }
  return values
}

// 奇偶重排 1 -> 2 -> 3 -> 4 -> 5
const result: ListNode | null = oddEvenList(buildList([1, 2, 3, 4, 5]))
console.log(`奇偶重排结果：[${listToArray(result).join(', ')}]`)
