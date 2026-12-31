#include <stdio.h>
#include <stdbool.h>

/**
 * 用两个栈实现队列
 * 思路：入队压入入栈，出队或取队头时若出栈为空则把入栈元素依次倒入出栈，再从出栈弹出或取栈顶
 * 均摊时间复杂度 O(1)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

typedef struct {
    int inStack[MAX_LENGTH];
    int inSize;
    int outStack[MAX_LENGTH];
    int outSize;
} TwoStackQueue;

/**
 * 出栈为空时，把入栈中的元素依次压入出栈
 */
static void moveToOutStack(TwoStackQueue *queue) {
    if (queue->outSize == 0) {
        while (queue->inSize > 0)
            queue->outStack[queue->outSize++] = queue->inStack[--queue->inSize];
    }
}

/**
 * 入队
 */
static void twoStackQueuePush(TwoStackQueue *queue, int value) {
    queue->inStack[queue->inSize++] = value;
}

/**
 * 出队
 */
static int twoStackQueuePop(TwoStackQueue *queue) {
    moveToOutStack(queue);
    return queue->outStack[--queue->outSize];
}

/**
 * 查看队头元素
 */
static int twoStackQueuePeek(TwoStackQueue *queue) {
    moveToOutStack(queue);
    return queue->outStack[queue->outSize - 1];
}

/**
 * 队列是否为空
 */
static bool twoStackQueueEmpty(const TwoStackQueue *queue) {
    return queue->inSize == 0 && queue->outSize == 0;
}

int main(void) {
    TwoStackQueue queue;
    queue.inSize = 0;
    queue.outSize = 0;
    twoStackQueuePush(&queue, 1);
    twoStackQueuePush(&queue, 2);
    printf("查看队头元素：%d\n", twoStackQueuePeek(&queue));
    printf("出队元素：%d\n", twoStackQueuePop(&queue));
    printf("队列是否为空：%s\n", twoStackQueueEmpty(&queue) ? "true" : "false");
    return 0;
}
