#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树的镜像
 * 思路：递归交换每个结点的左右子树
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
 * 求二叉树的镜像（原地交换左右子树），返回镜像后的根结点
 */
static TreeNode *mirrorTree(TreeNode *root) {
    if (root == NULL)
        return NULL;
    TreeNode *left = root->left;
    root->left = root->right;
    root->right = left;
    mirrorTree(root->left);
    mirrorTree(root->right);
    return root;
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
    // 构造示例用的二叉树：{1, 2, 3, 4, 5}
    TreeNode *root = createNode(1,
        createNode(2, createLeaf(4), createLeaf(5)),
        createLeaf(3));
    TreeNode *mirrored = mirrorTree(root);
    int result[100];
    int count = preorder(mirrored, result);
    printf("镜像后的前序遍历：[");
    for (int i = 0; i < count; i++) {
        if (i > 0)
            printf(", ");
        printf("%d", result[i]);
    }
    printf("]\n");
    freeTree(mirrored);
    return 0;
}
