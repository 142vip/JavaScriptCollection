#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树的下一个结点
 * 思路：有右子树时答案是右子树的最左结点；否则向上找第一个「当前结点在左子树」的父结点
 * 时间复杂度 O(h)，空间复杂度 O(1)，h 为树高
 */

typedef struct TreeLinkNode {
    int val;
    struct TreeLinkNode *left;
    struct TreeLinkNode *right;
    struct TreeLinkNode *next;
} TreeLinkNode;

/**
 * 创建结点，next 指针默认置空
 */
static TreeLinkNode *createNode(int val, TreeLinkNode *left, TreeLinkNode *right) {
    TreeLinkNode *node = (TreeLinkNode *)calloc(1, sizeof(TreeLinkNode));
    node->val = val;
    node->left = left;
    node->right = right;
    return node;
}

/**
 * 释放整棵树
 */
static void freeTree(TreeLinkNode *root) {
    if (root == NULL)
        return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

/**
 * 获取二叉树中序遍历的下一个结点
 */
static TreeLinkNode *getNext(TreeLinkNode *pNode) {
    if (pNode == NULL)
        return NULL;

    // 情况 1：有右子树，回到右子树的最左结点
    if (pNode->right != NULL) {
        TreeLinkNode *node = pNode->right;
        while (node->left != NULL)
            node = node->left;
        return node;
    }

    // 情况 2、3：向上找第一个「当前结点在左子树」的父结点
    TreeLinkNode *current = pNode;
    TreeLinkNode *parent = current->next;
    while (parent != NULL && parent->right == current) {
        current = parent;
        parent = parent->next;
    }
    return parent;
}

/**
 * 输出指定结点值及其中序后继
 */
static void printNext(int val, TreeLinkNode *node) {
    TreeLinkNode *next = getNext(node);
    if (next == NULL) {
        printf("结点 %d 的后继：null\n", val);
    } else {
        printf("结点 %d 的后继：%d\n", val, next->val);
    }
}

int main(void) {
    // 构造示例用的二叉树，并补齐指向父结点的 next 指针
    //       1
    //      / \
    //     2   3
    //    / \
    //   4   5
    TreeLinkNode *node4 = createNode(4, NULL, NULL);
    TreeLinkNode *node5 = createNode(5, NULL, NULL);
    TreeLinkNode *node2 = createNode(2, node4, node5);
    TreeLinkNode *node3 = createNode(3, NULL, NULL);
    TreeLinkNode *node1 = createNode(1, node2, node3);
    node2->next = node1;
    node3->next = node1;
    node4->next = node2;
    node5->next = node2;

    printNext(4, node4);
    printNext(2, node2);
    printNext(5, node5);
    printNext(3, node3);
    freeTree(node1);
    return 0;
}
