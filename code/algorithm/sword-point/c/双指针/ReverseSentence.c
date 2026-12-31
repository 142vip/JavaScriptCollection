#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/**
 * 翻转单词顺序列
 * 思路：先去掉首尾空白，再从后往前逐词截取，单词之间用一个空格拼接
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 判断字符是否为空白
 */
static int isBlank(char c) {
    return c == ' ' || c == '\t' || c == '\n' || c == '\r';
}

/**
 * 翻转句子中的单词顺序
 * 返回新分配的字符串，调用方负责 free
 */
static char *reverseSentence(const char *str) {
    int len = (int)strlen(str);
    int start = 0;
    int end = len - 1;
    // 去掉首尾空白，确定有效区间
    while (start < len && isBlank(str[start])) {
        start++;
    }
    while (end >= start && isBlank(str[end])) {
        end--;
    }

    char *result = malloc((size_t)len + 1);
    int writeIndex = 0;
    int i = end;
    // 从后往前逐词截取
    while (i >= start) {
        while (i >= start && isBlank(str[i])) {
            i--;
        }
        if (i < start) {
            break;
        }
        int wordEnd = i;
        while (i >= start && !isBlank(str[i])) {
            i--;
        }
        int wordStart = i + 1;
        if (writeIndex > 0) {
            result[writeIndex++] = ' ';
        }
        for (int j = wordStart; j <= wordEnd; j++) {
            result[writeIndex++] = str[j];
        }
    }
    result[writeIndex] = '\0';
    return result;
}

int main(void) {
    char *reversed = reverseSentence("student. a am I");
    printf("翻转结果：%s\n", reversed);
    free(reversed);
    reversed = reverseSentence("  hello   world  ");
    printf("多空格结果：%s\n", reversed);
    free(reversed);
    return 0;
}
