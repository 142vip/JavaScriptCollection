/**
 * 反转字符串
 * 思路：将字符串拆成字符数组，使用左右双指针交换首尾字符后向中间收缩
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 反转字符串
 * @param {string} s 原字符串
 * @returns {string} 反转后的字符串
 */
function reverseString(s) {
  const chars = [...s]
  let left = 0
  let right = chars.length - 1
  while (left < right) {
    const temp = chars[left]
    chars[left] = chars[right]
    chars[right] = temp
    left += 1
    right -= 1
  }
  return chars.join('')
}

console.log(`字符串 hello 反转后的结果：${reverseString('hello')}`)
