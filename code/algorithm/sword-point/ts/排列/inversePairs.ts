/**
 * 统计数组中的逆序对个数
 * @param nums 整数数组
 * @returns 逆序对个数，对 1000000007 取模
 */
export function inversePairs(nums: number[]): number {
  const MOD = 1000000007
  const buffer: number[] = []
  let count = 0

  function mergeSort(left: number, right: number): void {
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
