/**
 * 数据流中的中位数
 * 思路：维护一个有序数组，插入时用二分查找定位插入位置，奇数长度取中间元素，偶数长度取中间两个元素的平均值
 * 插入时间复杂度 O(n)，获取中位数时间复杂度 O(1)，空间复杂度 O(n)
 */

/**
 * 数据流中的中位数
 */
class MedianFinder {
  private nums: number[]

  constructor() {
    this.nums = []
  }

  /**
   * 插入一个数字，保持数组有序
   * @param num 插入的数字
   */
  insert(num: number): void {
    let left: number = 0
    let right: number = this.nums.length
    while (left < right) {
      const middle: number = Math.floor((left + right) / 2)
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
    const length: number = this.nums.length
    if (length === 0)
      return 0
    if (length % 2 === 1)
      return this.nums[(length - 1) / 2]
    const middle: number = length / 2
    return (this.nums[middle - 1] + this.nums[middle]) / 2
  }
}

const finder: MedianFinder = new MedianFinder()
finder.insert(5)
finder.insert(2)
console.log(`依次插入 5、2 后的中位数：${finder.getMedian()}`)
finder.insert(3)
console.log(`再插入 3 后的中位数：${finder.getMedian()}`)
