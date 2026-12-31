/**
 * 散列表（拉链法）
 * 思路：用除留余数法计算散列地址，同义词挂到同一个单链表中，插入时头插，查找时顺链逐个比较
 * 时间复杂度 平均 O(1)，最坏 O(n)，空间复杂度 O(n)
 */

const TABLE_SIZE = 11

/**
 * 散列函数（除留余数法）
 * @param {number} key 关键字
 * @returns {number} 散列地址
 */
function hashFunc(key) {
  return ((key % TABLE_SIZE) + TABLE_SIZE) % TABLE_SIZE
}

/**
 * 创建一张空的散列表，每个槽位存放一个单链表的头指针
 * @returns {{ key: number, next: object | null }[]} 桶数组
 */
function createTable() {
  return Array.from({ length: TABLE_SIZE }, () => null)
}

/**
 * 插入关键字：头插到对应桶的链表中
 * @param {object[]} table 桶数组
 * @param {number} key 待插入关键字
 */
function insertKey(table, key) {
  const bucket = hashFunc(key)
  table[bucket] = { key, next: table[bucket] }
}

/**
 * 查找关键字：命中返回 true，否则返回 false
 * @param {object[]} table 桶数组
 * @param {number} key 目标关键字
 * @returns {boolean} 是否命中
 */
function searchKey(table, key) {
  for (let cur = table[hashFunc(key)]; cur !== null; cur = cur.next) {
    if (cur.key === key)
      return true
  }
  return false
}

/**
 * 打印每个槽位的链表，用于观察冲突分布
 * @param {object[]} table 桶数组
 */
function printTable(table) {
  for (let i = 0; i < TABLE_SIZE; i++) {
    const keys = []
    for (let cur = table[i]; cur !== null; cur = cur.next)
      keys.push(cur.key)
    // 关键字前统一补一个空格，空槽位就不会在行尾留空格
    const suffix = keys.map(key => ` ${key}`).join('')
    console.log(`${String(i).padStart(2, ' ')}:${suffix}`)
  }
}

const table = createTable()
for (const key of [19, 14, 23, 1, 68, 20, 84, 27, 55, 11, 10])
  insertKey(table, key)

console.log(`散列表（key % ${TABLE_SIZE} + 拉链法）：`)
printTable(table)

for (const key of [23, 99])
  console.log(`查找 ${key}：${searchKey(table, key) ? '成功' : '失败'}`)
