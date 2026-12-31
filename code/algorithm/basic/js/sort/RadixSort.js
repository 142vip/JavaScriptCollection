/**
 * 基数排序（LSD，最低位优先）
 * 思路：从个位开始，按当前位把元素分配到 10 个桶中再按桶号收集回来，做完最高位后整个序列有序
 * 时间复杂度 O(d(n + r))，空间复杂度 O(n)，稳定排序，d 为最大数的位数，r 为基数 10
 */

/**
 * 对非负整数数组做基数排序
 * @param {number[]} a 待排序数组
 * @returns {number[]} 排序后的原数组
 */
function radixSort(a) {
  const n = a.length
  if (n === 0)
    return a
  const maxVal = Math.max(...a)
  const tmp = Array.from({ length: n }, () => 0)
  // exp = 1、10、100……依次取出个位、十位、百位
  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    const count = Array.from({ length: 10 }, () => 0)
    for (const x of a)
      count[Math.floor(x / exp) % 10]++ // 统计当前位各数字出现的次数
    for (let i = 1; i < 10; i++)
      count[i] += count[i - 1] // 前缀和，确定每个桶的结束位置
    // 倒序遍历回放，保证相同关键字的相对顺序不变
    for (let i = n - 1; i >= 0; i--) {
      const digit = Math.floor(a[i] / exp) % 10
      tmp[--count[digit]] = a[i]
    }
    for (let i = 0; i < n; i++)
      a[i] = tmp[i]
  }
  return a
}

const data = [278, 109, 63, 930, 589, 184, 505]
const sorted = radixSort([...data])
console.log(`数组 [${data.join(', ')}] 排序后的结果：[${sorted.join(', ')}]`)
