#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

/**
 * 判断是否为完全二叉树
 * 思路：层序遍历把空孩子也入队，遇到空结点后若再出现非空结点则不是完全二叉树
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
 * 判断是不是完全二叉树
 */
static bool isCompleteTree(TreeNode *root) {
    if (root == NULL)
        return true;
    TreeNode *queue[100];
    int head = 0;
    int tail = 0;
    queue[tail++] = root;
    bool missing = false;
    while (head < tail) {
        TreeNode *current = queue[head++];
        if (current == NULL) {
            missing = true;
            continue;
        }
        if (missing)
            return false;
        queue[tail++] = current->left;
        queue[tail++] = current->right;
    }
    return true;
}

int main(void) {
    // 完全二叉树：{1, 2, 3, 4, 5}
    TreeNode *complete = createNode(1,
        createNode(2, createLeaf(4), createLeaf(5)),
        createLeaf(3));
    // 非完全二叉树：{1, 2, 3, null, 4}
    TreeNode *incomplete = createNode(1,
        createNode(2, NULL, createLeaf(4)),
        createLeaf(3));
    printf("二叉树 [1, 2, 3, 4, 5] 是否为完全二叉树：%s\n", isCompleteTree(complete) ? "true" : "false");
    printf("二叉树 [1, 2, 3, null, 4] 是否为完全二叉树：%s\n", isCompleteTree(incomplete) ? "true" : "false");
    freeTree(complete);
    freeTree(incomplete);
    return 0;
}
