/**
 * 盛水最多的容器
 * @param {number[]} height 柱子高度数组
 * @returns {number} 容器能容纳的最大水量
 */
export function maxArea(height) {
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
