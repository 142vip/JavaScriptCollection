#include <stdio.h>
#include <stdlib.h>

/**
 * 合并二叉树
 * 思路：两棵树同步递归，结点都存在时值相加，某棵树的结点为空时直接返回另一棵树的结点
 * 时间复杂度 O(m + n)，空间复杂度 O(h)，h 为树高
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
 * 合并两棵二叉树，返回合并后的根结点
 */
static TreeNode *mergeTrees(TreeNode *t1, TreeNode *t2) {
    if (t1 == NULL)
        return t2;
    if (t2 == NULL)
        return t1;
    t1->val += t2->val;
    t1->left = mergeTrees(t1->left, t2->left);
    t1->right = mergeTrees(t1->right, t2->right);
    return t1;
}

/**
 * 递归收集前序遍历结果，返回下一个可写入的位置
 */
static int dfs(TreeNode *node, int *result, int index) {
    if (node == NULL)
        return index;
    result[index++] = node->val;
    index = dfs(node->left, result, index);
    index = dfs(node->right, result, index);
    return index;
}

/**
 * 二叉树前序遍历，返回结点个数
 */
static int preorder(TreeNode *root, int *result) {
    return dfs(root, result, 0);
}

int main(void) {
    // 第一棵树：{1, 3, 2, 5}，第二棵树：{2, 1, 3, null, 4, null, 7}
    TreeNode *t1 = createNode(1,
        createNode(3, createLeaf(5), NULL),
        createLeaf(2));
    TreeNode *t2 = createNode(2,
        createNode(1, NULL, createLeaf(4)),
        createNode(3, NULL, createLeaf(7)));
    TreeNode *merged = mergeTrees(t1, t2);
    int result[100];
    int count = preorder(merged, result);
    printf("合并后的前序遍历：[");
    for (int i = 0; i < count; i++) {
        if (i > 0)
            printf(", ");
        printf("%d", result[i]);
    }
    printf("]\n");
    // 合并后的树复用了两棵树的全部结点，只需释放一次
    freeTree(merged);
    return 0;
}
