/**
 * 数据流中的中位数
 * 思路：维护一个有序数组，插入时用二分查找定位位置再插入，取中位数时按奇偶长度直接计算
 * 插入时间复杂度 O(n)，取中位数 O(1)，空间复杂度 O(n)
 */

/**
 * 数据流中的中位数
 */
class MedianFinder {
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

/**
 * 中位数最多一位小数，整数值去掉小数部分，与 C/Java 输出保持一致
 * @param {number} value 中位数
 * @returns {string} 格式化后的字符串
 */
function formatMedian(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

const finder = new MedianFinder()
finder.insert(5)
console.log(`读入 5 后中位数：${formatMedian(finder.getMedian())}`)
finder.insert(2)
console.log(`读入 2 后中位数：${formatMedian(finder.getMedian())}`)
finder.insert(4)
console.log(`读入 4 后中位数：${formatMedian(finder.getMedian())}`)
