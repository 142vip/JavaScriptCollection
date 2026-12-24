/**
 * 求旋转数组的最小值
 * @param {number[]} rotateArray 旋转后的非降序数组
 * @returns {number} 数组中的最小值
 */
export function minNumberInRotateArray(rotateArray) {
  let left = 0
  let right = rotateArray.length - 1
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2)
    if (rotateArray[mid] > rotateArray[right]) {
      // 最小值在右半段
      left = mid + 1
    }
    else if (rotateArray[mid] < rotateArray[right]) {
      // 最小值在左半段
      right = mid
    }
    else {
      // 相等时无法判断，只能缩小右边界
      right--
    }
  }
  return rotateArray[left]
}
