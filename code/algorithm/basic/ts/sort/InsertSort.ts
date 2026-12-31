/**
 * 直接插入排序
 * 思路：把待排序元素插入到前面已经排好序的区间中，比它大的元素依次后移
 * 时间复杂度 O(n^2)，最好 O(n)，空间复杂度 O(1)，稳定排序
 */

/**
 * 对数组做直接插入排序
 * @param a 待排序数组
 * @returns 排序后的原数组
 */
function insertSort(a: number[]): number[] {
  const n: number = a.length
  for (let i: number = 1; i < n; i++) {
    if (a[i] < a[i - 1]) {
      const temp: number = a[i] // 暂存待插入元素，空出 a[i] 位置
      let j: number = i - 1
      while (j >= 0 && a[j] > temp) {
        a[j + 1] = a[j] // 比 temp 大的元素统一后移一位
        j--
      }
      a[j + 1] = temp // 找到插入点，放回 temp
    }
  }
  return a
}

const data: number[] = [49, 38, 65, 97, 76, 13, 27, 49]
const sorted: number[] = insertSort([...data])
console.log(`数组 [${data.join(', ')}] 排序后的结果：[${sorted.join(', ')}]`)
