#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉搜索树的最近公共祖先
 * 思路：利用二叉搜索树的有序性，从根结点开始比较，两结点都在同一侧时继续下移，第一次分叉或命中时即为最近公共祖先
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
 * 在二叉搜索树中查找最近公共祖先
 */
static TreeNode *lowestCommonAncestorBST(TreeNode *root, TreeNode *p, TreeNode *q) {
    TreeNode *current = root;
    while (current != NULL) {
        // 两个结点都在当前结点左侧，往左子树继续查找
        if (current->val > p->val && current->val > q->val) {
            current = current->left;
        }
        // 两个结点都在当前结点右侧，往右子树继续查找
        else if (current->val < p->val && current->val < q->val) {
            current = current->right;
        }
        else {
            return current;
        }
    }
    return NULL;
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
    // 构造示例用的二叉搜索树：{6, 2, 8, 0, 4, 7, 9, null, null, 3, 5}
    TreeNode *root = createNode(6,
        createNode(2, createLeaf(0), createNode(4, createLeaf(3), createLeaf(5))),
        createNode(8, createLeaf(7), createLeaf(9)));
    TreeNode *first = lowestCommonAncestorBST(root, findNode(root, 2), findNode(root, 8));
    TreeNode *second = lowestCommonAncestorBST(root, findNode(root, 2), findNode(root, 4));
    printf("结点 2 和结点 8 的最近公共祖先：%d\n", first->val);
    printf("结点 2 和结点 4 的最近公共祖先：%d\n", second->val);
    freeTree(root);
    return 0;
}
