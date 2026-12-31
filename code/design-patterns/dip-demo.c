/**
 * 依赖倒置原则 Demo
 * - C 语言实现：NotificationService 依赖 IMessageSender 抽象，而非具体发送方式
 */
#include <stdio.h>

typedef struct {
    void (*sendMessage)(const char *message);
} IMessageSender;

void email_send_message(const char *message) {
    printf("Sending email: %s\n", message);
}

void sms_send_message(const char *message) {
    printf("Sending SMS: %s\n", message);
}

typedef struct {
    IMessageSender sender;
} NotificationService;

void notification_send(NotificationService *service, const char *message) {
    service->sender.sendMessage(message);
}

int main(void) {
    NotificationService emailNotification = {{email_send_message}};
    NotificationService smsNotification = {{sms_send_message}};

    notification_send(&emailNotification, "Hello, email notification.");
    notification_send(&smsNotification, "Hello, SMS notification.");

    return 0;
}
