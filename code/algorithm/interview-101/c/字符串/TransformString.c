#include <stdio.h>
#include <string.h>

/**
 * 字符串变形
 * 思路：从字符串末尾向前逐个扫描单词，把每个单词做大小写互换后按逆序写入结果，单词之间用一个空格分隔
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

/**
 * 大小写互换
 */
static char swapCase(char c) {
    if (c >= 'A' && c <= 'Z')
        return (char)(c - 'A' + 'a');
    if (c >= 'a' && c <= 'z')
        return (char)(c - 'a' + 'A');
    return c;
}

/**
 * 字符串变形：单词逆序且大小写互换，结果写入 result
 */
static void transformString(const char *s, char *result) {
    int length = (int)strlen(s);
    int count = 0;
    int end = length - 1;
    while (end >= 0) {
        while (end >= 0 && s[end] == ' ')
            end--;
        if (end < 0)
            break;
        int start = end;
        while (start >= 0 && s[start] != ' ')
            start--;
        if (count > 0)
            result[count++] = ' ';
        for (int i = start + 1; i <= end; i++)
            result[count++] = swapCase(s[i]);
        end = start;
    }
    result[count] = '\0';
}

int main(void) {
    char result[MAX_LENGTH];
    transformString("This is a sample", result);
    printf("字符串 This is a sample 变形后的结果：%s\n", result);
    transformString("Nowcoder", result);
    printf("字符串 Nowcoder 变形后的结果：%s\n", result);
    return 0;
}
