/**
 * 在升序数组中查找目标值
 * @param {number[]} nums 升序数组，元素互不相同
 * @param {number} target 目标值
 * @returns {number} 目标值下标，不存在返回 -1
 */
export function binarySearch(nums, target) {
  let left = 0
  let right = nums.length - 1
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2)
    if (nums[mid] === target)
      return mid
    if (nums[mid] < target)
      left = mid + 1
    else
      right = mid - 1
  }
  return -1
}
