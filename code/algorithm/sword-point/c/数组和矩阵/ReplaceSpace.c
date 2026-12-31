#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/**
 * 替换空格
 * 思路：按字符遍历，遇到空格追加 %20，其余字符原样追加
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 将字符串中的空格替换为 %20
 * 返回新分配的字符串，调用方负责 free
 */
static char *replaceSpace(const char *s) {
    int len = (int)strlen(s);
    char *result = malloc((size_t)len * 3 + 1);
    int index = 0;
    for (int i = 0; i < len; i++) {
        if (s[i] == ' ') {
            result[index++] = '%';
            result[index++] = '2';
            result[index++] = '0';
        } else {
            result[index++] = s[i];
        }
    }
    result[index] = '\0';
    return result;
}

int main(void) {
    char *replaced = replaceSpace("We Are Happy");
    printf("替换后的字符串：%s\n", replaced);
    free(replaced);
    return 0;
}
