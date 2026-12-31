#include <stdio.h>
#include <stdlib.h>

/**
 * 链表相加（二）
 * 思路：先反转两个链表使低位在头部，逐位相加并记录进位，最后把结果链表再反转回来
 * 时间复杂度 O(n + m)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 创建结点
 */
static ListNode *createNode(int val) {
    ListNode *node = (ListNode *)malloc(sizeof(ListNode));
    node->val = val;
    node->next = NULL;
    return node;
}

/**
 * 释放链表
 */
static void freeList(ListNode *head) {
    while (head != NULL) {
        ListNode *next = head->next;
        free(head);
        head = next;
    }
}

/**
 * 反转单链表
 */
static ListNode *reverse(ListNode *head) {
    ListNode *prev = NULL;
    ListNode *current = head;
    while (current != NULL) {
        ListNode *next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }
    return prev;
}

/**
 * 两个链表代表的整数相加
 */
static ListNode *addInList(ListNode *head1, ListNode *head2) {
    ListNode *l1 = reverse(head1);
    ListNode *l2 = reverse(head2);
    ListNode dummy = {0, NULL};
    ListNode *current = &dummy;
    int carry = 0;
    while (l1 != NULL || l2 != NULL || carry != 0) {
        int sum = (l1 != NULL ? l1->val : 0) + (l2 != NULL ? l2->val : 0) + carry;
        current->next = createNode(sum % 10);
        current = current->next;
        carry = sum / 10;
        if (l1 != NULL)
            l1 = l1->next;
        if (l2 != NULL)
            l2 = l2->next;
    }
    return reverse(dummy.next);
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
    // 链表 1 -> 2 -> 3 表示整数 123，链表 9 -> 9 表示整数 99
    ListNode n3 = {3, NULL};
    ListNode n2 = {2, &n3};
    ListNode n1 = {1, &n2};
    ListNode m2 = {9, NULL};
    ListNode m1 = {9, &m2};
    ListNode *result = addInList(&n1, &m1);
    printList("两数相加结果", result);
    freeList(result);
    return 0;
}
