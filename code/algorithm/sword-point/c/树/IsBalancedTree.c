#include <stdio.h>
#include <stdlib.h>

/**
 * 平衡二叉树
 * 思路：后序遍历求树高，子树不平衡时直接返回 -1，任意结点左右子树高度差超过 1 视为不平衡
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
 * 求树高，同时判断是否平衡；不平衡时返回 -1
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
 * 判断是否为平衡二叉树，是返回 1，否则返回 0
 */
static int isBalanced(TreeNode *root) {
    return height(root) != -1;
}

int main(void) {
    // 第一棵树：{1, 2, 3}，左右子树高度都是 1
    TreeNode *balanced = createNode(1, createLeaf(2), createLeaf(3));
    // 第二棵树：{1, 2, null, 3}，左子树高度 2、右子树高度 0
    TreeNode *unbalanced = createNode(1, createNode(2, createLeaf(3), NULL), NULL);
    printf("第一棵树是否平衡：%s\n", isBalanced(balanced) ? "true" : "false");
    printf("第二棵树是否平衡：%s\n", isBalanced(unbalanced) ? "true" : "false");
    freeTree(balanced);
    freeTree(unbalanced);
    return 0;
}
