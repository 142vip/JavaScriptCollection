#include <stdio.h>

/**
 * 链表中倒数最后 k 个结点
 * 思路：快指针先走 k 步，然后快慢指针同步前进，快指针走到末尾时慢指针指向倒数第 k 个结点
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 寻找链表倒数第 k 个结点，不存在时返回 NULL
 */
static ListNode *findKthToTail(ListNode *pHead, int k) {
    if (pHead == NULL || k <= 0)
        return NULL;

    ListNode *fast = pHead;
    ListNode *slow = pHead;
    // 快指针先走 k 步
    for (int i = 0; i < k; i++) {
        if (fast == NULL)
            return NULL;
        fast = fast->next;
    }
    // 同步前进，快指针到底时慢指针即为答案
    while (fast != NULL) {
        fast = fast->next;
        slow = slow->next;
    }
    return slow;
}

/**
 * 输出结点值，空结点输出 null
 */
static void printNode(const char *label, ListNode *node) {
    if (node == NULL) {
        printf("%s：null\n", label);
    } else {
        printf("%s：%d\n", label, node->val);
    }
}

int main(void) {
    // 链表：1 -> 2 -> 3 -> 4 -> 5，倒数第 2 个结点是 4
    ListNode n5 = {5, NULL};
    ListNode n4 = {4, &n5};
    ListNode n3 = {3, &n4};
    ListNode n2 = {2, &n3};
    ListNode n1 = {1, &n2};
    printNode("倒数第 2 个结点的值", findKthToTail(&n1, 2));
    printNode("k 超出长度时的返回结果", findKthToTail(&n1, 10));
    return 0;
}
