#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉搜索树的最近公共祖先
 * 思路：从根结点出发，两个结点都小于当前值就走左子树，都大于就走右子树，否则当前结点就是最近公共祖先
 * 时间复杂度 O(h)，空间复杂度 O(1)，h 为树高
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
 * 二叉搜索树中两个结点的最近公共祖先，不存在时返回 -1
 */
static int lowestCommonAncestor(TreeNode *root, int p, int q) {
    TreeNode *node = root;
    while (node != NULL) {
        if (p < node->val && q < node->val) {
            node = node->left;
        } else if (p > node->val && q > node->val) {
            node = node->right;
        } else {
            // 两点分居两侧，或者其中一个就是当前结点
            return node->val;
        }
    }
    return -1;
}

int main(void) {
    // 构造示例用的二叉搜索树：{6, 2, 8, 0, 4, 7, 9, null, null, 3, 5}
    TreeNode *root = createNode(6,
        createNode(2,
            createLeaf(0),
            createNode(4, createLeaf(3), createLeaf(5))),
        createNode(8, createLeaf(7), createLeaf(9)));
    printf("结点 2 和 8 的最近公共祖先：%d\n", lowestCommonAncestor(root, 2, 8));
    freeTree(root);
    return 0;
}
