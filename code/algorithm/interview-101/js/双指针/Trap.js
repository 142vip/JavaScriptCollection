/**
 * 接雨水问题
 * 思路：左右双指针从两端向中间收缩，分别维护左右两侧的最大高度，较小一侧的柱子贡献为当前最大高度减去自身高度
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 计算能接到的雨水总量
 * @param {number[]} height 柱子高度数组
 * @returns {number} 雨水总量
 */
function trap(height) {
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

console.log(`能接到的雨水总量：${trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1])}`)
