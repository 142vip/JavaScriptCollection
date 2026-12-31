/**
 * 合并区间
 * 思路：先按区间起点升序排序，再依次合并有重叠的区间，重叠时扩展当前区间的右端点
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

/**
 * 合并所有重叠的区间
 * @param {number[][]} intervals 区间数组
 * @returns {number[][]} 合并后的区间数组
 */
function mergeIntervals(intervals) {
  if (intervals.length === 0)
    return []
  const sorted = [...intervals].sort((a, b) => a[0] - b[0])
  const result = [[...sorted[0]]]
  for (let i = 1; i < sorted.length; i++) {
    const last = result[result.length - 1]
    if (sorted[i][0] <= last[1])
      last[1] = Math.max(last[1], sorted[i][1])
    else
      result.push([...sorted[i]])
  }
  return result
}

const merged = mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]])
const text = merged.map(interval => `[${interval.join(', ')}]`).join(', ')
console.log(`合并后的区间：[${text}]`)
