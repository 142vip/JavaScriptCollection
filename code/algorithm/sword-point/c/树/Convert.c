#include <stdio.h>
#include <stdlib.h>

/**
 * 二叉搜索树转换成排序的双向链表
 * 思路：中序遍历二叉搜索树得到递增序列，遍历时把当前结点和上一个结点双向连接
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
 * 中序遍历并串联双向链表，head 记录链表头，prev 记录上一个结点
 */
static void inOrder(TreeNode *node, TreeNode **head, TreeNode **prev) {
    if (node == NULL)
        return;
    inOrder(node->left, head, prev);
    if (*prev == NULL) {
        // 中序第一个结点，作为链表头
        *head = node;
    } else {
        (*prev)->right = node;
        node->left = *prev;
    }
    *prev = node;
    inOrder(node->right, head, prev);
}

/**
 * 二叉搜索树转换成排序的双向链表，返回链表头结点
 */
static TreeNode *convert(TreeNode *pRootOfTree) {
    TreeNode *head = NULL;
    TreeNode *prev = NULL;
    inOrder(pRootOfTree, &head, &prev);
    if (prev != NULL)
        prev->right = NULL;
    return head;
}

int main(void) {
    // 构造示例用的二叉搜索树：4(2(1, 3), 5)
    TreeNode *root = createNode(4,
        createNode(2, createLeaf(1), createLeaf(3)),
        createLeaf(5));
    TreeNode *head = convert(root);
    printf("双向链表：");
    int first = 1;
    for (TreeNode *current = head; current != NULL; current = current->right) {
        if (!first)
            printf(", ");
        printf("%d", current->val);
        first = 0;
    }
    printf("\n");
    // 链表结点就是原来的树结点，按链表顺序逐个释放
    TreeNode *current = head;
    while (current != NULL) {
        TreeNode *next = current->right;
        free(current);
        current = next;
    }
    return 0;
}
