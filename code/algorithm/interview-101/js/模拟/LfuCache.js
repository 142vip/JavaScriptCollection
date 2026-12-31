/**
 * 设计LFU缓存结构
 * 思路：维护 values、freqs、buckets 三张表，buckets 按访问频次分组并用 Set 保持同频次内的先后顺序
 * 获取和写入时间复杂度 O(1)，空间复杂度 O(n)
 */

/**
 * LFU 缓存
 */
class LFUCache {
  /**
   * @param {number} capacity 缓存容量
   */
  constructor(capacity) {
    this.capacity = capacity
    this.values = new Map()
    this.freqs = new Map()
    this.buckets = new Map()
    this.minFreq = 0
  }

  /**
   * 获取缓存中的值
   * @param {number} key 键
   * @returns {number} 存在返回值，不存在返回 -1
   */
  get(key) {
    if (!this.values.has(key))
      return -1
    this.increaseFreq(key)
    const value = this.values.get(key)
    return value === undefined ? -1 : value
  }

  /**
   * 写入或更新缓存
   * @param {number} key 键
   * @param {number} value 值
   */
  put(key, value) {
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
      bucket = new Set()
      this.buckets.set(1, bucket)
    }
    bucket.add(key)
    this.minFreq = 1
  }

  /**
   * 提高指定 key 的访问频次
   * @param {number} key 键
   */
  increaseFreq(key) {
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
      nextBucket = new Set()
      this.buckets.set(nextFreq, nextBucket)
    }
    nextBucket.add(key)
    if (this.minFreq === freq && !this.buckets.has(freq))
      this.minFreq = nextFreq
  }
}

const cache = new LFUCache(2)
cache.put(1, 1)
cache.put(2, 2)
console.log(`put(1, 1)、put(2, 2) 后 get(1) 的返回值：${cache.get(1)}`)
cache.put(3, 3)
console.log(`put(3, 3) 后 get(2) 的返回值：${cache.get(2)}`)
console.log(`get(3) 的返回值：${cache.get(3)}`)
cache.put(4, 4)
console.log(`put(4, 4) 后 get(1) 的返回值：${cache.get(1)}`)
console.log(`get(3) 的返回值：${cache.get(3)}`)
console.log(`get(4) 的返回值：${cache.get(4)}`)
