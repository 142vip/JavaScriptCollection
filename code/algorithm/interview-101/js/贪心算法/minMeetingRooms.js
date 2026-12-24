/**
 * 主持人调度（二）
 * @param {number[][]} intervals 活动的开始和结束时间
 * @returns {number} 最少需要的主持人数量
 */
export function minMeetingRooms(intervals) {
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
