#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树中两个结点的最近公共祖先
 * 思路：后序遍历，遇到目标结点直接返回；左右子树各返回一个结点时当前结点就是最近公共祖先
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
 * 在二叉树中寻找两个结点的最近公共祖先，找不到时返回 NULL
 */
static TreeNode *find(TreeNode *node, int o1, int o2) {
    if (node == NULL)
        return NULL;
    if (node->val == o1 || node->val == o2)
        return node;
    TreeNode *left = find(node->left, o1, o2);
    TreeNode *right = find(node->right, o1, o2);
    // 左右子树各找到一个，当前结点就是最近公共祖先
    if (left != NULL && right != NULL)
        return node;
    return left != NULL ? left : right;
}

/**
 * 在二叉树中寻找两个结点的最近公共祖先，找不到时返回 -1
 */
static int lowestCommonAncestorFromNode(TreeNode *root, int o1, int o2) {
    TreeNode *result = find(root, o1, o2);
    return result == NULL ? -1 : result->val;
}

int main(void) {
    // 构造示例用的二叉树：{3, 5, 1, 6, 2, 0, 8, null, null, 7, 4}
    TreeNode *root = createNode(3,
        createNode(5,
            createLeaf(6),
            createNode(2, createLeaf(7), createLeaf(4))),
        createNode(1, createLeaf(0), createLeaf(8)));
    printf("结点 5 和 1 的最近公共祖先：%d\n", lowestCommonAncestorFromNode(root, 5, 1));
    freeTree(root);
    return 0;
}
