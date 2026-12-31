#include <stdio.h>

/**
 * 包含 min 函数的栈
 * 思路：用辅助栈记录每个位置对应的当前最小值，push 和 pop 时同步维护，getMin 直接取辅助栈顶
 * push、pop、top、getMin 时间复杂度均为 O(1)，空间复杂度 O(n)
 */

typedef struct {
    int stack[100];
    int minStack[100];
    int size;
} MinStack;

/**
 * 初始化栈
 */
static void initMinStack(MinStack *s) {
    s->size = 0;
}

/**
 * 压栈，同时把当前最小值压入辅助栈
 */
static void push(MinStack *s, int node) {
    int currentMin = s->size == 0
        ? node
        : (s->minStack[s->size - 1] < node ? s->minStack[s->size - 1] : node);
    s->stack[s->size] = node;
    s->minStack[s->size] = currentMin;
    s->size++;
}

/**
 * 弹栈，辅助栈同步弹出
 */
static int pop(MinStack *s) {
    s->size--;
    return s->stack[s->size];
}

/**
 * 获取栈顶元素
 */
static int top(const MinStack *s) {
    return s->stack[s->size - 1];
}

/**
 * 获取栈中最小元素，空栈时返回 0
 */
static int getMin(const MinStack *s) {
    return s->size == 0 ? 0 : s->minStack[s->size - 1];
}

int main(void) {
    MinStack stack;
    initMinStack(&stack);
    push(&stack, 3);
    push(&stack, 4);
    push(&stack, 2);
    printf("当前最小值：%d\n", getMin(&stack));
    printf("弹出栈顶：%d\n", pop(&stack));
    printf("弹出后最小值：%d\n", getMin(&stack));
    printf("栈顶元素：%d\n", top(&stack));
    return 0;
}
