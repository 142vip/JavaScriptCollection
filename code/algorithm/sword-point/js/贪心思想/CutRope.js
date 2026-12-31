/**
 * 剪绳子
 * 思路：尽量多剪长度为 3 的段，余数为 1 时拿出一段 3 和 1 合成 2×2，余数为 2 时直接保留 2
 * 时间复杂度 O(n)（乘方可视为快速幂），空间复杂度 O(1)
 */

/**
 * 把长度为 n 的绳子剪成多段，求最大乘积
 * @param {number} number 绳子长度，n > 1
 * @returns {number} 最大乘积
 */
function cutRope(number) {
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

console.log(`绳长 8 的最大乘积：${cutRope(8)}`)
