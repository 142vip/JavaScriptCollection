/**
 * 分块查找（索引顺序查找）
 * 思路：块间有序、块内无序，先在索引表中折半查找定位所在块，再在块内顺序查找
 * 时间复杂度 O(log b + s)，空间复杂度 O(b)，b 为块数，s 为块长
 */

interface IndexEntry {
  maxKey: number
  start: number
  end: number
}

/**
 * 在索引表中折半查找第一个 maxKey >= key 的块
 * @param index 索引表
 * @param key 目标关键字
 * @returns 块号，找不到返回 -1
 */
function findBlock(index: IndexEntry[], key: number): number {
  let low: number = 0
  let high: number = index.length - 1
  let block: number = -1
  while (low <= high) {
    const mid: number = low + Math.floor((high - low) / 2)
    if (index[mid].maxKey >= key) {
      block = mid // 记录候选块，继续向左尝试更靠前的块
      high = mid - 1
    }
    else {
      low = mid + 1
    }
  }
  return block
}

/**
 * 分块查找：先定位块，再在块内顺序扫描
 * @param a 按块连续存放的数组
 * @param index 索引表
 * @param key 目标关键字
 * @returns 目标下标，未找到返回 -1
 */
function blockSearch(a: number[], index: IndexEntry[], key: number): number {
  const block: number = findBlock(index, key)
  if (block === -1)
    return -1
  for (let i: number = index[block].start; i <= index[block].end; i++) {
    if (a[i] === key)
      return i
  }
  return -1
}

const data: number[] = [22, 12, 13, 8, 23, 20, 33, 28, 44, 38, 42, 48]
const blocks: IndexEntry[] = [
  { maxKey: 22, start: 0, end: 3 },
  { maxKey: 33, start: 4, end: 7 },
  { maxKey: 48, start: 8, end: 11 },
]
const keys: number[] = [38, 25, 8]
for (const key of keys) {
  const pos: number = blockSearch(data, blocks, key)
  console.log(pos === -1 ? `查找 ${key} 失败` : `查找 ${key} 成功，下标 ${pos}`)
}
