#include <stdio.h>

/**
 * 数据流中的中位数
 * 思路：维护一个有序数组，插入时用二分查找定位位置再后移插入，取中位数时按奇偶长度直接计算
 * 插入时间复杂度 O(n)，取中位数 O(1)，空间复杂度 O(n)
 */

typedef struct {
    int nums[100];
    int size;
} MedianFinder;

/**
 * 初始化 MedianFinder
 */
static void initFinder(MedianFinder *finder) {
    finder->size = 0;
}

/**
 * 读入一个整数，用二分查找定位插入位置
 */
static void insert(MedianFinder *finder, int num) {
    int low = 0;
    int high = finder->size;
    while (low < high) {
        int mid = (low + high) >> 1;
        if (finder->nums[mid] < num) {
            low = mid + 1;
        } else {
            high = mid;
        }
    }
    // 从插入位置开始把后面的元素整体后移
    for (int i = finder->size; i > low; i--) {
        finder->nums[i] = finder->nums[i - 1];
    }
    finder->nums[low] = num;
    finder->size++;
}

/**
 * 获取当前数据流的中位数
 */
static double getMedian(const MedianFinder *finder) {
    if (finder->size == 0) {
        return 0;
    }
    int mid = finder->size >> 1;
    if (finder->size % 2 == 1) {
        return finder->nums[mid];
    }
    return (finder->nums[mid - 1] + finder->nums[mid]) / 2.0;
}

/**
 * 打印中位数：整数不带小数，否则保留一位小数
 */
static void printMedian(double value) {
    if (value == (long long)value) {
        printf("%lld\n", (long long)value);
    } else {
        printf("%.1f\n", value);
    }
}

int main(void) {
    MedianFinder finder;
    initFinder(&finder);
    insert(&finder, 5);
    printf("读入 5 后中位数：");
    printMedian(getMedian(&finder));
    insert(&finder, 2);
    printf("读入 2 后中位数：");
    printMedian(getMedian(&finder));
    insert(&finder, 4);
    printf("读入 4 后中位数：");
    printMedian(getMedian(&finder));
    return 0;
}
