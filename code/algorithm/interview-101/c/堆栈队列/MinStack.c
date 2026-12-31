#include <stdio.h>

/**
 * 包含 min 函数的栈
 * 思路：用辅助栈记录每个位置对应的当前最小值，push 和 pop 时同步维护，getMin 直接取辅助栈顶
 * push、pop、top、getMin 时间复杂度均为 O(1)，空间复杂度 O(n)
 */

#define MAX_LENGTH 100

typedef struct {
    int stack[MAX_LENGTH];
    int minStack[MAX_LENGTH];
    int size;
} MinStack;

/**
 * 入栈，同时把当前最小值压入辅助栈
 */
static void minStackPush(MinStack *stack, int value) {
    int currentMin = stack->size == 0 ? value : stack->minStack[stack->size - 1];
    if (value < currentMin)
        currentMin = value;
    stack->stack[stack->size] = value;
    stack->minStack[stack->size] = currentMin;
    stack->size++;
}

/**
 * 出栈，辅助栈同步弹出
 */
static void minStackPop(MinStack *stack) {
    if (stack->size > 0)
        stack->size--;
}

/**
 * 查看栈顶元素
 */
static int minStackTop(const MinStack *stack) {
    return stack->stack[stack->size - 1];
}

/**
 * 获取栈中最小元素
 */
static int minStackGetMin(const MinStack *stack) {
    return stack->minStack[stack->size - 1];
}

int main(void) {
    MinStack stack;
    stack.size = 0;
    minStackPush(&stack, -2);
    minStackPush(&stack, 0);
    minStackPush(&stack, -3);
    printf("当前最小元素：%d\n", minStackGetMin(&stack));
    minStackPop(&stack);
    printf("弹出栈顶后的栈顶元素：%d\n", minStackTop(&stack));
    printf("弹出后的最小元素：%d\n", minStackGetMin(&stack));
    return 0;
}
