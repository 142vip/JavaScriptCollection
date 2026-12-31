#include <stdio.h>
#include <stdlib.h>

/**
 * 合并两个排序的链表
 * 思路：哨兵结点 + 双指针逐个比较，把较小结点接到结果链表末尾，剩余部分整段接上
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
 * 合并两个递增排序的链表
 */
static ListNode *merge(ListNode *pHead1, ListNode *pHead2) {
    ListNode dummy;  // 哨兵结点，省掉头结点的特判
    dummy.val = 0;
    dummy.next = NULL;
    ListNode *current = &dummy;
    ListNode *l1 = pHead1;
    ListNode *l2 = pHead2;

    while (l1 != NULL && l2 != NULL) {
        if (l1->val <= l2->val) {
            current->next = l1;
            l1 = l1->next;
        } else {
            current->next = l2;
            l2 = l2->next;
        }
        current = current->next;
    }

    // 剩余的链表整段接上
    current->next = l1 != NULL ? l1 : l2;
    return dummy.next;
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

/**
 * 打印链表，格式与其它语言保持一致
 */
static void printList(const char *label, const ListNode *head) {
    printf("%s[", label);
    const ListNode *current = head;
    while (current != NULL) {
        printf("%d", current->val);
        current = current->next;
        if (current != NULL) {
            printf(", ");
        }
    }
    printf("]\n");
}

int main(void) {
    const int values1[] = {1, 3, 5};
    const int values2[] = {2, 4, 6};
    ListNode *l1 = buildList(values1, 3);
    ListNode *l2 = buildList(values2, 3);
    printList("合并结果：", merge(l1, l2));
    return 0;
}
