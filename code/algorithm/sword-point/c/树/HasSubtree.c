#include <stdio.h>
#include <stdlib.h>

/**
 * 树的子结构
 * 思路：先遍历树 A 的每个结点，用 isSame 判断以该结点为根的子树是否与树 B 匹配
 * 时间复杂度 O(n * m)，空间复杂度 O(h)，h 为树高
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
 * 判断两棵树从当前结点开始是否结构相同
 */
static int isSame(TreeNode *a, TreeNode *b) {
    if (b == NULL)
        return 1;
    if (a == NULL)
        return 0;
    if (a->val != b->val)
        return 0;
    return isSame(a->left, b->left) && isSame(a->right, b->right);
}

/**
 * 判断 rootB 是否为 rootA 的子结构，是返回 1，否则返回 0
 */
static int hasSubtree(TreeNode *pRoot1, TreeNode *pRoot2) {
    if (pRoot1 == NULL || pRoot2 == NULL)
        return 0;
    return isSame(pRoot1, pRoot2)
        || hasSubtree(pRoot1->left, pRoot2)
        || hasSubtree(pRoot1->right, pRoot2);
}

int main(void) {
    // 构造示例用的树 A：8(8(9, 2(4, 7)), 7)
    TreeNode *treeA = createNode(8,
        createNode(8,
            createLeaf(9),
            createNode(2, createLeaf(4), createLeaf(7))),
        createLeaf(7));
    // 构造示例用的树 B：8(9, 2)
    TreeNode *treeB = createNode(8, createLeaf(9), createLeaf(2));
    printf("B 是否为 A 的子结构：%s\n", hasSubtree(treeA, treeB) ? "true" : "false");
    freeTree(treeA);
    freeTree(treeB);
    return 0;
}
