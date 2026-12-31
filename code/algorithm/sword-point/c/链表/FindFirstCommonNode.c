#include <stdio.h>
#include <stdlib.h>

/**
 * 两个链表的第一个公共结点
 * 思路：两指针走到末尾后切到对方链表头继续走，相交时会在第一个公共结点相遇，不相交时同时为 NULL
 * 时间复杂度 O(m + n)，空间复杂度 O(1)
 */

/**
 * 单链表结点定义
 */
typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 创建值为 val 的结点
 */
static ListNode *createNode(int val) {
    ListNode *node = (ListNode *)malloc(sizeof(ListNode));
    node->val = val;
    node->next = NULL;
    return node;
}

/**
 * 寻找两个链表的第一个公共结点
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
 * 用数组构建链表，方便本地演示
 */
static ListNode *buildList(const int values[], int n) {
    ListNode dummy;
    dummy.next = NULL;
    ListNode *tail = &dummy;
    for (int i = 0; i < n; i++) {
        tail->next = createNode(values[i]);
        tail = tail->next;
    }
    return dummy.next;
}

int main(void) {
    // 链表 A：1 -> 2 -> 3，链表 B：4 -> 5 -> 3，两者共用结点 3
    const int valuesA[] = {1, 2, 3};
    const int valuesB[] = {4, 5};
    ListNode *headA = buildList(valuesA, 3);
    ListNode *headB = buildList(valuesB, 2);
    headB->next->next = headA->next->next;

    ListNode *common = findFirstCommonNode(headA, headB);
    if (common == NULL) {
        printf("公共结点：null\n");
    } else {
        printf("公共结点：%d\n", common->val);
    }

    // 不相交的两条链表
    const int valuesC[] = {1, 2};
    const int valuesD[] = {3, 4};
    ListNode *noCommon = findFirstCommonNode(buildList(valuesC, 2), buildList(valuesD, 2));
    if (noCommon == NULL) {
        printf("无公共结点结果：null\n");
    } else {
        printf("无公共结点结果：%d\n", noCommon->val);
    }
    return 0;
}
