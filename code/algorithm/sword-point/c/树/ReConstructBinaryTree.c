#include <stdio.h>
#include <stdlib.h>

/**
 * 重建二叉树
 * 思路：前序第一个值是根结点，在中序中找到根的位置即可划分左右子树，递归重建
 * 时间复杂度 O(n^2)，空间复杂度 O(n)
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
 * 按前序区间和对应中序区间递归重建子树
 */
static TreeNode *build(const int *pre, int preStart, const int *vin, int vinStart, int length) {
    if (length <= 0)
        return NULL;
    int rootVal = pre[preStart];
    int rootIndex = -1;
    for (int i = 0; i < length; i++) {
        if (vin[vinStart + i] == rootVal) {
            rootIndex = i;
            break;
        }
    }
    if (rootIndex == -1)
        return NULL;
    TreeNode *root = createNode(rootVal, NULL, NULL);
    // 左子树结点个数等于根在中序区间中的下标
    root->left = build(pre, preStart + 1, vin, vinStart, rootIndex);
    root->right = build(pre, preStart + rootIndex + 1, vin, vinStart + rootIndex + 1,
                        length - rootIndex - 1);
    return root;
}

/**
 * 根据前序遍历和中序遍历重建二叉树
 */
static TreeNode *reConstructBinaryTree(const int *pre, const int *vin, int length) {
    return build(pre, 0, vin, 0, length);
}

/**
 * 前序遍历输出结点值
 */
static void printPreOrder(TreeNode *node, int *first) {
    if (node == NULL)
        return;
    if (!*first)
        printf(", ");
    printf("%d", node->val);
    *first = 0;
    printPreOrder(node->left, first);
    printPreOrder(node->right, first);
}

/**
 * 中序遍历输出结点值
 */
static void printInOrder(TreeNode *node, int *first) {
    if (node == NULL)
        return;
    printInOrder(node->left, first);
    if (!*first)
        printf(", ");
    printf("%d", node->val);
    *first = 0;
    printInOrder(node->right, first);
}

int main(void) {
    int pre[] = {1, 2, 4, 7, 3, 5, 6, 8};
    int vin[] = {4, 7, 2, 1, 5, 3, 8, 6};
    int length = (int)(sizeof(pre) / sizeof(pre[0]));
    TreeNode *root = reConstructBinaryTree(pre, vin, length);
    printf("重建结果的前序遍历：");
    int first = 1;
    printPreOrder(root, &first);
    printf("\n");
    printf("重建结果的中序遍历：");
    first = 1;
    printInOrder(root, &first);
    printf("\n");
    freeTree(root);
    return 0;
}
