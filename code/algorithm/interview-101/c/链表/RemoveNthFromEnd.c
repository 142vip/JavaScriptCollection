#include <stdio.h>

/**
 * 删除链表的倒数第 n 个结点
 * 思路：哨兵结点配合快慢指针，快指针先走 n 步，再同步前进，快指针走到末尾时慢指针在待删结点的前驱
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 删除链表的倒数第 n 个结点
 */
static ListNode *removeNthFromEnd(ListNode *head, int n) {
    // 哨兵结点，处理删除头结点的场景
    ListNode dummy = {0, head};
    ListNode *fast = &dummy;
    ListNode *slow = &dummy;

    // 快指针先走 n 步
    for (int i = 0; i < n; i++) {
        if (fast == NULL)
            return dummy.next;
        fast = fast->next;
    }
    // 快指针走到最后一个结点时，慢指针在待删结点的前驱
    if (fast == NULL)
        return dummy.next;
    while (fast->next != NULL) {
        fast = fast->next;
        slow = slow->next;
    }
    slow->next = slow->next->next;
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
    // 删除 1 -> 2 -> 3 -> 4 -> 5 的倒数第 2 个结点
    ListNode n5 = {5, NULL};
    ListNode n4 = {4, &n5};
    ListNode n3 = {3, &n4};
    ListNode n2 = {2, &n3};
    ListNode n1 = {1, &n2};
    printList("删除倒数第 2 个结点后", removeNthFromEnd(&n1, 2));
    return 0;
}
