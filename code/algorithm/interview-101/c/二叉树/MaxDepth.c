#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树的最大深度
 * 思路：递归求左右子树的最大深度，取较大值再加一即为当前子树的深度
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
 * 求二叉树的最大深度
 */
static int maxDepth(TreeNode *root) {
    if (root == NULL)
        return 0;
    int left = maxDepth(root->left);
    int right = maxDepth(root->right);
    return 1 + (left > right ? left : right);
}

int main(void) {
    // 构造示例用的二叉树：{1, 2, 3, 4, 5}
    TreeNode *root = createNode(1,
        createNode(2, createLeaf(4), createLeaf(5)),
        createLeaf(3));
    printf("二叉树的最大深度：%d\n", maxDepth(root));
    freeTree(root);
    return 0;
}
