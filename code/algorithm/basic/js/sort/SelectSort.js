/**
 * 简单选择排序
 * 思路：每趟从未排序区间中找出最小元素，与区间首元素交换
 * 时间复杂度 O(n^2)，空间复杂度 O(1)，不稳定排序
 */

/**
 * 对数组做简单选择排序
 * @param {number[]} a 待排序数组
 * @returns {number[]} 排序后的原数组
 */
function selectSort(a) {
  const n = a.length
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i // 记录本轮最小元素的下标
    for (let j = i + 1; j < n; j++) {
      if (a[j] < a[minIndex])
        minIndex = j
    }
    if (minIndex !== i) {
      const temp = a[i]
      a[i] = a[minIndex]
      a[minIndex] = temp
    }
  }
  return a
}

const data = [49, 38, 65, 97, 76, 13, 27, 49]
const sorted = selectSort([...data])
console.log(`数组 [${data.join(', ')}] 排序后的结果：[${sorted.join(', ')}]`)
