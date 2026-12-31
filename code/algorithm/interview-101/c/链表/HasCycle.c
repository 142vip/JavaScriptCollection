#include <stdio.h>
#include <stdbool.h>

/**
 * 判断链表中是否有环
 * 思路：快慢指针，快指针每次走两步，慢指针每次走一步，如果两者相遇则存在环
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 判断链表是否有环
 */
static bool hasCycle(ListNode *head) {
    ListNode *slow = head;
    ListNode *fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast)
            return true;
    }
    return false;
}

/**
 * 输出布尔结果
 */
static void printResult(const char *label, bool result) {
    printf("%s：%s\n", label, result ? "true" : "false");
}

int main(void) {
    // 有环链表：1 -> 2 -> 3 -> 4，尾结点指回 2
    ListNode n4 = {4, NULL};
    ListNode n3 = {3, &n4};
    ListNode n2 = {2, &n3};
    ListNode n1 = {1, &n2};
    n4.next = &n2;
    // 无环链表：1 -> 2 -> 3
    ListNode m3 = {3, NULL};
    ListNode m2 = {2, &m3};
    ListNode m1 = {1, &m2};
    printResult("有环链表", hasCycle(&n1));
    printResult("无环链表", hasCycle(&m1));
    return 0;
}
