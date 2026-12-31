#include <stdio.h>

/**
 * 两个链表的第一个公共结点
 * 思路：两个指针分别从两个链表头出发，走完当前链表后切换到另一个链表头，相遇处即第一个公共结点
 * 时间复杂度 O(n + m)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 寻找两个链表的第一个公共结点，不存在时返回 NULL
 */
static ListNode *findFirstCommonNode(ListNode *pHead1, ListNode *pHead2) {
    ListNode *a = pHead1;
    ListNode *b = pHead2;
    // 两个指针每轮各前进一步，走到末尾后切到另一个链表头
    while (a != b) {
        a = a == NULL ? pHead2 : a->next;
        b = b == NULL ? pHead1 : b->next;
    }
    return a;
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
    // 公共部分：6 -> 7
    ListNode c2 = {7, NULL};
    ListNode c1 = {6, &c2};
    // 链表一：1 -> 2 -> 3 -> 6 -> 7
    ListNode n3 = {3, &c1};
    ListNode n2 = {2, &n3};
    ListNode n1 = {1, &n2};
    // 链表二：4 -> 5 -> 6 -> 7
    ListNode m2 = {5, &c1};
    ListNode m1 = {4, &m2};
    // 与链表一不相交的链表：9
    ListNode u1 = {9, NULL};
    printNode("第一个公共结点的值", findFirstCommonNode(&n1, &m1));
    printNode("不相交链表的返回结果", findFirstCommonNode(&n1, &u1));
    return 0;
}
