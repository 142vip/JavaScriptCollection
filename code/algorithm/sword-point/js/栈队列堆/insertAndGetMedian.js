/**
 * 数据流中的中位数
 */
export class MedianFinder {
  constructor() {
    this.nums = []
  }

  /**
   * 读入一个整数，用二分查找定位插入位置
   * @param {number} num 新读入的整数
   */
  insert(num) {
    let low = 0
    let high = this.nums.length
    while (low < high) {
      const mid = (low + high) >> 1
      if (this.nums[mid] < num)
        low = mid + 1
      else
        high = mid
    }
    this.nums.splice(low, 0, num)
  }

  /**
   * 获取当前数据流的中位数
   * @returns {number} 中位数
   */
  getMedian() {
    const len = this.nums.length
    if (len === 0)
      return 0
    const mid = len >> 1
    if (len % 2 === 1)
      return this.nums[mid]
    return (this.nums[mid - 1] + this.nums[mid]) / 2
  }
}
