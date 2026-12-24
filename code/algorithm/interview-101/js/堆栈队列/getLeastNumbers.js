/**
 * 最小的 K 个数
 * @param {number[]} input 数组
 * @param {number} k 个数
 * @returns {number[]} 最小的 k 个数（升序）
 */
export function getLeastNumbers(input, k) {
  if (k <= 0 || k > input.length)
    return []
  const heap = []

  const swap = (i, j) => {
    const temp = heap[i]
    heap[i] = heap[j]
    heap[j] = temp
  }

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
