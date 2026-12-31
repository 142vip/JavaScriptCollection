#include <stdio.h>
#include <stdlib.h>

/**
 * 从尾到头打印链表
 * 思路：从头遍历把结点值收集到数组，最后倒序输出
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 单链表结点定义
 */
typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 创建值为 val 的结点
 */
static ListNode *createNode(int val) {
    ListNode *node = (ListNode *)malloc(sizeof(ListNode));
    node->val = val;
    node->next = NULL;
    return node;
}

/**
 * 从尾到头收集链表的结点值
 * @param head 链表头结点
 * @param result 存放逆序结果的数组
 * @param count 输出参数，返回结点个数
 */
static void printListFromTailToHead(ListNode *head, int result[], int *count) {
    int length = 0;
    for (ListNode *cur = head; cur != NULL; cur = cur->next) {
        length++;
    }
    int index = 0;
    for (ListNode *cur = head; cur != NULL; cur = cur->next) {
        // 正向遍历按倒序下标写入，相当于把数组翻转
        result[length - 1 - index] = cur->val;
        index++;
    }
    *count = length;
}

/**
 * 用数组构建链表，方便本地演示
 */
static ListNode *buildList(const int values[], int n) {
    ListNode dummy;
    dummy.next = NULL;
    ListNode *tail = &dummy;
    for (int i = 0; i < n; i++) {
        tail->next = createNode(values[i]);
        tail = tail->next;
    }
    return dummy.next;
}

int main(void) {
    const int values[] = {1, 2, 3};
    ListNode *head = buildList(values, 3);
    int result[3];
    int count = 0;
    printListFromTailToHead(head, result, &count);

    printf("从尾到头：[");
    for (int i = 0; i < count; i++) {
        printf("%d", result[i]);
        if (i < count - 1) {
            printf(", ");
        }
    }
    printf("]\n");
    return 0;
}
