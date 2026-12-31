#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉搜索树中第 k 小的结点
 * 思路：中序遍历二叉搜索树得到递增序列，遍历到第 k 个结点即为答案
 * 时间复杂度 O(h + k)，空间复杂度 O(h)，h 为树高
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
 * 二叉搜索树中第 k 小的结点，不存在时返回 NULL
 */
static TreeNode *bstKNode(TreeNode *root, int k) {
    if (root == NULL || k <= 0)
        return NULL;

    TreeNode *stack[100];
    int top = 0;
    TreeNode *current = root;
    while (current != NULL || top > 0) {
        // 一路向左，压入所有左子树的根
        while (current != NULL) {
            stack[top++] = current;
            current = current->left;
        }
        TreeNode *node = stack[--top];
        k--;
        if (k == 0)
            return node;
        current = node->right;
    }
    return NULL;
}

int main(void) {
    // 构造示例用的二叉搜索树：5(3(2, 4), 7(6, 8))
    TreeNode *root = createNode(5,
        createNode(3, createLeaf(2), createLeaf(4)),
        createNode(7, createLeaf(6), createLeaf(8)));
    TreeNode *node = bstKNode(root, 3);
    if (node == NULL) {
        printf("第 3 小的结点：null\n");
    } else {
        printf("第 3 小的结点：%d\n", node->val);
    }
    freeTree(root);
    return 0;
}
