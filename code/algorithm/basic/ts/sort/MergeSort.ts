/**
 * 二路归并排序
 * 思路：分治，先递归排好左右两个子区间，再把两个有序区间合并成一个有序区间
 * 时间复杂度 O(n log n)，空间复杂度 O(n)，稳定排序
 */

/**
 * 合并 a[low..mid] 与 a[mid + 1..high]，结果写回 a
 * @param a 原数组
 * @param tmp 辅助数组
 * @param low 区间左边界
 * @param mid 左子区间右边界
 * @param high 区间右边界
 */
function merge(a: number[], tmp: number[], low: number, mid: number, high: number): void {
  let i: number = low
  let j: number = mid + 1
  let k: number = low
  while (i <= mid && j <= high) {
    if (a[i] <= a[j])
      tmp[k++] = a[i++] // 相等时先取左边，保证稳定
    else
      tmp[k++] = a[j++]
  }
  while (i <= mid)
    tmp[k++] = a[i++]
  while (j <= high)
    tmp[k++] = a[j++]
  for (let t: number = low; t <= high; t++)
    a[t] = tmp[t]
}

/**
 * 对区间 a[low..high] 做归并排序
 * @param a 原数组
 * @param tmp 辅助数组
 * @param low 区间左边界
 * @param high 区间右边界
 */
function mergeSortRange(a: number[], tmp: number[], low: number, high: number): void {
  if (low >= high)
    return
  const mid: number = low + Math.floor((high - low) / 2)
  mergeSortRange(a, tmp, low, mid)
  mergeSortRange(a, tmp, mid + 1, high)
  merge(a, tmp, low, mid, high)
}

/**
 * 对数组做归并排序
 * @param a 待排序数组
 * @returns 排序后的原数组
 */
function mergeSort(a: number[]): number[] {
  const tmp: number[] = Array.from({ length: a.length }, () => 0)
  mergeSortRange(a, tmp, 0, a.length - 1)
  return a
}

const data: number[] = [49, 38, 65, 97, 76, 13, 27, 49]
const sorted: number[] = mergeSort([...data])
console.log(`数组 [${data.join(', ')}] 排序后的结果：[${sorted.join(', ')}]`)
