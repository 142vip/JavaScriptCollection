#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

/**
 * 对称的二叉树
 * 思路：对称意味着左右子树互为镜像，递归比较左子树的左孩子与右子树的右孩子、左子树的右孩子与右子树的左孩子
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
 * 判断两棵子树是否互为镜像
 */
static bool isMirror(TreeNode *a, TreeNode *b) {
    if (a == NULL && b == NULL)
        return true;
    if (a == NULL || b == NULL)
        return false;
    return a->val == b->val && isMirror(a->left, b->right) && isMirror(a->right, b->left);
}

/**
 * 判断二叉树是否对称
 */
static bool isSymmetrical(TreeNode *root) {
    if (root == NULL)
        return true;
    return isMirror(root->left, root->right);
}

int main(void) {
    // 对称的二叉树：{1, 2, 2, 3, 4, 4, 3}
    TreeNode *symmetric = createNode(1,
        createNode(2, createLeaf(3), createLeaf(4)),
        createNode(2, createLeaf(4), createLeaf(3)));
    // 不对称的二叉树：{1, 2, 2, null, 3, null, 3}
    TreeNode *asymmetric = createNode(1,
        createNode(2, NULL, createLeaf(3)),
        createNode(2, NULL, createLeaf(3)));
    printf("二叉树 [1, 2, 2, 3, 4, 4, 3] 是否对称：%s\n", isSymmetrical(symmetric) ? "true" : "false");
    printf("二叉树 [1, 2, 2, null, 3, null, 3] 是否对称：%s\n", isSymmetrical(asymmetric) ? "true" : "false");
    freeTree(symmetric);
    freeTree(asymmetric);
    return 0;
}
