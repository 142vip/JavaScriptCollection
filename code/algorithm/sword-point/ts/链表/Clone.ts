/**
 * 复杂链表的复制
 * 思路：哈希表记录「原结点 -> 新结点」，第一遍建新结点，第二遍通过映射连 next 和 random
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 复杂链表结点定义
 */
class RandomListNode {
  label: number
  next: RandomListNode | null
  random: RandomListNode | null

  constructor(label: number, next: RandomListNode | null = null, random: RandomListNode | null = null) {
    this.label = label
    this.next = next
    this.random = random
  }
}

/**
 * 复杂链表的深拷贝
 */
function clone(pHead: RandomListNode | null): RandomListNode | null {
  if (pHead === null)
    return null

  // 记录原结点到新结点的映射
  const map = new Map<RandomListNode, RandomListNode>()
  let current: RandomListNode | null = pHead
  while (current !== null) {
    map.set(current, new RandomListNode(current.label))
    current = current.next
  }

  current = pHead
  while (current !== null) {
    const copied: RandomListNode = map.get(current)!
    copied.next = current.next === null ? null : map.get(current.next)!
    copied.random = current.random === null ? null : map.get(current.random)!
    current = current.next
  }
  return map.get(pHead)!
}

// 构造 1 -> 2 -> 3，random 分别指向 3、1、null
const n1: RandomListNode = new RandomListNode(1)
const n2: RandomListNode = new RandomListNode(2)
const n3: RandomListNode = new RandomListNode(3)
n1.next = n2
n2.next = n3
n1.random = n3
n2.random = n1

const copied: RandomListNode | null = clone(n1)

// 打印复制后的链表，同时检查是否所有结点都是新结点
const originals: (RandomListNode | null)[] = [n1, n2, n3]
const parts: string[] = []
let isDeepCopy = true
let cursor: RandomListNode | null = copied
while (cursor !== null) {
  parts.push(`${cursor.label}(${cursor.random === null ? 'null' : cursor.random.label})`)
  if (originals.includes(cursor) || originals.includes(cursor.next) || originals.includes(cursor.random))
    isDeepCopy = false
  cursor = cursor.next
}
console.log(`复制结果：${parts.join(' -> ')}`)
console.log(`是否深拷贝：${isDeepCopy}`)
