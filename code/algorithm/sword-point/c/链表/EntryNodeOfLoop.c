#include <stdio.h>
#include <stdlib.h>

/**
 * 链表中环的入口结点
 * 思路：快慢指针判环，相遇后一个指针回到头结点，两指针同步前进再次相遇即为入口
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
 * 寻找链表中环的入口结点
 */
static ListNode *entryNodeOfLoop(ListNode *pHead) {
    ListNode *slow = pHead;
    ListNode *fast = pHead;

    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            // 一个指针回头结点，两者同步前进，再次相遇即为入口
            ListNode *entry = pHead;
            while (entry != slow) {
                entry = entry->next;
                slow = slow->next;
            }
            return entry;
        }
    }
    return NULL;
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
    // 构造带环链表：1 -> 2 -> 3 -> 4 -> 5，且 5 指回 3
    const int values[] = {1, 2, 3, 4, 5};
    ListNode *head = buildList(values, 5);
    ListNode *nodes[5];
    ListNode *cursor = head;
    for (int i = 0; i < 5; i++) {
        nodes[i] = cursor;
        cursor = cursor->next;
    }
    nodes[4]->next = nodes[2];

    ListNode *entry = entryNodeOfLoop(head);
    if (entry == NULL) {
        printf("环入口结点：null\n");
    } else {
        printf("环入口结点：%d\n", entry->val);
    }

    const int noLoopValues[] = {1, 2};
    ListNode *noLoop = entryNodeOfLoop(buildList(noLoopValues, 2));
    if (noLoop == NULL) {
        printf("无环链表结果：null\n");
    } else {
        printf("无环链表结果：%d\n", noLoop->val);
    }
    return 0;
}
