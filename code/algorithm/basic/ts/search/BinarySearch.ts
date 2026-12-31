/**
 * 折半查找（二分查找）
 * 思路：要求顺序存储且关键字有序，每次取区间中点比较，排除一半元素
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

/**
 * 在升序数组中折半查找目标关键字
 * @param a 升序数组
 * @param key 目标关键字
 * @returns 目标下标，未找到返回 -1
 */
function binarySearch(a: number[], key: number): number {
  let low: number = 0
  let high: number = a.length - 1
  while (low <= high) {
    const mid: number = low + Math.floor((high - low) / 2) // 防止 low + high 相加溢出
    if (a[mid] === key)
      return mid
    if (a[mid] > key)
      high = mid - 1 // 目标在左半区
    else
      low = mid + 1 // 目标在右半区
  }
  return -1
}

const data: number[] = [7, 10, 13, 16, 19, 29, 32, 33, 37, 41, 43]
const keys: number[] = [32, 11]
for (const key of keys) {
  const pos: number = binarySearch(data, key)
  console.log(pos === -1 ? `查找 ${key} 失败` : `查找 ${key} 成功，下标 ${pos}`)
}
