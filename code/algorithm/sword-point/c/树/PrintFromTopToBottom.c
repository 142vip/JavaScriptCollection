#include <stdio.h>
#include <stdlib.h>

/**
 * 从上往下打印二叉树
 * 思路：用队列做层序遍历，每个结点出队时把其左右孩子依次入队
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_SIZE 100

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
 * 层序遍历二叉树，结果写入 result，返回结点个数
 */
static int printFromTopToBottom(TreeNode *root, int *result) {
    if (root == NULL)
        return 0;
    TreeNode *queue[MAX_SIZE];
    int front = 0;
    int back = 0;
    queue[back++] = root;
    int count = 0;
    while (front < back) {
        TreeNode *node = queue[front++];
        result[count++] = node->val;
        // 先左后右入队
        if (node->left != NULL)
            queue[back++] = node->left;
        if (node->right != NULL)
            queue[back++] = node->right;
    }
    return count;
}

int main(void) {
    // 构造示例用的二叉树：{1, 2, 3, 4, 5}
    TreeNode *root = createNode(1,
        createNode(2, createLeaf(4), createLeaf(5)),
        createLeaf(3));
    int result[MAX_SIZE];
    int count = printFromTopToBottom(root, result);
    printf("层序遍历结果：[");
    for (int i = 0; i < count; i++) {
        if (i > 0)
            printf(", ");
        printf("%d", result[i]);
    }
    printf("]\n");
    freeTree(root);
    return 0;
}
