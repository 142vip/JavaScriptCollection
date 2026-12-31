#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树的后序遍历
 * 思路：递归按「左子树-右子树-根结点」的顺序收集结点值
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
 * 递归收集结点值，返回下一个可写入的位置
 */
static int dfs(TreeNode *node, int *result, int index) {
    if (node == NULL)
        return index;
    index = dfs(node->left, result, index);
    index = dfs(node->right, result, index);
    result[index++] = node->val;
    return index;
}

/**
 * 后序遍历二叉树，返回结点个数
 */
static int postorderTraversal(TreeNode *root, int *result) {
    return dfs(root, result, 0);
}

int main(void) {
    // 构造示例用的二叉树：{1, 2, 3, 4, 5}
    TreeNode *root = createNode(1,
        createNode(2, createLeaf(4), createLeaf(5)),
        createLeaf(3));
    int result[100];
    int count = postorderTraversal(root, result);
    printf("后序遍历结果：[");
    for (int i = 0; i < count; i++) {
        if (i > 0)
            printf(", ");
        printf("%d", result[i]);
    }
    printf("]\n");
    freeTree(root);
    return 0;
}
