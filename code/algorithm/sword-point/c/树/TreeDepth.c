#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树的深度
 * 思路：递归求左右子树深度的较大值，再加 1 得到当前子树的深度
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
 * 计算二叉树的深度
 */
static int treeDepth(TreeNode *root) {
    if (root == NULL)
        return 0;
    int left = treeDepth(root->left);
    int right = treeDepth(root->right);
    return (left > right ? left : right) + 1;
}

int main(void) {
    // 构造示例用的二叉树：{1, 2, 3, 4}
    TreeNode *root = createNode(1,
        createNode(2, createLeaf(4), NULL),
        createLeaf(3));
    printf("二叉树的深度：%d\n", treeDepth(root));
    freeTree(root);
    return 0;
}
