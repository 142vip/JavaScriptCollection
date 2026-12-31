/**
 * 最长无重复子数组
 * 思路：滑动窗口维护一个不含重复元素的区间，右指针向右扩展并用集合记录窗口内元素，出现重复时左指针右移收缩窗口
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 最长无重复子数组的长度
 * @param {number[]} arr 数组
 * @returns {number} 最长无重复子数组的长度
 */
function maxUniqueLength(arr) {
  const window = new Set()
  let left = 0
  let maxLength = 0
  for (let right = 0; right < arr.length; right += 1) {
    while (window.has(arr[right])) {
      window.delete(arr[left])
      left += 1
    }
    window.add(arr[right])
    maxLength = Math.max(maxLength, right - left + 1)
  }
  return maxLength
}

console.log(`最长无重复子数组长度：${maxUniqueLength([2, 3, 4, 5])}`)
