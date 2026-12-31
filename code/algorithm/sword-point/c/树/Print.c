#include <stdio.h>
#include <stdlib.h>

/**
 * 把二叉树打印成多行
 * 思路：层序遍历，每一轮先记录当前队列长度作为本层结点数，处理完这一批结点后收集为一层
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define MAX_LEVEL_SIZE 100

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
 * 按层收集结点值，levels 保存每层结点，sizes 记录每层结点数，返回层数
 */
static int print(TreeNode *root, int levels[][MAX_LEVEL_SIZE], int *sizes) {
    if (root == NULL)
        return 0;
    TreeNode *queue[MAX_LEVEL_SIZE];
    int front = 0;
    int back = 0;
    queue[back++] = root;
    int levelCount = 0;
    while (front < back) {
        // 先固定当前层结点数
        int size = back - front;
        for (int i = 0; i < size; i++) {
            TreeNode *node = queue[front++];
            levels[levelCount][sizes[levelCount]] = node->val;
            sizes[levelCount]++;
            if (node->left != NULL)
                queue[back++] = node->left;
            if (node->right != NULL)
                queue[back++] = node->right;
        }
        levelCount++;
    }
    return levelCount;
}

int main(void) {
    // 构造示例用的二叉树：{1, 2, 3, 4, 5}
    TreeNode *root = createNode(1,
        createNode(2, createLeaf(4), createLeaf(5)),
        createLeaf(3));
    int levels[MAX_LEVEL_SIZE][MAX_LEVEL_SIZE];
    int sizes[MAX_LEVEL_SIZE] = {0};
    int levelCount = print(root, levels, sizes);
    printf("按层打印结果：[");
    for (int i = 0; i < levelCount; i++) {
        if (i > 0)
            printf(", ");
        printf("[");
        for (int j = 0; j < sizes[i]; j++) {
            if (j > 0)
                printf(", ");
            printf("%d", levels[i][j]);
        }
        printf("]");
    }
    printf("]\n");
    freeTree(root);
    return 0;
}
