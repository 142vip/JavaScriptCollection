/**
 * 依赖倒置原则 Demo
 * - JavaScript 实现：高层模块 NotificationService 依赖消息发送抽象，而不是具体实现
 */
class EmailSender {
  sendMessage(message) {
    console.log(`Sending email: ${message}`)
  }
}

class SMSMessageSender {
  sendMessage(message) {
    console.log(`Sending SMS: ${message}`)
  }
}

class NotificationService {
  constructor(messageSender) {
    this.messageSender = messageSender
  }

  sendNotification(message) {
    this.messageSender.sendMessage(message)
  }
}

// 使用示例
const emailSender = new EmailSender()
const smsSender = new SMSMessageSender()

const emailNotification = new NotificationService(emailSender)
const smsNotification = new NotificationService(smsSender)

emailNotification.sendNotification('Hello, email notification.')
smsNotification.sendNotification('Hello, SMS notification.')
