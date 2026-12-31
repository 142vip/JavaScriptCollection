#include <stdio.h>

/**
 * 用两个栈实现队列
 * 思路：入队压入入栈，出队时若出栈为空则把入栈元素依次倒入出栈，再从出栈弹出
 * 均摊时间复杂度 O(1)，空间复杂度 O(n)
 */

typedef struct {
    int inStack[100];
    int inSize;
    int outStack[100];
    int outSize;
} StackQueue;

/**
 * 初始化队列
 */
static void initQueue(StackQueue *queue) {
    queue->inSize = 0;
    queue->outSize = 0;
}

/**
 * 入队：压入入栈
 */
static void push(StackQueue *queue, int value) {
    queue->inStack[queue->inSize++] = value;
}

/**
 * 出队：出栈为空时先倒入
 */
static int pop(StackQueue *queue) {
    if (queue->outSize == 0) {
        while (queue->inSize > 0) {
            queue->outStack[queue->outSize++] = queue->inStack[--queue->inSize];
        }
    }
    return queue->outStack[--queue->outSize];
}

int main(void) {
    StackQueue queue;
    initQueue(&queue);
    push(&queue, 1);
    push(&queue, 2);
    int first = pop(&queue);
    int second = pop(&queue);
    printf("出队元素：%d, %d\n", first, second);
    return 0;
}
