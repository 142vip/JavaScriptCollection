/**
 * 找出数组中最小的 k 个数（升序返回）
 * @param {number[]} input 输入数组
 * @param {number} k 需要取出的个数
 * @returns {number[]} 最小的 k 个数
 */
export function getLeastNumbers(input, k) {
  if (!Array.isArray(input) || k <= 0)
    return []
  return [...input].sort((a, b) => a - b).slice(0, k)
}
