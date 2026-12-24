/**
 * 设计LRU缓存结构
 * 基于 Map 的插入顺序实现：末尾为最近使用，头部为最久未使用
 */
export class LRUCache {
  private capacity: number
  private cache: Map<number, number>

  /**
   * @param capacity 缓存容量
   */
  constructor(capacity: number) {
    this.capacity = capacity
    this.cache = new Map<number, number>()
  }

  /**
   * 获取缓存中的值
   * @param key 键
   * @returns 存在返回值，不存在返回 -1
   */
  get(key: number): number {
    const value = this.cache.get(key)
    if (value === undefined)
      return -1
    this.cache.delete(key)
    this.cache.set(key, value)
    return value
  }

  /**
   * 写入或更新缓存
   * @param key 键
   * @param value 值
   */
  put(key: number, value: number): void {
    if (this.cache.has(key)) {
      this.cache.delete(key)
    }
    else if (this.cache.size >= this.capacity) {
      const oldest = this.cache.keys().next().value
      if (oldest !== undefined)
        this.cache.delete(oldest)
    }
    this.cache.set(key, value)
  }
}
