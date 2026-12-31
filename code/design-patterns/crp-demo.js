/**
 * 合成复用原则 Demo
 * - JavaScript 实现：通过组合 Logger 复用日志能力，而不是继承
 */
class ConsoleLogger {
  log(message) {
    console.log(`[ConsoleLogger] ${message}`)
  }
}

class FileLogger {
  log(message) {
    console.log(`[FileLogger] ${message}`)
    // 将日志写入文件的具体实现
  }
}

class User {
  constructor(logger) {
    this.logger = logger
  }

  save() {
    // 执行保存用户的逻辑
    this.logger.log('User saved.')
  }
}

// 使用示例
const consoleLogger = new ConsoleLogger()
const userWithConsoleLogger = new User(consoleLogger)
userWithConsoleLogger.save()

const fileLogger = new FileLogger()
const userWithFileLogger = new User(fileLogger)
userWithFileLogger.save()
