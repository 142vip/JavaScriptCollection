#include <stdio.h>

/**
 * 链表的奇偶重排
 * 思路：用两个指针分别串起奇数位和偶数位结点，最后把偶数位链表接到奇数位链表末尾
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

typedef struct ListNode {
    int val;
    struct ListNode *next;
} ListNode;

/**
 * 将链表的奇数位结点和偶数位结点分别排在一起
 */
static ListNode *oddEvenList(ListNode *head) {
    if (head == NULL || head->next == NULL)
        return head;
    ListNode *odd = head;
    ListNode *even = head->next;
    // 保存偶数链表的头结点，最后拼接
    ListNode *evenHead = even;
    while (even != NULL && even->next != NULL) {
        ListNode *nextOdd = even->next;
        odd->next = nextOdd;
        odd = nextOdd;
        even->next = nextOdd->next;
        even = nextOdd->next;
    }
    odd->next = evenHead;
    return head;
}

/**
 * 输出链表
 */
static void printList(const char *label, ListNode *head) {
    printf("%s：[", label);
    int first = 1;
    for (ListNode *node = head; node != NULL; node = node->next) {
        if (!first)
            printf(", ");
        printf("%d", node->val);
        first = 0;
    }
    printf("]\n");
}

int main(void) {
    // 奇偶重排 1 -> 2 -> 3 -> 4 -> 5
    ListNode n5 = {5, NULL};
    ListNode n4 = {4, &n5};
    ListNode n3 = {3, &n4};
    ListNode n2 = {2, &n3};
    ListNode n1 = {1, &n2};
    printList("奇偶重排结果", oddEvenList(&n1));
    return 0;
}
