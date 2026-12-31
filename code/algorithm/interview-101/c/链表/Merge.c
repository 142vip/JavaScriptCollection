#include <stdio.h>

/**
 * 合并两个排序的链表
 * 思路：双指针依次比较两个链表头结点的值，较小的结点接到结果链表末尾，某个链表耗尽后把另一个整段接上
 * 时间复杂度 O(n + m)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 合并两个递增排序的链表
 */
static ListNode *merge(ListNode *pHead1, ListNode *pHead2) {
    ListNode dummy = {0, NULL};
    ListNode *current = &dummy;
    ListNode *l1 = pHead1;
    ListNode *l2 = pHead2;

    while (l1 != NULL && l2 != NULL) {
        if (l1->val <= l2->val) {
            current->next = l1;
            l1 = l1->next;
        } else {
            current->next = l2;
            l2 = l2->next;
        }
        current = current->next;
    }

    // 剩余的链表整段接上
    current->next = l1 != NULL ? l1 : l2;
    return dummy.next;
}

/**
 * 输出链表
 */
static void printList(const char *label, ListNode *head) {
    printf("%s：[", label);
    int first = 1;
    for (ListNode *node = head; node != NULL; node = node->next) {
        if (!first)
            printf(", ");
        printf("%d", node->val);
        first = 0;
    }
    printf("]\n");
}

int main(void) {
    // 链表一：1 -> 3 -> 5
    ListNode a3 = {5, NULL};
    ListNode a2 = {3, &a3};
    ListNode a1 = {1, &a2};
    // 链表二：2 -> 4 -> 6
    ListNode b3 = {6, NULL};
    ListNode b2 = {4, &b3};
    ListNode b1 = {2, &b2};
    printList("合并结果", merge(&a1, &b1));
    return 0;
}
