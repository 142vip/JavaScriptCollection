/**
 * 反转字符串
 * @param {string} s 原字符串
 * @returns {string} 反转后的字符串
 */
export function reverseString(s) {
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
