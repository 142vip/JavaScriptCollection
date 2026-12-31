/**
 * 单一职责原则 Demo
 * - JavaScript 实现
 */
class User {
  #id
  #name
  #email

  constructor(id, name, email) {
    this.#id = id
    this.#name = name
    this.#email = email
  }

  getId() {
    return this.#id
  }

  getName() {
    return this.#name
  }

  getEmail() {
    return this.#email
  }
}

class DatabaseUserService {
  getUserById(userId) {
    // 从数据库中获取用户信息
    return new User(userId, 'John Doe', 'john.doe@example.com')
  }
}

class EmailSender {
  sendEmail(user, message) {
    // 发送电子邮件给用户
    console.log(`Sending email to ${user.getEmail()}: ${message}`)
  }
}

class UserProcessor {
  constructor(userService, emailService) {
    this.userService = userService
    this.emailService = emailService
  }

  processUser(userId) {
    const user = this.userService.getUserById(userId)
    // 执行用户处理逻辑
    const message = `Hello, ${user.getName()}`
    this.emailService.sendEmail(user, message)
  }
}

// 使用示例
const userService = new DatabaseUserService()
const emailService = new EmailSender()

const userProcessor = new UserProcessor(userService, emailService)
userProcessor.processUser('123')
