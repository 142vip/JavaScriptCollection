/**
 * 单一职责原则 Demo
 * - C 语言实现：每个结构体与函数只负责一项职责
 */
#include <stdio.h>

typedef struct {
    char id[16];
    char name[32];
    char email[64];
} User;

// 用户服务：只负责获取用户信息
User get_user_by_id(const char *userId) {
    User user;
    snprintf(user.id, sizeof(user.id), "%s", userId);
    snprintf(user.name, sizeof(user.name), "%s", "John Doe");
    snprintf(user.email, sizeof(user.email), "%s", "john.doe@example.com");
    return user;
}

// 邮件服务：只负责发送邮件
void send_email(const User *user, const char *message) {
    printf("Sending email to %s: %s\n", user->email, message);
}

// 用户处理：组合两个服务完成业务流程
void process_user(const char *userId) {
    User user = get_user_by_id(userId);
    char message[64];
    snprintf(message, sizeof(message), "Hello, %s", user.name);
    send_email(&user, message);
}

int main(void) {
    process_user("123");
    return 0;
}
