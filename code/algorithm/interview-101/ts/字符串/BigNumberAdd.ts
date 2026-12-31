/**
 * 大数加法
 * 思路：从两个字符串的末尾逐位相加并处理进位，最后把结果反转
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 计算两个非负整数字符串的和
 * @param s 非负整数字符串
 * @param t 非负整数字符串
 * @returns 两数之和
 */
function bigNumberAdd(s: string, t: string): string {
  let i: number = s.length - 1
  let j: number = t.length - 1
  let carry: number = 0
  const digits: number[] = []
  while (i >= 0 || j >= 0 || carry > 0) {
    const digitS: number = i >= 0 ? Number(s[i]) : 0
    const digitT: number = j >= 0 ? Number(t[j]) : 0
    const sum: number = digitS + digitT + carry
    digits.push(sum % 10)
    carry = Math.floor(sum / 10)
    i -= 1
    j -= 1
  }
  if (digits.length === 0)
    return '0'
  return digits.reverse().join('')
}

console.log(`字符串 1 与 99 相加的结果：${bigNumberAdd('1', '99')}`)
console.log(`字符串 0 与 0 相加的结果：${bigNumberAdd('0', '0')}`)
console.log(`字符串 99999999999999999999 与 1 相加的结果：${bigNumberAdd('99999999999999999999', '1')}`)
