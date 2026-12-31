/**
 * 单例模式
 * - 懒汉式：首次调用 getInstance 时才创建实例
 * - 饿汉式：类加载时即创建实例
 */
class LazySingleton {
  private static instance: LazySingleton | null = null

  // 私有构造函数，禁止外部通过 new 创建实例
  private constructor() {}

  public static getInstance(): LazySingleton {
    if (LazySingleton.instance === null) {
      LazySingleton.instance = new LazySingleton()
    }
    return LazySingleton.instance
  }
}

// 使用示例
const lazyInstance1 = LazySingleton.getInstance()
const lazyInstance2 = LazySingleton.getInstance()
console.log(lazyInstance1 === lazyInstance2) // 输出: true

class EagerSingleton {
  // 类加载时即完成实例化
  private static readonly instance = new EagerSingleton()

  private constructor() {}

  public static getInstance(): EagerSingleton {
    return EagerSingleton.instance
  }
}

// 使用示例
const eagerInstance1 = EagerSingleton.getInstance()
const eagerInstance2 = EagerSingleton.getInstance()
console.log(eagerInstance1 === eagerInstance2) // 输出: true
