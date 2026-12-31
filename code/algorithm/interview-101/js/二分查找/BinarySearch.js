/**
 * 二分查找-I
 * 思路：维护左右边界，每次取中点与目标值比较，相等返回下标，否则缩小一半搜索区间
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

/**
 * 在升序数组中查找目标值
 * @param {number[]} nums 升序数组，元素互不相同
 * @param {number} target 目标值
 * @returns {number} 目标值下标，不存在返回 -1
 */
function binarySearch(nums, target) {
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

// 在 [-1, 0, 3, 5, 9, 12] 中查找 9 与 2
const nums = [-1, 0, 3, 5, 9, 12]
console.log(`目标值 9 的下标：${binarySearch(nums, 9)}`)
console.log(`目标值 2 的下标：${binarySearch(nums, 2)}`)
