/**
 * 字符流中的第一个不重复字符
 */
export class FirstAppearingOnce {
  private counts: Map<string, number> = new Map()

  /**
   * 读入一个字符
   * @param ch 字符
   */
  insert(ch: string): void {
    this.counts.set(ch, (this.counts.get(ch) ?? 0) + 1)
  }

  /**
   * 获取当前第一个只出现一次的字符
   * @returns 字符，不存在时返回 '#'
   */
  firstAppearingOnce(): string {
    for (const [ch, count] of this.counts) {
      if (count === 1)
        return ch
    }
    return '#'
  }
}
