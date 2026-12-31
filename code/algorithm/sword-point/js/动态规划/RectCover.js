/**
 * 矩形覆盖
 * 思路：第一块竖着放时剩下 2×(n-1) 区域，横着放时剩下 2×(n-2) 区域，方法数为两者之和
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 用 n 个 2×1 小矩形覆盖 2×n 大矩形的方法数
 * @param {number} number 大矩形的长度 n
 * @returns {number} 覆盖方法数
 */
function rectCover(number) {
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

console.log(`覆盖 2×3 矩形的方法数：${rectCover(3)}`)
