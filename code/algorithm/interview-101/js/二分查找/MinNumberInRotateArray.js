/**
 * 旋转数组的最小数字
 * 思路：二分查找，比较中点与右边界元素，中点大说明最小值在右半区间，中点小说明在左半区间，相等时缩小右边界
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

/**
 * 旋转数组的最小数字
 * @param {number[]} nums 原非递减数组经过一次旋转得到的新数组
 * @returns {number} 数组中的最小元素
 */
function minNumberInRotateArray(nums) {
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

console.log(`数组 [3, 4, 5, 1, 2] 的最小数字：${minNumberInRotateArray([3, 4, 5, 1, 2])}`)
console.log(`数组 [1, 0, 1, 1, 1] 的最小数字：${minNumberInRotateArray([1, 0, 1, 1, 1])}`)
