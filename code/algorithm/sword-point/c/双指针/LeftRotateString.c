#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/**
 * 左旋转字符串
 * 思路：位移数先对长度取模，再从第 shift 个字符开始逐位拷贝，最后补上前面 shift 个字符
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 循环左移字符串 n 位
 * 返回新分配的字符串，调用方负责 free
 */
static char *leftRotateString(const char *str, int n) {
    int len = (int)strlen(str);
    if (len == 0) {
        char *empty = malloc(1);
        empty[0] = '\0';
        return empty;
    }
    int shift = ((n % len) + len) % len;
    char *result = malloc((size_t)len + 1);
    for (int i = 0; i < len; i++) {
        result[i] = str[(i + shift) % len];
    }
    result[len] = '\0';
    return result;
}

int main(void) {
    char *rotated = leftRotateString("abcXYZdef", 3);
    printf("循环左移 3 位结果：%s\n", rotated);
    free(rotated);
    rotated = leftRotateString("abcXYZdef", 10);
    printf("位移超过长度结果：%s\n", rotated);
    free(rotated);
    return 0;
}
