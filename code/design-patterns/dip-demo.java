/**
 * 依赖倒置原则 Demo
 * - Java 实现：NotificationService 依赖 IMessageSender 接口，而非具体发送类
 */
interface IMessageSender {
    void sendMessage(String message);
}

class EmailSender implements IMessageSender {
    @Override
    public void sendMessage(String message) {
        System.out.println("Sending email: " + message);
    }
}

class SMSMessageSender implements IMessageSender {
    @Override
    public void sendMessage(String message) {
        System.out.println("Sending SMS: " + message);
    }
}

class NotificationService {
    private final IMessageSender messageSender;

    NotificationService(IMessageSender messageSender) {
        this.messageSender = messageSender;
    }

    void sendNotification(String message) {
        messageSender.sendMessage(message);
    }
}

class DipDemo {
    public static void main(String[] args) {
        NotificationService emailNotification = new NotificationService(new EmailSender());
        NotificationService smsNotification = new NotificationService(new SMSMessageSender());

        emailNotification.sendNotification("Hello, email notification.");
        smsNotification.sendNotification("Hello, SMS notification.");
    }
}
