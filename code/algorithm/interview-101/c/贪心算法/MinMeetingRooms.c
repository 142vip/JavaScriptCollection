#include <stdio.h>

/**
 * 主持人调度（二）
 * 思路：分别排序所有活动的开始时间和结束时间，双指针遍历开始时间，能与最早结束的活动衔接就复用主持人，否则新增一位
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

/**
 * 升序插入排序
 */
static void sortAscending(int *arr, int length) {
    for (int i = 1; i < length; i++) {
        int current = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = current;
    }
}

/**
 * 计算最少需要的主持人数量
 */
static int minMeetingRooms(const int intervals[][2], int count) {
    if (count == 0)
        return 0;
    int starts[MAX_LENGTH];
    int ends[MAX_LENGTH];
    for (int i = 0; i < count; i++) {
        starts[i] = intervals[i][0];
        ends[i] = intervals[i][1];
    }
    sortAscending(starts, count);
    sortAscending(ends, count);
    int rooms = 0;
    int endIndex = 0;
    for (int i = 0; i < count; i++) {
        if (endIndex < count && starts[i] >= ends[endIndex])
            endIndex++;
        else
            rooms++;
    }
    return rooms;
}

int main(void) {
    int intervals1[][2] = {{0, 30}, {5, 10}, {15, 20}};
    printf("活动 [[0, 30], [5, 10], [15, 20]] 最少需要的主持人数量：%d\n", minMeetingRooms(intervals1, 3));
    int intervals2[][2] = {{1, 2}, {3, 4}, {5, 6}};
    printf("活动 [[1, 2], [3, 4], [5, 6]] 最少需要的主持人数量：%d\n", minMeetingRooms(intervals2, 3));
    return 0;
}
