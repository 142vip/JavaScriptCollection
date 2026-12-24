/**
 * 设计LFU缓存结构
 * 维护 values、freqs、buckets 三张表，buckets 按频次分组并用 Set 保持同频次内的访问顺序
 */
export class LFUCache {
  private capacity: number
  private values: Map<number, number>
  private freqs: Map<number, number>
  private buckets: Map<number, Set<number>>
  private minFreq: number

  /**
   * @param capacity 缓存容量
   */
  constructor(capacity: number) {
    this.capacity = capacity
    this.values = new Map<number, number>()
    this.freqs = new Map<number, number>()
    this.buckets = new Map<number, Set<number>>()
    this.minFreq = 0
  }

  /**
   * 获取缓存中的值
   * @param key 键
   * @returns 存在返回值，不存在返回 -1
   */
  get(key: number): number {
    const value = this.values.get(key)
    if (value === undefined)
      return -1
    this.increaseFreq(key)
    return value
  }

  /**
   * 写入或更新缓存
   * @param key 键
   * @param value 值
   */
  put(key: number, value: number): void {
    if (this.capacity <= 0)
      return
    if (this.values.has(key)) {
      this.values.set(key, value)
      this.increaseFreq(key)
      return
    }
    if (this.values.size >= this.capacity) {
      const minBucket = this.buckets.get(this.minFreq)
      if (minBucket) {
        const oldest = minBucket.values().next().value
        if (oldest !== undefined) {
          minBucket.delete(oldest)
          this.values.delete(oldest)
          this.freqs.delete(oldest)
        }
        if (minBucket.size === 0)
          this.buckets.delete(this.minFreq)
      }
    }
    this.values.set(key, value)
    this.freqs.set(key, 1)
    let bucket = this.buckets.get(1)
    if (!bucket) {
      bucket = new Set<number>()
      this.buckets.set(1, bucket)
    }
    bucket.add(key)
    this.minFreq = 1
  }

  /**
   * 提高指定 key 的访问频次
   * @param key 键
   */
  private increaseFreq(key: number): void {
    const freq = this.freqs.get(key)
    if (freq === undefined)
      return
    const oldBucket = this.buckets.get(freq)
    if (oldBucket) {
      oldBucket.delete(key)
      if (oldBucket.size === 0)
        this.buckets.delete(freq)
    }
    const nextFreq = freq + 1
    this.freqs.set(key, nextFreq)
    let nextBucket = this.buckets.get(nextFreq)
    if (!nextBucket) {
      nextBucket = new Set<number>()
      this.buckets.set(nextFreq, nextBucket)
    }
    nextBucket.add(key)
    if (this.minFreq === freq && !this.buckets.has(freq))
      this.minFreq = nextFreq
  }
}
