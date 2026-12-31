#include <stdio.h>
#include <string.h>

/**
 * 反转字符串
 * 思路：使用左右双指针交换首尾字符后向中间收缩
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 反转字符串，结果写入 result
 */
static void reverseString(const char *s, char *result) {
    int length = (int)strlen(s);
    for (int i = 0; i < length; i++)
        result[i] = s[length - 1 - i];
    result[length] = '\0';
}

int main(void) {
    char result[100];
    reverseString("hello", result);
    printf("字符串 hello 反转后的结果：%s\n", result);
    return 0;
}
