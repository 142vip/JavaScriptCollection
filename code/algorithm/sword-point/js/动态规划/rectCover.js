/**
 * 用 n 个 2×1 小矩形覆盖 2×n 大矩形的方法数
 * @param {number} number 大矩形的长度 n
 * @returns {number} 覆盖方法数
 */
export function rectCover(number) {
  if (number <= 0)
    return 0
  if (number <= 2)
    return number
  let prev = 1
  let curr = 2
  for (let i = 3; i <= number; i++) {
    const next = prev + curr
    prev = curr
    curr = next
  }
  return curr
}
