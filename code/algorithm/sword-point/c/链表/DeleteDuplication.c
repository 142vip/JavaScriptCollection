#include <stdio.h>
#include <stdlib.h>

/**
 * 删除链表中重复的结点
 * 思路：链表有序，重复结点一定相邻；用哨兵结点配合 prev/current 跳过整段相同值的结点
 * 时间复杂度 O(n)，空间复杂度 O(1)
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
 * 删除排序链表中所有重复的结点
 */
static ListNode *deleteDuplication(ListNode *pHead) {
    ListNode dummy;
    dummy.next = pHead;
    ListNode *prev = &dummy;
    ListNode *current = pHead;

    while (current != NULL) {
        ListNode *next = current->next;
        if (next != NULL && next->val == current->val) {
            // 跳过所有与 current 值相同的结点
            ListNode *temp = next;
            while (temp != NULL && temp->val == current->val) {
                temp = temp->next;
            }
            prev->next = temp;
            current = temp;
        } else {
            prev = current;
            current = next;
        }
    }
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
    const int values[] = {1, 2, 3, 3, 4, 4, 5};
    ListNode *head = buildList(values, 7);
    printList("删除重复结点：", deleteDuplication(head));
    return 0;
}
