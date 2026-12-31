#include <stdio.h>
#include <stdlib.h>

/**
 * 链表中倒数第K个结点
 * 思路：快指针先走 k 步，再和慢指针同步前进，快指针到底时慢指针就是倒数第 k 个结点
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
 * 寻找链表倒数第 k 个结点
 */
static ListNode *findKthToTail(ListNode *pHead, int k) {
    if (pHead == NULL || k <= 0) {
        return NULL;
    }

    ListNode *fast = pHead;
    ListNode *slow = pHead;
    // 快指针先走 k 步
    for (int i = 0; i < k; i++) {
        if (fast == NULL) {
            return NULL;
        }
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
    const int values[] = {1, 2, 3, 4, 5};
    ListNode *head = buildList(values, 5);
    ListNode *node = findKthToTail(head, 2);
    if (node == NULL) {
        printf("倒数第 2 个结点：null\n");
    } else {
        printf("倒数第 2 个结点：%d\n", node->val);
    }
    printf("k 越界结果：%s\n", findKthToTail(head, 6) == NULL ? "null" : "非空");
    return 0;
}
