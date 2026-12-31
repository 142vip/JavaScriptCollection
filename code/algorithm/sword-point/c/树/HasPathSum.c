#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树中和为某一值的路径（必须到叶子）
 * 思路：递归时用目标和减去当前结点值，到达叶子时判断剩余值是否等于该结点值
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
 * 判断是否存在根到叶子的路径和等于 sum，存在返回 1，否则返回 0
 */
static int hasPathSum(TreeNode *root, int sum) {
    if (root == NULL)
        return 0;
    // 叶子结点：直接比较当前值
    if (root->left == NULL && root->right == NULL)
        return root->val == sum;
    return hasPathSum(root->left, sum - root->val)
        || hasPathSum(root->right, sum - root->val);
}

int main(void) {
    // 构造示例用的二叉树：{5, 4, 8, 11, null, 13, 4, 7, 2}
    TreeNode *root = createNode(5,
        createNode(4,
            createNode(11, createLeaf(7), createLeaf(2)),
            NULL),
        createNode(8,
            createLeaf(13),
            createLeaf(4)));
    printf("是否存在路径和 22：%s\n", hasPathSum(root, 22) ? "true" : "false");
    freeTree(root);
    return 0;
}
