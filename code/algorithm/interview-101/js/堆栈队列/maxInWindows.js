/**
 * 滑动窗口的最大值
 * @param {number[]} num 数组
 * @param {number} size 窗口大小
 * @returns {number[]} 每个窗口的最大值
 */
export function maxInWindows(num, size) {
  const result = []
  if (size <= 0 || size > num.length)
    return result
  const deque = []
  for (let i = 0; i < num.length; i++) {
    while (deque.length > 0 && num[deque[deque.length - 1]] <= num[i])
      deque.pop()
    deque.push(i)
    if (deque[0] <= i - size)
      deque.shift()
    if (i >= size - 1)
      result.push(num[deque[0]])
  }
  return result
}
