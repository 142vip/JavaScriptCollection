/**
 * 希尔排序
 * 思路：按增量 gap 把元素分组，各组内做插入排序，再不断缩小 gap 直到 1
 * 时间复杂度取决于增量序列，平均约 O(n^1.3)，空间复杂度 O(1)，不稳定排序
 */

/**
 * 对数组做希尔排序
 * @param a 待排序数组
 * @returns 排序后的原数组
 */
function shellSort(a: number[]): number[] {
  const n: number = a.length
  for (let gap: number = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    // 对相隔 gap 的元素组成的分组分别做插入排序
    for (let i: number = gap; i < n; i++) {
      const temp: number = a[i]
      let j: number = i
      while (j >= gap && a[j - gap] > temp) {
        a[j] = a[j - gap] // 同组中较大的元素后移 gap 位
        j -= gap
      }
      a[j] = temp
    }
  }
  return a
}

const data: number[] = [49, 38, 65, 97, 76, 13, 27, 49]
const sorted: number[] = shellSort([...data])
console.log(`数组 [${data.join(', ')}] 排序后的结果：[${sorted.join(', ')}]`)
