/**
 * 大数加法
 * @param s 非负整数字符串
 * @param t 非负整数字符串
 * @returns 两数之和
 */
export function bigNumberAdd(s: string, t: string): string {
  let i = s.length - 1
  let j = t.length - 1
  let carry = 0
  const digits: number[] = []
  while (i >= 0 || j >= 0 || carry > 0) {
    const digitS = i >= 0 ? Number(s[i]) : 0
    const digitT = j >= 0 ? Number(t[j]) : 0
    const sum = digitS + digitT + carry
    digits.push(sum % 10)
    carry = Math.floor(sum / 10)
    i -= 1
    j -= 1
  }
  if (digits.length === 0)
    return '0'
  return digits.reverse().join('')
}
