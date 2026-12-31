#include <stdio.h>
#include <stdlib.h>

/**
 * 栈的压入、弹出序列
 * 思路：按压入顺序依次入栈，若栈顶等于弹出序列当前元素就持续弹出，最后看弹出序列是否全部匹配
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 判断弹出序列是否合法，合法返回 1，否则返回 0
 */
static int isPopOrder(const int pushSequence[], const int popSequence[], int n) {
    int *stack = malloc((size_t)(n > 0 ? n : 1) * sizeof(int));
    int top = -1;
    int popIndex = 0;
    for (int i = 0; i < n; i++) {
        stack[++top] = pushSequence[i];
        // 栈顶等于出栈序列当前元素时持续弹出
        while (top >= 0 && popIndex < n && stack[top] == popSequence[popIndex]) {
            top--;
            popIndex++;
        }
    }
    int valid = popIndex == n;
    free(stack);
    return valid;
}

int main(void) {
    const int pushSequence[] = {1, 2, 3, 4, 5};
    const int validPop[] = {4, 5, 3, 2, 1};
    const int invalidPop[] = {4, 3, 5, 1, 2};
    printf("弹出序列 [4, 5, 3, 2, 1] 是否合法：%s\n", isPopOrder(pushSequence, validPop, 5) ? "true" : "false");
    printf("弹出序列 [4, 3, 5, 1, 2] 是否合法：%s\n", isPopOrder(pushSequence, invalidPop, 5) ? "true" : "false");
    return 0;
}
