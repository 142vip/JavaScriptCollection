/**
 * 把字符串转换成整数
 * 思路：跳过前导空格和符号位后逐字符解析，遇到非法字符停止，累加过程中判断 32 位溢出
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 把字符串转换成整数
 * @param {string} s 待转换的字符串
 * @returns {number} 转换后的整数，非法输入或溢出时返回边界值
 */
function strToInt(s) {
  const INT_MAX = 2147483647
  const INT_MIN = -2147483648
  let index = 0
  let sign = 1
  let result = 0

  // 跳过前导空格
  while (index < s.length && s[index] === ' ') {
    index++
  }
  // 处理符号位
  if (index < s.length && (s[index] === '+' || s[index] === '-')) {
    sign = s[index] === '-' ? -1 : 1
    index++
  }
  while (index < s.length) {
    const code = s.charCodeAt(index)
    // 非数字字符停止解析
    if (code < 48 || code > 57)
      break
    result = result * 10 + (code - 48)
    // 及时处理溢出
    if (sign === 1 && result > INT_MAX)
      return INT_MAX
    if (sign === -1 && -result < INT_MIN)
      return INT_MIN
    index++
  }
  return sign * result
}

console.log(`"1a33" 转换结果：${strToInt('1a33')}`)
console.log(`"+2147483647" 转换结果：${strToInt('+2147483647')}`)
