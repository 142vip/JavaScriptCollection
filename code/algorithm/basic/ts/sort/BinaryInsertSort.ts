/**
 * 折半插入排序
 * 思路：在有序区里用折半查找定位插入位置，再把插入点之后的元素统一后移一位
 * 时间复杂度 O(n^2)（比较次数降为 O(n log n)，移动次数仍是 O(n^2)），空间复杂度 O(1)，稳定排序
 */

/**
 * 对数组做折半插入排序
 * @param a 待排序数组
 * @returns 排序后的原数组
 */
function binaryInsertSort(a: number[]): number[] {
  const n: number = a.length
  for (let i: number = 1; i < n; i++) {
    const temp: number = a[i]
    let low: number = 0
    let high: number = i - 1
    // 折半查找第一个大于 temp 的位置
    while (low <= high) {
      const mid: number = low + Math.floor((high - low) / 2)
      if (a[mid] > temp)
        high = mid - 1 // 插入点在左半区
      else
        low = mid + 1 // 相等时向右，保证相等元素顺序不变
    }
    // 插入点之后的元素统一后移一位
    for (let j: number = i - 1; j >= low; j--)
      a[j + 1] = a[j]
    a[low] = temp
  }
  return a
}

const data: number[] = [49, 38, 65, 97, 76, 13, 27, 49]
const sorted: number[] = binaryInsertSort([...data])
console.log(`数组 [${data.join(', ')}] 排序后的结果：[${sorted.join(', ')}]`)
