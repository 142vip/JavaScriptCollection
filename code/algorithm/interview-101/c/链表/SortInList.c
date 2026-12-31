#include <stdio.h>

/**
 * 单链表的排序
 * 思路：归并排序，快慢指针找到中点并把链表断开，递归排序两段后合并两个有序链表
 * 时间复杂度 O(n log n)，空间复杂度 O(log n)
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
 * 对单链表进行升序排序
 */
static ListNode *sortInList(ListNode *head) {
    if (head == NULL || head->next == NULL)
        return head;
    // 快慢指针找中点
    ListNode *slow = head;
    ListNode *fast = head->next;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
    }
    // 断开链表
    ListNode *right = slow->next;
    slow->next = NULL;
    return mergeTwo(sortInList(head), sortInList(right));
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
    // 排序 4 -> 2 -> 1 -> 3
    ListNode n4 = {3, NULL};
    ListNode n3 = {1, &n4};
    ListNode n2 = {2, &n3};
    ListNode n1 = {4, &n2};
    printList("排序结果", sortInList(&n1));
    return 0;
}
