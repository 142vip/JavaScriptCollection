/**
 * 数组中的逆序对
 * 思路：在归并排序的合并过程中统计逆序对，右半部分元素出列时，左半部分剩余元素都比它大
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

/**
 * 统计数组中的逆序对个数
 */
function inversePairs(nums: number[]): number {
  const MOD: number = 1000000007
  const buffer: number[] = []
  let count: number = 0

  /**
   * 对 nums[left..right] 归并排序并累加逆序对
   */
  function mergeSort(left: number, right: number): void {
    if (left >= right)
      return
    const mid: number = left + Math.floor((right - left) / 2)
    mergeSort(left, mid)
    mergeSort(mid + 1, right)

    let i: number = left
    let j: number = mid + 1
    let k: number = left
    while (i <= mid && j <= right) {
      if (nums[i] <= nums[j]) {
        buffer[k++] = nums[i++]
      }
      else {
        // 右半部分出列时，左半部分剩余元素都比它大
        count = (count + mid - i + 1) % MOD
        buffer[k++] = nums[j++]
      }
    }
    while (i <= mid)
      buffer[k++] = nums[i++]
    while (j <= right)
      buffer[k++] = nums[j++]
    // 写回原数组，供上层合并使用
    for (let t: number = left; t <= right; t++)
      nums[t] = buffer[t]
  }

  mergeSort(0, nums.length - 1)
  return count
}

console.log(`逆序对个数：${inversePairs([1, 2, 3, 4, 5, 6, 7, 0])}`)
