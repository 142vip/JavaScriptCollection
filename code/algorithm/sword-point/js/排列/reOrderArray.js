/**
 * 调整数组顺序，奇数在前、偶数在后，保持相对顺序不变
 * @param {number[]} array 整数数组
 * @returns {number[]} 调整后的数组
 */
export function reOrderArray(array) {
  const odd = []
  const even = []
  for (const value of array) {
    if (value % 2 === 0)
      even.push(value)
    else
      odd.push(value)
  }
  return [...odd, ...even]
}
