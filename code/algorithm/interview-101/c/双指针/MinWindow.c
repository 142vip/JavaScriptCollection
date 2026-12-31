#include <stdio.h>
#include <string.h>

/**
 * 最小覆盖子串
 * 思路：滑动窗口维护字符频次，右指针扩展直到窗口覆盖目标串所有字符，再收缩左指针不断更新最短子串
 * 时间复杂度 O(m + n)，空间复杂度 O(1)（字符集固定为 ASCII）
 */

#define MAX_LENGTH 100

/**
 * 求覆盖 t 所有字符的最小子串，结果写入 result
 */
static void minWindow(const char *s, const char *t, char *result) {
    int sLength = (int)strlen(s);
    int tLength = (int)strlen(t);
    if (tLength == 0 || sLength < tLength) {
        result[0] = '\0';
        return;
    }
    int need[128] = {0};
    int window[128] = {0};
    int needCount = 0;
    for (int i = 0; i < tLength; i++) {
        unsigned char c = (unsigned char)t[i];
        if (need[c] == 0)
            needCount++;
        need[c]++;
    }
    int left = 0;
    int valid = 0;
    int start = 0;
    int minLength = sLength + 1;
    for (int right = 0; right < sLength; right++) {
        unsigned char rightChar = (unsigned char)s[right];
        window[rightChar]++;
        if (need[rightChar] > 0 && window[rightChar] == need[rightChar])
            valid++;
        while (valid == needCount) {
            if (right - left + 1 < minLength) {
                minLength = right - left + 1;
                start = left;
            }
            unsigned char leftChar = (unsigned char)s[left];
            window[leftChar]--;
            if (need[leftChar] > 0 && window[leftChar] < need[leftChar])
                valid--;
            left++;
        }
    }
    if (minLength > sLength) {
        result[0] = '\0';
        return;
    }
    memcpy(result, s + start, (size_t)minLength);
    result[minLength] = '\0';
}

int main(void) {
    char result[MAX_LENGTH];
    minWindow("ADOBECODEBANC", "ABC", result);
    printf("字符串 ADOBECODEBANC 中覆盖 ABC 的最小子串：%s\n", result);
    return 0;
}
