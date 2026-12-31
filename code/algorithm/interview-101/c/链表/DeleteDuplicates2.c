#include <stdio.h>

/**
 * 删除有序链表中重复的元素（二）
 * 思路：用哨兵结点记录待删除结点的前驱，遇到连续重复的值时整段跳过，否则前驱指针后移
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 删除有序链表中所有重复出现的元素，只保留只出现一次的元素
 */
static ListNode *deleteDuplicatesII(ListNode *head) {
    // 哨兵结点，便于处理头结点被删除的情况
    ListNode dummy = {0, head};
    ListNode *prev = &dummy;
    ListNode *current = head;

    while (current != NULL) {
        if (current->next != NULL && current->next->val == current->val) {
            // 跳过所有值相同的结点
            int value = current->val;
            while (current != NULL && current->val == value) {
                current = current->next;
            }
            prev->next = current;
        } else {
            prev = current;
            current = current->next;
        }
    }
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
    // 构造有序链表：1 -> 1 -> 2 -> 3 -> 3 -> 4
    ListNode n6 = {4, NULL};
    ListNode n5 = {3, &n6};
    ListNode n4 = {3, &n5};
    ListNode n3 = {2, &n4};
    ListNode n2 = {1, &n3};
    ListNode n1 = {1, &n2};
    printList("删除所有重复元素后的链表", deleteDuplicatesII(&n1));
    return 0;
}
