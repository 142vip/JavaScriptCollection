#include <stdio.h>
#include <stdlib.h>

/**
 * 对称的二叉树
 * 思路：比较一棵树的左子树和右子树是否互为镜像，递归时交叉比较外侧与内侧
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
 * 判断两棵树是否互为镜像
 */
static int compare(TreeNode *a, TreeNode *b) {
    if (a == NULL && b == NULL)
        return 1;
    if (a == NULL || b == NULL)
        return 0;
    if (a->val != b->val)
        return 0;
    return compare(a->left, b->right) && compare(a->right, b->left);
}

/**
 * 判断二叉树是否对称，对称返回 1，否则返回 0
 */
static int isSymmetrical(TreeNode *root) {
    if (root == NULL)
        return 1;
    return compare(root->left, root->right);
}

int main(void) {
    // 第一棵树：{1, 2, 2, 3, 4, 4, 3}
    TreeNode *symmetrical = createNode(1,
        createNode(2, createLeaf(3), createLeaf(4)),
        createNode(2, createLeaf(4), createLeaf(3)));
    // 第二棵树：{1, 2, 2, null, 3, null, 3}
    TreeNode *asymmetrical = createNode(1,
        createNode(2, NULL, createLeaf(3)),
        createNode(2, NULL, createLeaf(3)));
    printf("第一棵树是否对称：%s\n", isSymmetrical(symmetrical) ? "true" : "false");
    printf("第二棵树是否对称：%s\n", isSymmetrical(asymmetrical) ? "true" : "false");
    freeTree(symmetrical);
    freeTree(asymmetrical);
    return 0;
}
