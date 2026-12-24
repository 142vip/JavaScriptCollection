/**
 * 字符流中的第一个不重复字符
 */
export class FirstAppearingOnce {
  constructor() {
    this.counts = new Map()
  }

  /**
   * 读入一个字符
   * @param {string} ch 字符
   */
  insert(ch) {
    this.counts.set(ch, (this.counts.get(ch) || 0) + 1)
  }

  /**
   * 获取当前第一个只出现一次的字符
   * @returns {string} 字符，不存在时返回 '#'
   */
  firstAppearingOnce() {
    for (const [ch, count] of this.counts) {
      if (count === 1)
        return ch
    }
    return '#'
  }
}
