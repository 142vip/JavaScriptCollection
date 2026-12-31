#include <stdio.h>

/**
 * 链表中的结点每 k 个一组翻转
 * 思路：哨兵结点定位每组的前驱，检查剩余结点是否够 k 个后原地反转该组，再把上一组接到本组新的头结点上
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 反转链表，每 k 个结点一组
 */
static ListNode *reverseGroup(ListNode *head, int k) {
    if (head == NULL || k <= 1)
        return head;
    // 哨兵结点，统一处理第一组
    ListNode dummy = {0, head};
    ListNode *groupPrev = &dummy;
    ListNode *current = head;

    while (current != NULL) {
        // 检查剩余结点是否够 k 个
        ListNode *last = current;
        for (int i = 1; i < k; i++) {
            last = last->next;
            if (last == NULL)
                return dummy.next;
        }
        ListNode *nextGroup = last->next;
        // 反转 current 到 last 这一组
        ListNode *groupHead = current;
        ListNode *prev = nextGroup;
        while (current != nextGroup) {
            ListNode *next = current->next;
            current->next = prev;
            prev = current;
            current = next;
        }
        // 接上上一组
        groupPrev->next = last;
        groupPrev = groupHead;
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
    // 1 -> 2 -> 3 -> 4 -> 5 每 2 个一组翻转，末尾不足 2 个的保持原样
    ListNode n5 = {5, NULL};
    ListNode n4 = {4, &n5};
    ListNode n3 = {3, &n4};
    ListNode n2 = {2, &n3};
    ListNode n1 = {1, &n2};
    printList("每 2 个一组翻转后", reverseGroup(&n1, 2));
    return 0;
}
