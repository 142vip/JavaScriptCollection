#include <stdio.h>
#include <stdbool.h>
#include <string.h>

/**
 * 字符串的排列
 * 思路：把字符串按「有重复项全排列」处理，先排序让相同字符相邻，回溯时跳过同一层重复字符
 * 时间复杂度 O(n! × n)，空间复杂度 O(n!)
 */

#define MAX_RESULTS 100
#define MAX_LENGTH 20

/**
 * 回溯枚举当前位置可以放置的字符
 */
static void backtrack(const char *chars, int length, bool *used, char *path, int depth, char results[MAX_RESULTS][MAX_LENGTH], int *count) {
    if (depth == length) {
        path[depth] = '\0';
        strcpy(results[*count], path);
        (*count)++;
        return;
    }
    for (int i = 0; i < length; i++) {
        if (used[i])
            continue;
        if (i > 0 && chars[i] == chars[i - 1] && !used[i - 1])
            continue;
        used[i] = true;
        path[depth] = chars[i];
        backtrack(chars, length, used, path, depth + 1, results, count);
        used[i] = false;
    }
}

/**
 * 求字符串的所有不重复排列，结果写入 results 并返回数量
 */
static int stringPermutation(const char *str, char results[MAX_RESULTS][MAX_LENGTH]) {
    int length = (int)strlen(str);
    if (length == 0)
        return 0;
    char chars[MAX_LENGTH];
    for (int i = 0; i < length; i++)
        chars[i] = str[i];
    for (int i = 1; i < length; i++) {
        char current = chars[i];
        int j = i - 1;
        while (j >= 0 && chars[j] > current) {
            chars[j + 1] = chars[j];
            j--;
        }
        chars[j + 1] = current;
    }
    bool used[MAX_LENGTH];
    for (int i = 0; i < length; i++)
        used[i] = false;
    char path[MAX_LENGTH];
    int count = 0;
    backtrack(chars, length, used, path, 0, results, &count);
    return count;
}

int main(void) {
    char results[MAX_RESULTS][MAX_LENGTH];
    int count = stringPermutation("aab", results);
    printf("字符串 aab 的所有不重复排列：[");
    for (int i = 0; i < count; i++)
        printf("%s\"%s\"", i == 0 ? "" : ", ", results[i]);
    printf("]\n");
    return 0;
}
