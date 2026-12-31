#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <limits.h>

/**
 * 验证二叉搜索树
 * 思路：递归校验每个结点的值是否落在由祖先结点决定的上下界开区间内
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
 * 递归校验结点值是否落在上下界开区间内
 */
static bool validate(TreeNode *node, long long low, long long high) {
    if (node == NULL)
        return true;
    if (node->val <= low || node->val >= high)
        return false;
    return validate(node->left, low, node->val) && validate(node->right, node->val, high);
}

/**
 * 判断二叉树是否为二叉搜索树
 */
static bool isValidBST(TreeNode *root) {
    return validate(root, LLONG_MIN, LLONG_MAX);
}

int main(void) {
    // 二叉搜索树：{2, 1, 3}
    TreeNode *valid = createNode(2, createLeaf(1), createLeaf(3));
    // 非二叉搜索树：{5, 1, 4, null, null, 3, 6}
    TreeNode *invalid = createNode(5,
        createLeaf(1),
        createNode(4, createLeaf(3), createLeaf(6)));
    printf("二叉树 [2, 1, 3] 是否为二叉搜索树：%s\n", isValidBST(valid) ? "true" : "false");
    printf("二叉树 [5, 1, 4, null, null, 3, 6] 是否为二叉搜索树：%s\n", isValidBST(invalid) ? "true" : "false");
    freeTree(valid);
    freeTree(invalid);
    return 0;
}
