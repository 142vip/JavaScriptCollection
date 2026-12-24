/**
 * 把数组中的数字拼接成最小的数
 * @param numbers 正整数数组
 * @returns 拼接出的最小数字字符串
 */
export function printMinNumber(numbers: number[]): string {
  const sorted = [...numbers].sort((a, b) => {
    const ab = `${a}${b}`
    const ba = `${b}${a}`
    if (ab < ba)
      return -1
    if (ab > ba)
      return 1
    return 0
  })
  return sorted.join('')
}
