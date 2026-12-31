#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

/**
 * 判断是否为平衡二叉树
 * 思路：后序遍历求子树高度，任一子树左右高度差超过 1 或子树已不平衡时返回 -1 作为标记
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
 * 释放整棵树
 */
static void freeTree(TreeNode *root) {
    if (root == NULL)
        return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

/**
 * 求子树高度，不平衡时返回 -1
 */
static int height(TreeNode *node) {
    if (node == NULL)
        return 0;
    int left = height(node->left);
    if (left == -1)
        return -1;
    int right = height(node->right);
    if (right == -1)
        return -1;
    if (abs(left - right) > 1)
        return -1;
    return (left > right ? left : right) + 1;
}

/**
 * 判断二叉树是否为平衡二叉树
 */
static bool isBalanced(TreeNode *root) {
    return height(root) != -1;
}

int main(void) {
    // 平衡二叉树：{1, 2, 3, 4, 5}
    TreeNode *balanced = createNode(1,
        createNode(2, createLeaf(4), createLeaf(5)),
        createLeaf(3));
    // 不平衡二叉树：{1, 2, 3, 4, null, 5, null, 6}
    TreeNode *unbalanced = createNode(1,
        createNode(2, createNode(4, createLeaf(6), NULL), createLeaf(5)),
        createLeaf(3));
    printf("平衡二叉树：%s\n", isBalanced(balanced) ? "true" : "false");
    printf("不平衡二叉树：%s\n", isBalanced(unbalanced) ? "true" : "false");
    freeTree(balanced);
    freeTree(unbalanced);
    return 0;
}
