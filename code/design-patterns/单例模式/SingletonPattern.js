/**
 * 单例模式
 * - 懒汉式：首次调用 getInstance 时才创建实例
 * - 饿汉式：类加载时即创建实例
 */
class LazySingleton {
  static #instance

  static getInstance() {
    if (!LazySingleton.#instance) {
      LazySingleton.#instance = new LazySingleton()
    }
    return LazySingleton.#instance
  }
}

// 使用示例
const lazyInstance1 = LazySingleton.getInstance()
const lazyInstance2 = LazySingleton.getInstance()
console.log(lazyInstance1 === lazyInstance2) // 输出: true

class EagerSingleton {
  static #instance = new EagerSingleton()

  static getInstance() {
    return EagerSingleton.#instance
  }
}

// 使用示例
const eagerInstance1 = EagerSingleton.getInstance()
const eagerInstance2 = EagerSingleton.getInstance()
console.log(eagerInstance1 === eagerInstance2) // 输出: true
