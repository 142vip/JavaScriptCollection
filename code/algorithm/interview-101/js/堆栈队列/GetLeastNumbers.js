/**
 * 最小的 K 个数
 * 思路：维护大小为 k 的大顶堆，遍历数组时若当前数小于堆顶则替换堆顶并下沉，遍历结束后堆中即为最小的 k 个数
 * 时间复杂度 O(n log k)，空间复杂度 O(k)
 */

/**
 * 求数组中最小的 k 个数（升序）
 * @param {number[]} input 数组
 * @param {number} k 个数
 * @returns {number[]} 最小的 k 个数（升序）
 */
function getLeastNumbers(input, k) {
  if (k <= 0 || k > input.length)
    return []
  const heap = []

  /**
   * 交换堆中两个位置
   * @param {number} i 位置一
   * @param {number} j 位置二
   */
  const swap = (i, j) => {
    const temp = heap[i]
    heap[i] = heap[j]
    heap[j] = temp
  }

  /**
   * 堆顶方向上浮
   * @param {number} index 起始位置
   */
  const siftUp = (index) => {
    let i = index
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2)
      if (heap[parent] >= heap[i])
        break
      swap(parent, i)
      i = parent
    }
  }

  /**
   * 堆底下沉
   * @param {number} index 起始位置
   */
  const siftDown = (index) => {
    let i = index
    while (true) {
      let largest = i
      const left = i * 2 + 1
      const right = i * 2 + 2
      if (left < heap.length && heap[left] > heap[largest])
        largest = left
      if (right < heap.length && heap[right] > heap[largest])
        largest = right
      if (largest === i)
        break
      swap(i, largest)
      i = largest
    }
  }

  for (const value of input) {
    if (heap.length < k) {
      heap.push(value)
      siftUp(heap.length - 1)
    }
    else if (value < heap[0]) {
      heap[0] = value
      siftDown(0)
    }
  }

  return heap.sort((a, b) => a - b)
}

const least = getLeastNumbers([4, 5, 1, 6, 2, 7, 3, 8], 4)
console.log(`最小的 4 个数：[${least.join(', ')}]`)
