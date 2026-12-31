/**
 * 滑动窗口的最大值
 * 思路：单调递减队列存放下标，右移时弹出队尾比当前值小的下标，队头滑出窗口时移除，队头即为每个窗口的最大值
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 求每个滑动窗口中的最大值
 * @param {number[]} num 数组
 * @param {number} size 窗口大小
 * @returns {number[]} 每个窗口的最大值
 */
function maxInWindows(num, size) {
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

const windows = maxInWindows([2, 3, 4, 2, 6, 2, 5, 1], 3)
console.log(`滑动窗口的最大值：[${windows.join(', ')}]`)
