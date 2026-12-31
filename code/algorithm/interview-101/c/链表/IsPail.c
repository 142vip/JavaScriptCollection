#include <stdio.h>
#include <stdbool.h>

/**
 * 判断一个链表是否为回文结构
 * 思路：快慢指针找到中点并反转后半段，再从头结点和后半段头结点逐位比较
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 反转单链表
 */
static ListNode *reverse(ListNode *head) {
    ListNode *prev = NULL;
    ListNode *current = head;
    while (current != NULL) {
        ListNode *next = current->next;
        current->next = prev;
        prev = current;
        current = next;
    }
    return prev;
}

/**
 * 判断链表是否为回文结构
 */
static bool isPail(ListNode *head) {
    if (head == NULL || head->next == NULL)
        return true;
    // 快慢指针找到中点
    ListNode *slow = head;
    ListNode *fast = head;
    while (fast->next != NULL && fast->next->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
    }
    // 反转后半段
    ListNode *left = head;
    ListNode *right = reverse(slow->next);
    while (right != NULL) {
        if (left->val != right->val)
            return false;
        left = left->next;
        right = right->next;
    }
    return true;
}

/**
 * 输出布尔结果
 */
static void printResult(const char *label, bool result) {
    printf("%s：%s\n", label, result ? "true" : "false");
}

int main(void) {
    // 回文链表：1 -> 2 -> 2 -> 1
    ListNode n4 = {1, NULL};
    ListNode n3 = {2, &n4};
    ListNode n2 = {2, &n3};
    ListNode n1 = {1, &n2};
    // 非回文链表：1 -> 2 -> 3
    ListNode m3 = {3, NULL};
    ListNode m2 = {2, &m3};
    ListNode m1 = {1, &m2};
    printResult("链表 [1, 2, 2, 1] 是否为回文", isPail(&n1));
    printResult("链表 [1, 2, 3] 是否为回文", isPail(&m1));
    return 0;
}
