/**
 * 把数组排成最小的数
 * 思路：自定义排序规则，若 a+b 的字典序小于 b+a，则 a 排在 b 前面，排序后依次拼接
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

/**
 * 把数组中的数字拼接成最小的数
 */
function printMinNumber(numbers: number[]): string {
  const sorted: number[] = [...numbers].sort((a: number, b: number): number => {
    const ab: string = `${a}${b}`
    const ba: string = `${b}${a}`
    if (ab < ba)
      return -1
    if (ab > ba)
      return 1
    return 0
  })
  return sorted.join('')
}

console.log(`最小拼接数字：${printMinNumber([3, 32, 321])}`)
