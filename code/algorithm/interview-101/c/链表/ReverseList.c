#include <stdio.h>

/**
 * 反转链表
 * 思路：遍历链表并用 prev 指针记录已反转部分的头结点，逐个把当前结点的 next 指回 prev
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 反转单链表
 */
static ListNode *reverseList(ListNode *pHead) {
    ListNode *prev = NULL;
    ListNode *current = pHead;
    while (current != NULL) {
        // 先保存后继结点，防止断链
        ListNode *next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }
    return prev;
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
    // 反转 1 -> 2 -> 3
    ListNode n3 = {3, NULL};
    ListNode n2 = {2, &n3};
    ListNode n1 = {1, &n2};
    printList("反转结果", reverseList(&n1));
    return 0;
}
