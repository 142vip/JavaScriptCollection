/**
 * 旋转数组的最小数字
 * @param {number[]} nums 原非递减数组经过一次旋转得到的新数组
 * @returns {number} 数组中的最小元素
 */
export function minNumberInRotateArray(nums) {
  let left = 0
  let right = nums.length - 1
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2)
    if (nums[mid] > nums[right]) {
      // 最小值一定在右半区间
      left = mid + 1
    }
    else if (nums[mid] < nums[right]) {
      // 最小值可能在 mid 或左半区间
      right = mid
    }
    else {
      // 相等时无法判断区间，缩小右边界
      right--
    }
  }
  return nums[left]
}
