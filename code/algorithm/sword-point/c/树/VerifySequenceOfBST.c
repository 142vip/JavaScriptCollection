#include <stdio.h>

/**
 * 二叉搜索树的后序遍历序列
 * 思路：后序最后一个值是根，前面部分按小于根、大于根划分左右子树，右子树出现小于根的值则不合法，再递归校验左右两段
 * 时间复杂度 O(n^2)，空间复杂度 O(n)
 */

/**
 * 判断数组是否为二叉搜索树的后序遍历序列，合法返回 1，否则返回 0
 */
static int verifySequenceOfBST(const int *sequence, int length) {
    if (length == 0)
        return 1;

    int root = sequence[length - 1];
    // 找到左、右子树的分界点
    int split = 0;
    while (split < length - 1 && sequence[split] < root)
        split++;

    // 右子树中的值必须都大于根结点
    for (int i = split; i < length - 1; i++) {
        if (sequence[i] < root)
            return 0;
    }

    return verifySequenceOfBST(sequence, split)
        && verifySequenceOfBST(sequence + split, length - 1 - split);
}

/**
 * 打印序列及其校验结果
 */
static void printVerify(const int *sequence, int length) {
    printf("[");
    for (int i = 0; i < length; i++) {
        if (i > 0)
            printf(", ");
        printf("%d", sequence[i]);
    }
    printf("] 是否合法：%s\n", verifySequenceOfBST(sequence, length) ? "true" : "false");
}

int main(void) {
    int first[] = {1, 3, 2};
    int second[] = {5, 7, 6, 9, 11, 10, 8};
    int third[] = {7, 4, 6, 5};
    printVerify(first, (int)(sizeof(first) / sizeof(first[0])));
    printVerify(second, (int)(sizeof(second) / sizeof(second[0])));
    printVerify(third, (int)(sizeof(third) / sizeof(third[0])));
    return 0;
}
