#include <stdio.h>
#include <stdlib.h>

/**
 * 根据前序遍历和中序遍历重建二叉树
 * 思路：前序遍历首元素为根结点，在中序遍历中找到根结点的位置划分左右子树区间，递归重建左右子树
 * 时间复杂度 O(n)，空间复杂度 O(n)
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
 * 在区间内递归重建子树
 */
static TreeNode *build(const int *preorder, int preStart, int preEnd,
                       const int *inorder, int inStart, int inEnd) {
    if (preStart > preEnd || inStart > inEnd)
        return NULL;
    int rootValue = preorder[preStart];
    int middle = inStart;
    while (middle <= inEnd && inorder[middle] != rootValue)
        middle++;
    if (middle > inEnd)
        return NULL;
    int leftSize = middle - inStart;
    TreeNode *root = createNode(rootValue, NULL, NULL);
    root->left = build(preorder, preStart + 1, preStart + leftSize, inorder, inStart, middle - 1);
    root->right = build(preorder, preStart + leftSize + 1, preEnd, inorder, middle + 1, inEnd);
    return root;
}

/**
 * 根据前序遍历和中序遍历重建二叉树
 */
static TreeNode *reConstructBinaryTree(const int *preorder, int preorderSize,
                                       const int *inorder, int inorderSize) {
    if (preorderSize == 0 || inorderSize == 0)
        return NULL;
    return build(preorder, 0, preorderSize - 1, inorder, 0, inorderSize - 1);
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
static int preorderTraversal(TreeNode *root, int *result) {
    return dfs(root, result, 0);
}

int main(void) {
    // 前序遍历：[1, 2, 4, 5, 3]，中序遍历：[4, 2, 5, 1, 3]
    int preorderData[5] = {1, 2, 4, 5, 3};
    int inorderData[5] = {4, 2, 5, 1, 3};
    TreeNode *root = reConstructBinaryTree(preorderData, 5, inorderData, 5);
    int result[100];
    int count = preorderTraversal(root, result);
    printf("重建后二叉树的前序遍历：[");
    for (int i = 0; i < count; i++) {
        if (i > 0)
            printf(", ");
        printf("%d", result[i]);
    }
    printf("]\n");
    freeTree(root);
    return 0;
}
