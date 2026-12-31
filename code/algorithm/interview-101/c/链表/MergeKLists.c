#include <stdio.h>

/**
 * 合并 k 个已排序的链表
 * 思路：分治两两合并，每轮把相邻的两条链表合并成一条，链表数量减半，直到只剩一条
 * 时间复杂度 O(n log k)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 合并两个递增排序的链表
 */
static ListNode *mergeTwo(ListNode *l1, ListNode *l2) {
    ListNode dummy = {0, NULL};
    ListNode *current = &dummy;
    ListNode *a = l1;
    ListNode *b = l2;
    while (a != NULL && b != NULL) {
        if (a->val <= b->val) {
            current->next = a;
            a = a->next;
        } else {
            current->next = b;
            b = b->next;
        }
        current = current->next;
    }
    current->next = a != NULL ? a : b;
    return dummy.next;
}

/**
 * 合并 k 个递增排序的链表
 */
static ListNode *mergeKLists(ListNode *lists[], int k) {
    if (k == 0)
        return NULL;
    // 两两合并，直到只剩一个链表
    while (k > 1) {
        int nextCount = 0;
        for (int i = 0; i < k; i += 2) {
            ListNode *right = i + 1 < k ? lists[i + 1] : NULL;
            lists[nextCount++] = mergeTwo(lists[i], right);
        }
        k = nextCount;
    }
    return lists[0];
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
    // 第一条链表：1 -> 4 -> 5
    ListNode a3 = {5, NULL};
    ListNode a2 = {4, &a3};
    ListNode a1 = {1, &a2};
    // 第二条链表：1 -> 3 -> 4
    ListNode b3 = {4, NULL};
    ListNode b2 = {3, &b3};
    ListNode b1 = {1, &b2};
    // 第三条链表：2 -> 6
    ListNode c2 = {6, NULL};
    ListNode c1 = {2, &c2};
    ListNode *lists[3] = {&a1, &b1, &c1};
    printList("合并 3 条有序链表", mergeKLists(lists, 3));
    return 0;
}
