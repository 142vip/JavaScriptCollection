#include <stdio.h>
#include <string.h>

/**
 * 最长公共前缀
 * 思路：以第一个字符串作为初始前缀，依次和后面的每个字符串从左往右比较，不断截断前缀
 * 时间复杂度 O(mn)，空间复杂度 O(1)
 */

#define MAX_LENGTH 100

/**
 * 求字符串数组的最长公共前缀，结果写入 result
 */
static void longestCommonPrefix(const char *strs[], int count, char *result) {
    if (count == 0) {
        result[0] = '\0';
        return;
    }
    int prefixLength = (int)strlen(strs[0]);
    for (int i = 1; i < count && prefixLength > 0; i++) {
        int j = 0;
        while (j < prefixLength && strs[i][j] != '\0' && strs[0][j] == strs[i][j])
            j++;
        prefixLength = j;
    }
    for (int i = 0; i < prefixLength; i++)
        result[i] = strs[0][i];
    result[prefixLength] = '\0';
}

int main(void) {
    char result[MAX_LENGTH];
    const char *strs1[] = {"abca", "abc", "abca", "abc", "abcc"};
    longestCommonPrefix(strs1, 5, result);
    printf("字符串数组 [\"abca\", \"abc\", \"abca\", \"abc\", \"abcc\"] 的最长公共前缀：%s\n", result);
    const char *strs2[] = {"a"};
    longestCommonPrefix(strs2, 1, result);
    printf("字符串数组 [\"a\"] 的最长公共前缀：%s\n", result);
    const char *strs3[] = {"flower", "flow", "flight"};
    longestCommonPrefix(strs3, 3, result);
    printf("字符串数组 [\"flower\", \"flow\", \"flight\"] 的最长公共前缀：%s\n", result);
    return 0;
}
