#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树中和为某一值的路径
 * 思路：DFS 遍历时维护当前路径和剩余目标值，到达叶子且剩余值为 0 时记录整条路径
 * 时间复杂度 O(n^2)（最坏情况需要复制所有路径），空间复杂度 O(n)
 */

#define MAX_PATHS 100
#define MAX_PATH_LEN 100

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
 * DFS 收集路径，path 保存当前递归路径，paths 保存全部满足条件的路径
 */
static void dfs(TreeNode *node, int remain, int *path, int depth,
                int paths[MAX_PATHS][MAX_PATH_LEN], int *lengths, int *count) {
    if (node == NULL)
        return;
    path[depth] = node->val;
    int rest = remain - node->val;
    if (node->left == NULL && node->right == NULL && rest == 0) {
        lengths[*count] = depth + 1;
        for (int i = 0; i <= depth; i++) {
            paths[*count][i] = path[i];
        }
        (*count)++;
    }
    dfs(node->left, rest, path, depth + 1, paths, lengths, count);
    dfs(node->right, rest, path, depth + 1, paths, lengths, count);
}

/**
 * 找出所有根结点到叶子结点路径和等于 target 的路径，返回路径条数
 */
static int findPath(TreeNode *root, int target,
                    int paths[MAX_PATHS][MAX_PATH_LEN], int *lengths) {
    int path[MAX_PATH_LEN];
    int count = 0;
    dfs(root, target, path, 0, paths, lengths, &count);
    return count;
}

int main(void) {
    // 构造示例用的二叉树：{5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1}
    TreeNode *root = createNode(5,
        createNode(4,
            createNode(11, createLeaf(7), createLeaf(2)),
            NULL),
        createNode(8,
            createLeaf(13),
            createNode(4, createLeaf(5), createLeaf(1))));
    int paths[MAX_PATHS][MAX_PATH_LEN];
    int lengths[MAX_PATHS];
    int count = findPath(root, 22, paths, lengths);
    printf("路径为：[");
    for (int i = 0; i < count; i++) {
        if (i > 0)
            printf(", ");
        printf("[");
        for (int j = 0; j < lengths[i]; j++) {
            if (j > 0)
                printf(", ");
            printf("%d", paths[i][j]);
        }
        printf("]");
    }
    printf("]\n");
    freeTree(root);
    return 0;
}
