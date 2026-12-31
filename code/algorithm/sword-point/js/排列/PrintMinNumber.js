/**
 * 把数组排成最小的数
 * 思路：自定义排序规则，若 a+b 的字典序小于 b+a，则 a 排在 b 前面，排序后依次拼接
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

/**
 * 把数组中的数字拼接成最小的数
 * @param {number[]} numbers 正整数数组
 * @returns {string} 拼接出的最小数字字符串
 */
function printMinNumber(numbers) {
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

console.log(`最小拼接数字：${printMinNumber([3, 32, 321])}`)
