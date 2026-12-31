#include <stdio.h>
#include <string.h>

/**
 * 数字字符串转化成 IP 地址
 * 思路：回溯枚举每段 1~3 位数字，剪枝处理剩余长度不足或超出、前导零以及大于 255 的情况，切满 4 段且用完字符时收集结果
 * 时间复杂度 O(3^4)，空间复杂度 O(4)
 */

#define MAX_RESULTS 100
#define MAX_IP_LENGTH 16

/**
 * 回溯切分 IP 段，segments 保存当前各段，results 保存全部合法 IP
 */
static void backtrack(const char *nums, int length, int start, int segmentCount,
                      char segments[4][4],
                      char results[MAX_RESULTS][MAX_IP_LENGTH], int *count) {
    if (segmentCount == 4) {
        if (start == length) {
            char buffer[MAX_IP_LENGTH];
            snprintf(buffer, sizeof(buffer), "%s.%s.%s.%s",
                     segments[0], segments[1], segments[2], segments[3]);
            strcpy(results[*count], buffer);
            (*count)++;
        }
        return;
    }
    for (int segmentLength = 1; segmentLength <= 3 && start + segmentLength <= length; segmentLength++) {
        if (length - (start + segmentLength) > (4 - segmentCount - 1) * 3)
            continue;
        if (segmentLength > 1 && nums[start] == '0')
            break;
        int value = 0;
        for (int k = 0; k < segmentLength; k++)
            value = value * 10 + (nums[start + k] - '0');
        if (value > 255)
            break;
        memcpy(segments[segmentCount], nums + start, (size_t)segmentLength);
        segments[segmentCount][segmentLength] = '\0';
        backtrack(nums, length, start + segmentLength, segmentCount + 1, segments, results, count);
    }
}

/**
 * 求所有合法 IP 地址，返回结果数量
 */
static int restoreIpAddresses(const char *nums, char results[MAX_RESULTS][MAX_IP_LENGTH]) {
    char segments[4][4];
    int count = 0;
    backtrack(nums, (int)strlen(nums), 0, 0, segments, results, &count);
    return count;
}

int main(void) {
    char results[MAX_RESULTS][MAX_IP_LENGTH];
    int count = restoreIpAddresses("25525511135", results);
    printf("合法 IP 地址：[");
    for (int i = 0; i < count; i++)
        printf("%s%s", i == 0 ? "" : ", ", results[i]);
    printf("]\n");
    return 0;
}
