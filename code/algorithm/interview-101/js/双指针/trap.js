/**
 * 接雨水问题
 * @param {number[]} height 柱子高度数组
 * @returns {number} 能接到的雨水总量
 */
export function trap(height) {
  let left = 0
  let right = height.length - 1
  let leftMax = 0
  let rightMax = 0
  let result = 0
  while (left < right) {
    leftMax = Math.max(leftMax, height[left])
    rightMax = Math.max(rightMax, height[right])
    if (leftMax < rightMax) {
      result += leftMax - height[left]
      left += 1
    }
    else {
      result += rightMax - height[right]
      right -= 1
    }
  }
  return result
}
