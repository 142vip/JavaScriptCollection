/**
 * 数组中的逆序对
 * 思路：归并排序过程中统计逆序对，右侧元素出列时，左侧剩余元素都与它构成逆序对
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

const MOD = 1000000007

/**
 * 统计数组中的逆序对数量
 * @param {number[]} nums 输入数组
 * @returns {number} 逆序对数量对 1000000007 取模的结果
 */
function inversePairs(nums) {
  if (nums.length <= 1)
    return 0
  const temp = Array.from({ length: nums.length }, () => 0)
  return mergeSort(nums, temp, 0, nums.length - 1) % MOD
}

/**
 * 归并排序并统计逆序对
 * @param {number[]} nums 待排序数组
 * @param {number[]} temp 归并辅助数组
 * @param {number} left 左边界
 * @param {number} right 右边界
 * @returns {number} 当前区间内的逆序对数量
 */
function mergeSort(nums, temp, left, right) {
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

const first = [1, 2, 3, 4, 0]
const second = [7, 5, 6, 4]
console.log(`数组 [1, 2, 3, 4, 0] 的逆序对数量：${inversePairs(first)}`)
console.log(`数组 [7, 5, 6, 4] 的逆序对数量：${inversePairs(second)}`)
