#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉树的右视图
 * 思路：层序遍历每层结点，每层最后一个结点即为从右侧能看到的结点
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
 * 输出二叉树的右视图，返回结点个数
 */
static int rightSideView(TreeNode *root, int *result) {
    if (root == NULL)
        return 0;
    TreeNode *queue[100];
    int head = 0;
    int tail = 0;
    queue[tail++] = root;
    int count = 0;
    while (head < tail) {
        int size = tail - head;
        for (int i = 0; i < size; i++) {
            TreeNode *node = queue[head++];
            // 当前层的最后一个结点即右视图中的结点
            if (i == size - 1)
                result[count++] = node->val;
            if (node->left != NULL)
                queue[tail++] = node->left;
            if (node->right != NULL)
                queue[tail++] = node->right;
        }
    }
    return count;
}

int main(void) {
    // 构造示例用的二叉树：{1, 2, 3, 4, 5}
    TreeNode *root = createNode(1,
        createNode(2, createLeaf(4), createLeaf(5)),
        createLeaf(3));
    int result[100];
    int count = rightSideView(root, result);
    printf("右视图：[");
    for (int i = 0; i < count; i++) {
        if (i > 0)
            printf(", ");
        printf("%d", result[i]);
    }
    printf("]\n");
    freeTree(root);
    return 0;
}
