/**
 * 数组中的逆序对
 * 思路：在归并排序的合并过程中统计逆序对，右半部分元素出列时，左半部分剩余元素都比它大
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

/**
 * 统计数组中的逆序对个数
 * @param {number[]} nums 整数数组
 * @returns {number} 逆序对个数，对 1000000007 取模
 */
function inversePairs(nums) {
  const MOD = 1000000007
  const buffer = []
  let count = 0

  /**
   * 对 nums[left..right] 归并排序并累加逆序对
   * @param {number} left 左边界
   * @param {number} right 右边界
   */
  function mergeSort(left, right) {
    if (left >= right)
      return
    const mid = left + Math.floor((right - left) / 2)
    mergeSort(left, mid)
    mergeSort(mid + 1, right)

    let i = left
    let j = mid + 1
    let k = left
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
    for (let t = left; t <= right; t++)
      nums[t] = buffer[t]
  }

  mergeSort(0, nums.length - 1)
  return count
}

console.log(`逆序对个数：${inversePairs([1, 2, 3, 4, 5, 6, 7, 0])}`)
