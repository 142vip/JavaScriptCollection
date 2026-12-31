/**
 * 字符流中第一个不重复的字符
 * 思路：用 Map 记录每个字符出现的次数（保持插入顺序），查询时取第一个计数为 1 的字符
 * 插入时间复杂度 O(1)，查询 O(n)，空间复杂度 O(n)
 */

/**
 * 字符流中的第一个不重复字符
 */
class FirstAppearingOnce {
  private counts: Map<string, number>

  constructor() {
    this.counts = new Map<string, number>()
  }

  /**
   * 读入一个字符
   */
  insert(ch: string): void {
    this.counts.set(ch, (this.counts.get(ch) || 0) + 1)
  }

  /**
   * 获取当前第一个只出现一次的字符，不存在时返回 '#'
   */
  firstAppearingOnce(): string {
    for (const [ch, count] of this.counts) {
      if (count === 1)
        return ch
    }
    return '#'
  }
}

const stream: FirstAppearingOnce = new FirstAppearingOnce()
const outputs: string[] = []
for (const ch of ['g', 'o', 'o', 'g', 'l']) {
  stream.insert(ch)
  outputs.push(stream.firstAppearingOnce())
}
console.log(`字符流结果：${outputs.join(', ')}`)
