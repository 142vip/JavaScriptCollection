/**
 * 丑数
 * 思路：维护三个指针分别指向待乘 2、3、5 的丑数下标，每次取最小值追加，相等时指针都要后移避免重复
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 求第 n 个丑数
 * @param {number} index 序号，从 1 开始
 * @returns {number} 第 index 个丑数
 */
function getUglyNumber(index) {
  if (index <= 0)
    return 0
  const ugly = [1]
  // 三个指针分别记录待乘 2、3、5 的丑数下标
  let i2 = 0
  let i3 = 0
  let i5 = 0
  while (ugly.length < index) {
    const next = Math.min(ugly[i2] * 2, ugly[i3] * 3, ugly[i5] * 5)
    ugly.push(next)
    // 相等时都要后移，避免生成重复的丑数
    if (next === ugly[i2] * 2)
      i2++
    if (next === ugly[i3] * 3)
      i3++
    if (next === ugly[i5] * 5)
      i5++
  }
  return ugly[index - 1]
}

console.log(`第 7 个丑数：${getUglyNumber(7)}`)
