/**
 * 主持人调度（二）
 * 思路：分别排序所有活动的开始时间和结束时间，双指针遍历开始时间，能与最早结束的活动衔接就复用主持人，否则新增一位
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

/**
 * 计算最少需要的主持人数量
 * @param {number[][]} intervals 活动的开始和结束时间
 * @returns {number} 最少需要的主持人数量
 */
function minMeetingRooms(intervals) {
  const starts = intervals.map(item => item[0]).sort((a, b) => a - b)
  const ends = intervals.map(item => item[1]).sort((a, b) => a - b)
  let count = 0
  let endIndex = 0
  for (let i = 0; i < starts.length; i += 1) {
    if (endIndex < ends.length && starts[i] >= ends[endIndex])
      endIndex += 1
    else
      count += 1
  }
  return count
}

console.log(`活动 [[0, 30], [5, 10], [15, 20]] 最少需要的主持人数量：${minMeetingRooms([[0, 30], [5, 10], [15, 20]])}`)
console.log(`活动 [[1, 2], [3, 4], [5, 6]] 最少需要的主持人数量：${minMeetingRooms([[1, 2], [3, 4], [5, 6]])}`)
