/**
 * 调整数组顺序使奇数位于偶数前面
 * 思路：分别收集奇数和偶数，再按奇数在前的顺序合并，天然保持相对位置不变
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 调整数组顺序，奇数在前、偶数在后，保持相对顺序不变
 * @param {number[]} array 整数数组
 * @returns {number[]} 调整后的数组
 */
function reOrderArray(array) {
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

console.log(`调整后的数组：[${reOrderArray([1, 2, 3, 4]).join(', ')}]`)
