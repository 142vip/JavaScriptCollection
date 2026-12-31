/**
 * 快速排序
 * 思路：取区间首元素为基准，右边找小于基准的填到左边空位，左边找大于基准的填到右边空位，
 * 两个指针相遇处就是基准的最终位置，再递归处理左右子区间
 * 时间复杂度 O(n log n)，最坏 O(n^2)，空间复杂度 O(log n)，不稳定排序
 */

/**
 * 一次划分：返回基准元素的最终下标
 * @param a 待划分数组
 * @param low 区间左边界
 * @param high 区间右边界
 * @returns 基准元素的最终下标
 */
function partition(a: number[], low: number, high: number): number {
  const pivot: number = a[low] // 暂存基准，a[low] 位置空出
  while (low < high) {
    // 从右往左找第一个小于基准的元素
    while (low < high && a[high] >= pivot)
      high--
    a[low] = a[high]
    // 从左往右找第一个大于基准的元素
    while (low < high && a[low] <= pivot)
      low++
    a[high] = a[low]
  }
  a[low] = pivot // 基准归位
  return low
}

/**
 * 对区间 a[low..high] 做快速排序
 * @param a 待排序数组
 * @param low 区间左边界
 * @param high 区间右边界
 */
function quickSortRange(a: number[], low: number, high: number): void {
  if (low < high) {
    const pos: number = partition(a, low, high)
    quickSortRange(a, low, pos - 1)
    quickSortRange(a, pos + 1, high)
  }
}

/**
 * 对数组做快速排序
 * @param a 待排序数组
 * @returns 排序后的原数组
 */
function quickSort(a: number[]): number[] {
  quickSortRange(a, 0, a.length - 1)
  return a
}

const data: number[] = [49, 38, 65, 97, 76, 13, 27, 49]
const sorted: number[] = quickSort([...data])
console.log(`数组 [${data.join(', ')}] 排序后的结果：[${sorted.join(', ')}]`)
