/**
 * 滑动窗口的最大值
 * @param num 输入数组
 * @param size 窗口大小
 * @returns 每个窗口的最大值
 */
export function maxInWindows(num: number[], size: number): number[] {
  if (num.length === 0 || size <= 0 || size > num.length)
    return []

  const result: number[] = []
  // 存下标的单调递减队列
  const deque: number[] = []
  for (let i = 0; i < num.length; i++) {
    // 队头下标滑出窗口则移除
    while (deque.length > 0 && deque[0] <= i - size)
      deque.shift()
    // 队尾元素小于等于当前元素时，不可能再成为最大值
    while (deque.length > 0 && num[deque[deque.length - 1]] <= num[i])
      deque.pop()
    deque.push(i)

    if (i >= size - 1)
      result.push(num[deque[0]])
  }
  return result
}
