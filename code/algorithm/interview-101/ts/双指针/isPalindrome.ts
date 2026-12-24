/**
 * 判断是否为回文字符串
 * @param s 字符串
 * @returns 是否是回文字符串
 */
export function isPalindrome(s: string): boolean {
  const filtered = s.toLowerCase().replace(/[^a-z0-9]/g, '')
  let left = 0
  let right = filtered.length - 1
  while (left < right) {
    if (filtered[left] !== filtered[right])
      return false
    left += 1
    right -= 1
  }
  return true
}
