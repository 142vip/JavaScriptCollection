#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉搜索树转为双向链表
 * 思路：中序遍历二叉搜索树得到有序序列，遍历过程中把相邻结点用 right 指向后继、left 指向前驱
 * 时间复杂度 O(n)，空间复杂度 O(h)，h 为树高
 */

typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

/**
 * 创建结点
 */
static TreeNode *createNode(int val, TreeNode *left, TreeNode *right) {
    TreeNode *node = (TreeNode *)malloc(sizeof(TreeNode));
    node->val = val;
    node->left = left;
    node->right = right;
    return node;
}

/**
 * 创建叶子结点
 */
static TreeNode *createLeaf(int val) {
    return createNode(val, NULL, NULL);
}

/**
 * 中序遍历，依次串联相邻结点
 */
static void inorder(TreeNode *node, TreeNode **head, TreeNode **prev) {
    if (node == NULL)
        return;
    inorder(node->left, head, prev);
    if (*prev == NULL) {
        *head = node;
    }
    else {
        (*prev)->right = node;
        node->left = *prev;
    }
    *prev = node;
    inorder(node->right, head, prev);
}

/**
 * 将二叉搜索树转换为有序双向链表，返回头结点
 */
static TreeNode *bstToDLL(TreeNode *root) {
    TreeNode *head = NULL;
    TreeNode *prev = NULL;
    inorder(root, &head, &prev);
    return head;
}

/**
 * 释放双向链表
 */
static void freeDLL(TreeNode *head) {
    while (head != NULL) {
        TreeNode *next = head->right;
        free(head);
        head = next;
    }
}

int main(void) {
    // 构造示例用的二叉搜索树：{5, 3, 7, 2, 4, 6, 8}
    TreeNode *root = createNode(5,
        createNode(3, createLeaf(2), createLeaf(4)),
        createNode(7, createLeaf(6), createLeaf(8)));
    TreeNode *head = bstToDLL(root);
    printf("双向链表：");
    TreeNode *current = head;
    int first = 1;
    while (current != NULL) {
        if (!first)
            printf(", ");
        printf("%d", current->val);
        first = 0;
        current = current->right;
    }
    printf("\n");
    freeDLL(head);
    return 0;
}
