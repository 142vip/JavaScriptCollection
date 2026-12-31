#include <stdio.h>

/**
 * 删除有序链表中重复的元素（一）
 * 思路：遍历链表，当前结点与下一个结点值相同时跳过下一个结点，否则指针后移
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 删除有序链表中的重复元素，每个元素只保留一个
 */
static ListNode *deleteDuplicates(ListNode *head) {
    if (head == NULL)
        return NULL;
    ListNode *current = head;
    while (current->next != NULL) {
        if (current->val == current->next->val) {
            // 跳过重复结点
            current->next = current->next->next;
        } else {
            current = current->next;
        }
    }
    return head;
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
    // 构造有序链表：1 -> 1 -> 2 -> 3 -> 3
    ListNode n5 = {3, NULL};
    ListNode n4 = {3, &n5};
    ListNode n3 = {2, &n4};
    ListNode n2 = {1, &n3};
    ListNode n1 = {1, &n2};
    printList("删除重复元素后的链表", deleteDuplicates(&n1));
    return 0;
}
