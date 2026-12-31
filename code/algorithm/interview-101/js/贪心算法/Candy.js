/**
 * 分糖果问题
 * 思路：两次贪心遍历，从左往右保证左邻居约束，从右往左保证右邻居约束，每个位置取两侧约束的较大值
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 计算最少需要的糖果数量
 * @param {number[]} arr 孩子的得分数组
 * @returns {number} 最少需要的糖果数量
 */
function candy(arr) {
  const n = arr.length
  if (n === 0)
    return 0
  const left = Array.from({ length: n }, () => 1)
  const right = Array.from({ length: n }, () => 1)
  for (let i = 1; i < n; i += 1) {
    if (arr[i] > arr[i - 1])
      left[i] = left[i - 1] + 1
  }
  for (let i = n - 2; i >= 0; i -= 1) {
    if (arr[i] > arr[i + 1])
      right[i] = right[i + 1] + 1
  }
  let result = 0
  for (let i = 0; i < n; i += 1)
    result += Math.max(left[i], right[i])
  return result
}

console.log(`孩子得分为 [1, 1, 2] 时最少需要的糖果数量：${candy([1, 1, 2])}`)
console.log(`孩子得分为 [1, 0, 2] 时最少需要的糖果数量：${candy([1, 0, 2])}`)
