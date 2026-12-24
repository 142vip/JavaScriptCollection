/**
 * 查找数组中的峰值元素下标
 * @param {number[]} nums 数组，相邻元素不相等
 * @returns {number} 任意一个峰值元素的下标
 */
export function findPeak(nums) {
  let left = 0
  let right = nums.length - 1
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2)
    // mid 右边在上升，峰值一定在右半区间
    if (nums[mid] < nums[mid + 1])
      left = mid + 1
    else
      right = mid
  }
  return left
}
