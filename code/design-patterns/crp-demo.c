/**
 * 合成复用原则 Demo
 * - C 语言实现：User 组合 Logger 接口，按需替换日志实现
 */
#include <stdio.h>

typedef struct {
    void (*log)(const char *message);
} Logger;

void console_log(const char *message) {
    printf("[ConsoleLogger] %s\n", message);
}

void file_log(const char *message) {
    printf("[FileLogger] %s\n", message);
    // 将日志写入文件的具体实现
}

typedef struct {
    Logger logger;
} User;

void user_save(const User *user) {
    // 执行保存用户的逻辑
    user->logger.log("User saved.");
}

int main(void) {
    User userWithConsole = {{console_log}};
    user_save(&userWithConsole);

    User userWithFile = {{file_log}};
    user_save(&userWithFile);

    return 0;
}
