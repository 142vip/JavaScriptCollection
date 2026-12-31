/**
 * 判断是否为回文字符串
 * 思路：先过滤掉非字母数字字符并统一转为小写，再用左右双指针向中间比较
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 判断字符串是否为回文
 */
function isPalindrome(s: string): boolean {
  const filtered: string = s.toLowerCase().replace(/[^a-z0-9]/g, '')
  let left: number = 0
  let right: number = filtered.length - 1
  while (left < right) {
    if (filtered[left] !== filtered[right])
      return false
    left += 1
    right -= 1
  }
  return true
}

console.log(`字符串 A man, a plan, a canal: Panama 是否是回文字符串：${isPalindrome('A man, a plan, a canal: Panama')}`)
console.log(`字符串 race a car 是否是回文字符串：${isPalindrome('race a car')}`)
