#include <stdio.h>
#include <stdlib.h>

/**
 * 反转链表
 * 思路：三指针迭代，先用 next 保存后继，再把当前结点的 next 指回前驱
 * 时间复杂度 O(n)，空间复杂度 O(1)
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
 * 反转单链表
 */
static ListNode *reverseList(ListNode *pHead) {
    ListNode *prev = NULL;
    ListNode *current = pHead;
    while (current != NULL) {
        // 先保存后继，再改指针方向
        ListNode *next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }
    return prev;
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

/**
 * 打印链表，格式与其它语言保持一致
 */
static void printList(const char *label, const ListNode *head) {
    printf("%s[", label);
    const ListNode *current = head;
    while (current != NULL) {
        printf("%d", current->val);
        current = current->next;
        if (current != NULL) {
            printf(", ");
        }
    }
    printf("]\n");
}

int main(void) {
    const int values[] = {1, 2, 3};
    ListNode *head = buildList(values, 3);
    printList("反转结果：", reverseList(head));
    return 0;
}
