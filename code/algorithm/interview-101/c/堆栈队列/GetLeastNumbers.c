#include <stdio.h>

/**
 * 最小的 K 个数
 * 思路：维护大小为 k 的大顶堆，遍历数组时若当前数小于堆顶则替换堆顶并下沉，遍历结束后堆中即为最小的 k 个数
 * 时间复杂度 O(n log k)，空间复杂度 O(k)
 */

#define MAX_LENGTH 100

/**
 * 交换堆中两个位置
 */
static void swap(int *heap, int i, int j) {
    int temp = heap[i];
    heap[i] = heap[j];
    heap[j] = temp;
}

/**
 * 堆顶方向上浮
 */
static void siftUp(int *heap, int index) {
    int i = index;
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (heap[parent] >= heap[i])
            break;
        swap(heap, parent, i);
        i = parent;
    }
}

/**
 * 堆底下沉
 */
static void siftDown(int *heap, int size, int index) {
    int i = index;
    while (1) {
        int largest = i;
        int left = i * 2 + 1;
        int right = i * 2 + 2;
        if (left < size && heap[left] > heap[largest])
            largest = left;
        if (right < size && heap[right] > heap[largest])
            largest = right;
        if (largest == i)
            break;
        swap(heap, i, largest);
        i = largest;
    }
}

/**
 * 求数组中最小的 k 个数（升序），返回结果数量
 */
static int getLeastNumbers(const int *input, int length, int k, int *result) {
    if (k <= 0 || k > length)
        return 0;
    int heap[MAX_LENGTH];
    int heapSize = 0;
    for (int i = 0; i < length; i++) {
        int value = input[i];
        if (heapSize < k) {
            heap[heapSize] = value;
            siftUp(heap, heapSize);
            heapSize++;
        }
        else if (value < heap[0]) {
            heap[0] = value;
            siftDown(heap, heapSize, 0);
        }
    }
    for (int i = 0; i < k; i++)
        result[i] = heap[i];
    // 对结果做升序插入排序
    for (int i = 1; i < k; i++) {
        int current = result[i];
        int j = i - 1;
        while (j >= 0 && result[j] > current) {
            result[j + 1] = result[j];
            j--;
        }
        result[j + 1] = current;
    }
    return k;
}

int main(void) {
    int input[] = {4, 5, 1, 6, 2, 7, 3, 8};
    int result[MAX_LENGTH];
    int count = getLeastNumbers(input, 8, 4, result);
    printf("最小的 4 个数：[");
    for (int i = 0; i < count; i++)
        printf("%s%d", i == 0 ? "" : ", ", result[i]);
    printf("]\n");
    return 0;
}
