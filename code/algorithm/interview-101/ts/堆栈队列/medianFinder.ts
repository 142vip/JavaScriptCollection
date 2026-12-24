/**
 * 数据流中的中位数
 */
export class MedianFinder {
  private nums: number[] = []

  /**
   * 插入一个数字，保持数组有序
   * @param num 插入的数字
   */
  insert(num: number): void {
    let left = 0
    let right = this.nums.length
    while (left < right) {
      const middle = Math.floor((left + right) / 2)
      if (this.nums[middle] < num)
        left = middle + 1
      else
        right = middle
    }
    this.nums.splice(left, 0, num)
  }

  /**
   * 获取当前数据流的中位数
   * @returns 中位数
   */
  getMedian(): number {
    const length = this.nums.length
    if (length === 0)
      return 0
    if (length % 2 === 1)
      return this.nums[(length - 1) / 2]
    const middle = length / 2
    return (this.nums[middle - 1] + this.nums[middle]) / 2
  }
}
