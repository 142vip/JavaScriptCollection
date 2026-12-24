const MOD = 1000000007

/**
 * 统计数组中的逆序对数量
 * @param nums 输入数组
 * @returns 逆序对数量对 1000000007 取模的结果
 */
export function inversePairs(nums: number[]): number {
  if (nums.length <= 1)
    return 0
  const temp: number[] = Array.from({ length: nums.length }, () => 0)
  return mergeSort(nums, temp, 0, nums.length - 1) % MOD
}

/**
 * 归并排序并统计逆序对
 * @param nums 待排序数组
 * @param temp 归并辅助数组
 * @param left 左边界
 * @param right 右边界
 * @returns 当前区间内的逆序对数量
 */
function mergeSort(nums: number[], temp: number[], left: number, right: number): number {
  if (left >= right)
    return 0

  const mid = left + Math.floor((right - left) / 2)
  let count = mergeSort(nums, temp, left, mid) + mergeSort(nums, temp, mid + 1, right)

  let i = left
  let j = mid + 1
  let k = left
  while (i <= mid && j <= right) {
    if (nums[i] <= nums[j]) {
      temp[k] = nums[i]
      k++
      i++
    }
    else {
      // nums[j] 小于左半区间剩下的 i..mid，这些元素都与 nums[j] 构成逆序对
      temp[k] = nums[j]
      k++
      j++
      count += mid - i + 1
    }
  }
  while (i <= mid) {
    temp[k] = nums[i]
    k++
    i++
  }
  while (j <= right) {
    temp[k] = nums[j]
    k++
    j++
  }
  for (let index = left; index <= right; index++)
    nums[index] = temp[index]

  return count
}
