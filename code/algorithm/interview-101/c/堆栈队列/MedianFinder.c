#include <stdio.h>

/**
 * 数据流中的中位数
 * 思路：维护一个有序数组，插入时用二分查找定位插入位置，奇数长度取中间元素，偶数长度取中间两个元素的平均值
 * 插入时间复杂度 O(n)，获取中位数时间复杂度 O(1)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

typedef struct {
    int nums[MAX_LENGTH];
    int length;
} MedianFinder;

/**
 * 插入一个数字，保持数组有序
 */
static void medianFinderInsert(MedianFinder *finder, int num) {
    int left = 0;
    int right = finder->length;
    while (left < right) {
        int middle = (left + right) / 2;
        if (finder->nums[middle] < num)
            left = middle + 1;
        else
            right = middle;
    }
    for (int i = finder->length; i > left; i--)
        finder->nums[i] = finder->nums[i - 1];
    finder->nums[left] = num;
    finder->length++;
}

/**
 * 获取当前数据流的中位数
 */
static double medianFinderGetMedian(const MedianFinder *finder) {
    if (finder->length == 0)
        return 0.0;
    if (finder->length % 2 == 1)
        return finder->nums[(finder->length - 1) / 2];
    int middle = finder->length / 2;
    return (finder->nums[middle - 1] + finder->nums[middle]) / 2.0;
}

int main(void) {
    MedianFinder finder;
    finder.length = 0;
    medianFinderInsert(&finder, 5);
    medianFinderInsert(&finder, 2);
    printf("依次插入 5、2 后的中位数：%g\n", medianFinderGetMedian(&finder));
    medianFinderInsert(&finder, 3);
    printf("再插入 3 后的中位数：%g\n", medianFinderGetMedian(&finder));
    return 0;
}
