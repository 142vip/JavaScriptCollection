/**
 * 把长度为 n 的绳子剪成多段，求最大乘积
 * @param {number} number 绳子长度，n > 1
 * @returns {number} 最大乘积
 */
export function cutRope(number) {
  // 至少剪一刀，长度不超过 3 时只能剪成 1 和 n - 1
  if (number <= 1)
    return 0
  if (number <= 3)
    return number - 1
  const parts = Math.floor(number / 3)
  const rest = number % 3
  if (rest === 0)
    return 3 ** parts
  if (rest === 1)
    return 3 ** (parts - 1) * 4
  return 3 ** parts * 2
}
