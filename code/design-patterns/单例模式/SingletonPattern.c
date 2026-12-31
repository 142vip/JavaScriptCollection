/**
 * 单例模式
 * - C 语言实现：函数内静态变量保存唯一实例，首次调用时创建
 */
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int value;
} Singleton;

Singleton* get_instance(void) {
    static Singleton* instance = NULL;
    if (instance == NULL) {
        instance = (Singleton*)malloc(sizeof(Singleton));
        instance->value = 0;
    }
    return instance;
}

int main(void) {
    Singleton* s1 = get_instance();
    Singleton* s2 = get_instance();
    printf("%s\n", s1 == s2 ? "true" : "false"); // 输出: true

    free(s1);
    return 0;
}
