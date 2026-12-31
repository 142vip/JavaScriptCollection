#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树的最近公共祖先
 * 思路：后序遍历递归查找，左右子树分别返回找到的结点，若左右都非空则当前结点即为最近公共祖先，否则返回非空的一侧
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
 * 在二叉树中找到两个结点的最近公共祖先
 */
static TreeNode *lowestCommonAncestor(TreeNode *root, TreeNode *p, TreeNode *q) {
    if (root == NULL || root == p || root == q)
        return root;
    TreeNode *left = lowestCommonAncestor(root->left, p, q);
    TreeNode *right = lowestCommonAncestor(root->right, p, q);
    if (left != NULL && right != NULL)
        return root;
    return left != NULL ? left : right;
}

/**
 * 按结点值在树中查找结点
 */
static TreeNode *findNode(TreeNode *root, int val) {
    if (root == NULL)
        return NULL;
    if (root->val == val)
        return root;
    TreeNode *found = findNode(root->left, val);
    if (found != NULL)
        return found;
    return findNode(root->right, val);
}

int main(void) {
    // 构造示例用的二叉树：{3, 5, 1, 6, 2, 0, 8, null, null, 7, 4}
    TreeNode *root = createNode(3,
        createNode(5, createLeaf(6), createNode(2, createLeaf(7), createLeaf(4))),
        createNode(1, createLeaf(0), createLeaf(8)));
    TreeNode *node5 = findNode(root, 5);
    TreeNode *node1 = findNode(root, 1);
    TreeNode *node4 = findNode(root, 4);
    TreeNode *first = lowestCommonAncestor(root, node5, node1);
    TreeNode *second = lowestCommonAncestor(root, node5, node4);
    printf("结点 5 和结点 1 的最近公共祖先：%d\n", first->val);
    printf("结点 5 和结点 4 的最近公共祖先：%d\n", second->val);
    freeTree(root);
    return 0;
}
