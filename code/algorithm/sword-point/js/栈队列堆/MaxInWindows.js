/**
 * 滑动窗口的最大值
 * 思路：用单调递减队列保存下标，队头始终是窗口最大值，新元素入队前弹出比它小的队尾
 * 时间复杂度 O(n)，空间复杂度 O(size)
 */

/**
 * 滑动窗口的最大值
 * @param {number[]} num 输入数组
 * @param {number} size 窗口大小
 * @returns {number[]} 每个窗口的最大值
 */
function maxInWindows(num, size) {
  if (num.length === 0 || size <= 0 || size > num.length)
    return []

  const result = []
  // 存下标的单调递减队列
  const deque = []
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

console.log(`滑动窗口最大值：[${maxInWindows([2, 3, 4, 2, 6, 2, 5, 1], 3).join(', ')}]`)
