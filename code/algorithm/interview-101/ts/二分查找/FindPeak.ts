/**
 * 寻找峰值
 * 思路：二分查找，比较中点与中点的下一个元素，如果处于上升趋势则峰值在右半区间，否则在左半区间
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

/**
 * 查找数组中的峰值元素下标
 */
function findPeak(nums: number[]): number {
  let left: number = 0
  let right: number = nums.length - 1
  while (left < right) {
    const mid: number = left + Math.floor((right - left) / 2)
    // mid 右边在上升，峰值一定在右半区间
    if (nums[mid] < nums[mid + 1])
      left = mid + 1
    else
      right = mid
  }
  return left
}

console.log(`数组 [1, 2, 3, 1] 的峰值下标：${findPeak([1, 2, 3, 1])}`)
console.log(`数组 [1, 2, 1, 3, 5, 6, 4] 的峰值下标：${findPeak([1, 2, 1, 3, 5, 6, 4])}`)
