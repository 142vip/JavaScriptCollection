#include <stdio.h>

/**
 * 合并区间
 * 思路：先按区间起点升序排序，再依次合并有重叠的区间，重叠时扩展当前区间的右端点
 * 时间复杂度 O(n^2)（插入排序），空间复杂度 O(n)
 */

#define MAX_INTERVALS 100

typedef struct {
    int start;
    int end;
} Interval;

/**
 * 合并所有重叠的区间，返回合并后的区间数量
 */
static int mergeIntervals(Interval *intervals, int length, Interval *result) {
    // 按区间起点升序做插入排序
    for (int i = 1; i < length; i++) {
        Interval current = intervals[i];
        int j = i - 1;
        while (j >= 0 && intervals[j].start > current.start) {
            intervals[j + 1] = intervals[j];
            j--;
        }
        intervals[j + 1] = current;
    }
    int count = 0;
    for (int i = 0; i < length; i++) {
        if (count > 0 && intervals[i].start <= result[count - 1].end) {
            if (intervals[i].end > result[count - 1].end)
                result[count - 1].end = intervals[i].end;
        }
        else {
            result[count] = intervals[i];
            count++;
        }
    }
    return count;
}

int main(void) {
    Interval intervals[] = {{1, 3}, {2, 6}, {8, 10}, {15, 18}};
    int length = (int)(sizeof(intervals) / sizeof(intervals[0]));
    Interval merged[MAX_INTERVALS];
    int count = mergeIntervals(intervals, length, merged);
    printf("合并后的区间：[");
    for (int i = 0; i < count; i++)
        printf("%s[%d, %d]", i == 0 ? "" : ", ", merged[i].start, merged[i].end);
    printf("]\n");
    return 0;
}
