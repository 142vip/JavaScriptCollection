#include <stdio.h>

/**
 * 链表内指定区间反转
 * 思路：哨兵结点定位第 m 个结点的前驱，再逐个把区间内后续结点插到前驱之后完成反转
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 反转链表中第 m 个到第 n 个结点
 */
static ListNode *reverseBetween(ListNode *head, int m, int n) {
    // 哨兵结点，便于处理 m = 1
    ListNode dummy = {0, head};
    ListNode *prev = &dummy;
    // 找到第 m 个结点的前驱
    for (int i = 1; i < m; i++) {
        prev = prev->next;
    }

    ListNode *current = prev->next;
    for (int i = 0; i < n - m; i++) {
        // 把 current 的后继插到 prev 后面
        ListNode *next = current->next;
        current->next = next->next;
        next->next = prev->next;
        prev->next = next;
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
    // 反转 1 -> 2 -> 3 -> 4 -> 5 中第 2 到第 4 个结点
    ListNode n5 = {5, NULL};
    ListNode n4 = {4, &n5};
    ListNode n3 = {3, &n4};
    ListNode n2 = {2, &n3};
    ListNode n1 = {1, &n2};
    printList("反转第 2 到第 4 个结点后", reverseBetween(&n1, 2, 4));
    return 0;
}
