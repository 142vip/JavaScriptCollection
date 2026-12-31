/**
 * 堆排序
 * 思路：先自底向上建成大根堆，再反复把堆顶最大值换到未排序区间末尾，并对堆顶做向下调整
 * 时间复杂度 O(n log n)，空间复杂度 O(1)，不稳定排序
 */

/**
 * 向下调整：把 a[k] 下沉到合适的位置，n 为当前堆的大小
 * @param a 堆数组
 * @param k 开始调整的结点下标
 * @param n 当前堆的大小
 */
function siftDown(a: number[], k: number, n: number): void {
  const temp: number = a[k]
  for (let i: number = 2 * k + 1; i < n; i = 2 * i + 1) {
    // 选出左右孩子中较大的一个
    if (i + 1 < n && a[i + 1] > a[i])
      i++
    if (temp >= a[i])
      break // 父结点已经不小于孩子，调整结束
    a[k] = a[i] // 较大孩子上移
    k = i
  }
  a[k] = temp
}

/**
 * 对数组做堆排序
 * @param a 待排序数组
 * @returns 排序后的原数组
 */
function heapSort(a: number[]): number[] {
  const n: number = a.length
  // 建大根堆：从最后一个非叶结点开始自底向上调整
  for (let i: number = Math.floor(n / 2) - 1; i >= 0; i--)
    siftDown(a, i, n)
  // 每趟把堆顶最大值换到未排序区间末尾，再调整剩余元素
  for (let i: number = n - 1; i > 0; i--) {
    const temp: number = a[0]
    a[0] = a[i]
    a[i] = temp
    siftDown(a, 0, i)
  }
  return a
}

const data: number[] = [49, 38, 65, 97, 76, 13, 27, 49]
const sorted: number[] = heapSort([...data])
console.log(`数组 [${data.join(', ')}] 排序后的结果：[${sorted.join(', ')}]`)
