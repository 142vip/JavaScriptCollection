/**
 * 散列表（拉链法）
 * 思路：用除留余数法计算散列地址，同义词挂到同一个单链表中，插入时头插，查找时顺链逐个比较
 * 时间复杂度 平均 O(1)，最坏 O(n)，空间复杂度 O(n)
 */

const TABLE_SIZE: number = 11

interface HashNode {
  key: number
  next: HashNode | null
}

/**
 * 散列函数（除留余数法）
 * @param key 关键字
 * @returns 散列地址
 */
function hashFunc(key: number): number {
  return ((key % TABLE_SIZE) + TABLE_SIZE) % TABLE_SIZE
}

/**
 * 创建一张空的散列表，每个槽位存放一个单链表的头指针
 * @returns 桶数组
 */
function createTable(): (HashNode | null)[] {
  return Array.from({ length: TABLE_SIZE }, (): HashNode | null => null)
}

/**
 * 插入关键字：头插到对应桶的链表中
 * @param table 桶数组
 * @param key 待插入关键字
 */
function insertKey(table: (HashNode | null)[], key: number): void {
  const bucket: number = hashFunc(key)
  table[bucket] = { key, next: table[bucket] }
}

/**
 * 查找关键字：命中返回 true，否则返回 false
 * @param table 桶数组
 * @param key 目标关键字
 * @returns 是否命中
 */
function searchKey(table: (HashNode | null)[], key: number): boolean {
  for (let cur: HashNode | null = table[hashFunc(key)]; cur !== null; cur = cur.next) {
    if (cur.key === key)
      return true
  }
  return false
}

/**
 * 打印每个槽位的链表，用于观察冲突分布
 * @param table 桶数组
 */
function printTable(table: (HashNode | null)[]): void {
  for (let i: number = 0; i < TABLE_SIZE; i++) {
    const keys: number[] = []
    for (let cur: HashNode | null = table[i]; cur !== null; cur = cur.next)
      keys.push(cur.key)
    // 关键字前统一补一个空格，空槽位就不会在行尾留空格
    const suffix: string = keys.map((key: number): string => ` ${key}`).join('')
    console.log(`${String(i).padStart(2, ' ')}:${suffix}`)
  }
}

const table: (HashNode | null)[] = createTable()
const data: number[] = [19, 14, 23, 1, 68, 20, 84, 27, 55, 11, 10]
for (const key of data)
  insertKey(table, key)

console.log(`散列表（key % ${TABLE_SIZE} + 拉链法）：`)
printTable(table)

const queries: number[] = [23, 99]
for (const key of queries)
  console.log(`查找 ${key}：${searchKey(table, key) ? '成功' : '失败'}`)
