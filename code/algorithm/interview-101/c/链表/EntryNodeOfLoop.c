#include <stdio.h>

/**
 * 链表中环的入口结点
 * 思路：快慢指针先找到相遇点，再把一个指针放回头结点，两个指针同步前进，再次相遇处就是环的入口
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 寻找链表中环的入口结点，无环时返回 NULL
 */
static ListNode *entryNodeOfLoop(ListNode *pHead) {
    ListNode *slow = pHead;
    ListNode *fast = pHead;
    // 先判断是否有环，并找到相遇点
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast)
            break;
    }
    if (fast == NULL || fast->next == NULL)
        return NULL;

    // 一个指针回到头结点，两个指针同步前进
    ListNode *left = pHead;
    ListNode *right = slow;
    while (left != right) {
        left = left->next;
        right = right->next;
    }
    return left;
}

/**
 * 输出环的入口结点
 */
static void printEntry(const char *label, ListNode *node) {
    if (node == NULL) {
        printf("%s：null\n", label);
    } else {
        printf("%s：%d\n", label, node->val);
    }
}

int main(void) {
    // 构造带环链表：1 -> 2 -> 3 -> 4 -> 5，尾结点指回 3，入口为 3
    ListNode n5 = {5, NULL};
    ListNode n4 = {4, &n5};
    ListNode n3 = {3, &n4};
    ListNode n2 = {2, &n3};
    ListNode n1 = {1, &n2};
    n5.next = &n3;
    // 构造无环链表：1 -> 2 -> 3
    ListNode m3 = {3, NULL};
    ListNode m2 = {2, &m3};
    ListNode m1 = {1, &m2};
    printEntry("环的入口结点", entryNodeOfLoop(&n1));
    printEntry("无环链表的返回结果", entryNodeOfLoop(&m1));
    return 0;
}
