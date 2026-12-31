/**
 * 和为 S 的两个数字
 * 思路：升序数组上用左右指针向中间夹逼，命中即返回，天然是乘积最小的一组
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 在升序数组中找出和为 sum 的两个数（乘积最小的一组）
 * @param {number[]} array 升序数组
 * @param {number} sum 目标和
 * @returns {number[]} 两个数组成的数组，不存在时返回空数组
 */
function findNumbersWithSum(array, sum) {
  let left = 0
  let right = array.length - 1
  while (left < right) {
    const current = array[left] + array[right]
    if (current === sum)
      return [array[left], array[right]]
    if (current < sum)
      left++
    else
      right--
  }
  return []
}

console.log(`和为 15 的两个数字：[${findNumbersWithSum([1, 2, 4, 7, 11, 15], 15).join(', ')}]`)
console.log(`不存在时的结果：[${findNumbersWithSum([1, 2, 4, 7, 11, 15], 100).join(', ')}]`)
