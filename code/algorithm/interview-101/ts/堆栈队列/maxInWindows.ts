/**
 * 滑动窗口的最大值
 * @param num 数组
 * @param size 窗口大小
 * @returns 每个窗口的最大值
 */
export function maxInWindows(num: number[], size: number): number[] {
  const result: number[] = []
  if (size <= 0 || size > num.length)
    return result
  const deque: number[] = []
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
