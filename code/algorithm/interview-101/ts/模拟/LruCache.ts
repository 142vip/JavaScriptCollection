/**
 * 设计LRU缓存结构
 * 思路：基于 Map 的插入顺序实现，末尾为最近使用，头部为最久未使用，命中或更新后把 key 移到末尾
 * 获取和写入时间复杂度 O(1)，空间复杂度 O(n)
 */

/**
 * LRU 缓存
 */
class LRUCache {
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
    const value: number | undefined = this.cache.get(key)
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
      const oldest: number | undefined = this.cache.keys().next().value
      if (oldest !== undefined)
        this.cache.delete(oldest)
    }
    this.cache.set(key, value)
  }
}

const cache: LRUCache = new LRUCache(2)
cache.put(1, 1)
cache.put(2, 2)
console.log(`put(1, 1)、put(2, 2) 后 get(1) 的返回值：${cache.get(1)}`)
cache.put(3, 3)
console.log(`put(3, 3) 后 get(2) 的返回值：${cache.get(2)}`)
console.log(`get(3) 的返回值：${cache.get(3)}`)
