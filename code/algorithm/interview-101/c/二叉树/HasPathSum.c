#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

/**
 * 二叉树中和为某一值的路径（是否存在）
 * 思路：递归将目标值减去当前结点值，到达叶子结点时判断剩余目标是否等于叶子结点值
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
 * 判断是否存在根结点到叶子结点路径和等于目标值
 */
static bool hasPathSum(TreeNode *root, int sum) {
    if (root == NULL)
        return false;
    // 叶子结点：路径已经走完，判断剩余目标是否等于当前值
    if (root->left == NULL && root->right == NULL)
        return root->val == sum;
    return hasPathSum(root->left, sum - root->val) || hasPathSum(root->right, sum - root->val);
}

int main(void) {
    // 构造示例用的二叉树：{5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1}
    TreeNode *root = createNode(5,
        createNode(4, createNode(11, createLeaf(7), createLeaf(2)), NULL),
        createNode(8, createLeaf(13), createNode(4, NULL, createLeaf(1))));
    printf("路径和 22 是否存在：%s\n", hasPathSum(root, 22) ? "true" : "false");
    printf("路径和 100 是否存在：%s\n", hasPathSum(root, 100) ? "true" : "false");
    freeTree(root);
    return 0;
}
