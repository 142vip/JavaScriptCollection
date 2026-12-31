/**
 * 盛水最多的容器
 * 思路：左右指针从两端向中间收缩，每次移动高度较小的一侧，过程中记录最大水量
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 计算容器能容纳的最大水量
 * @param {number[]} height 柱子高度数组
 * @returns {number} 最大水量
 */
function maxArea(height) {
  let left = 0
  let right = height.length - 1
  let result = 0
  while (left < right) {
    const width = right - left
    const h = Math.min(height[left], height[right])
    result = Math.max(result, width * h)
    if (height[left] < height[right])
      left += 1
    else
      right -= 1
  }
  return result
}

console.log(`容器能容纳的最大水量：${maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])}`)
