#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉搜索树的第 k 大节点
 * 思路：反向中序遍历（右-根-左）得到递减序列，遍历到第 k 个结点即为答案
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
 * 二叉搜索树中第 k 大的结点值，不存在时返回 -1
 */
static int kthLargest(TreeNode *root, int k) {
    if (root == NULL || k <= 0)
        return -1;

    TreeNode *stack[100];
    int top = 0;
    TreeNode *current = root;
    int count = 0;
    while (current != NULL || top > 0) {
        // 一路向右，得到降序遍历
        while (current != NULL) {
            stack[top++] = current;
            current = current->right;
        }
        TreeNode *node = stack[--top];
        count++;
        if (count == k)
            return node->val;
        current = node->left;
    }
    return -1;
}

int main(void) {
    // 构造示例用的二叉搜索树：5(3(2, 4), 7(6, 8))
    TreeNode *root = createNode(5,
        createNode(3, createLeaf(2), createLeaf(4)),
        createNode(7, createLeaf(6), createLeaf(8)));
    printf("第 3 大的结点值：%d\n", kthLargest(root, 3));
    freeTree(root);
    return 0;
}
