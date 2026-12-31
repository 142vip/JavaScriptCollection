/**
 * 合并两个有序的数组
 * 思路：采用双指针分别遍历两个升序数组，每次取较小值追加到结果中，最后拼接剩余元素
 * 时间复杂度 O(m + n)，空间复杂度 O(m + n)
 */

/**
 * 合并两个升序数组
 * @param {number[]} a 升序数组 A
 * @param {number[]} b 升序数组 B
 * @returns {number[]} 合并后的升序数组
 */
function mergeSortedArray(a, b) {
  const result = []
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i])
      i += 1
    }
    else {
      result.push(b[j])
      j += 1
    }
  }
  while (i < a.length) {
    result.push(a[i])
    i += 1
  }
  while (j < b.length) {
    result.push(b[j])
    j += 1
  }
  return result
}

const merged = mergeSortedArray([1, 3, 5], [2, 4, 6])
console.log(`合并后的升序数组：[${merged.join(', ')}]`)
