/**
 * 旋转数组
 * 思路：三次反转法，先反转整个数组，再反转前 k 个元素，最后反转剩下的 n - k 个元素
 * 时间复杂度 O(n)，空间复杂度 O(1)（除返回数组外）
 */

/**
 * 反转数组指定区间
 * @param {number[]} arr 数组
 * @param {number} start 起始下标
 * @param {number} end 结束下标
 */
function reverseRange(arr, start, end) {
  let left = start
  let right = end
  while (left < right) {
    const temp = arr[left]
    arr[left] = arr[right]
    arr[right] = temp
    left += 1
    right -= 1
  }
}

/**
 * 将数组循环向右移 k 位
 * @param {number[]} nums 原数组
 * @param {number} k 向右旋转的位数
 * @returns {number[]} 旋转后的新数组
 */
function rotateArray(nums, k) {
  const n = nums.length
  if (n === 0)
    return []
  const step = k % n
  const result = [...nums]
  if (step === 0)
    return result
  reverseRange(result, 0, n - 1)
  reverseRange(result, 0, step - 1)
  reverseRange(result, step, n - 1)
  return result
}

const rotated1 = rotateArray([1, 2, 3, 4, 5], 2)
console.log(`数组 [1, 2, 3, 4, 5] 向右旋转 2 位的结果：[${rotated1.join(', ')}]`)
const rotated2 = rotateArray([1, 2, 3, 4, 5], 7)
console.log(`数组 [1, 2, 3, 4, 5] 向右旋转 7 位的结果：[${rotated2.join(', ')}]`)
