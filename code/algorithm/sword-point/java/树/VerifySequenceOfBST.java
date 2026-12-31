/**
 * 二叉搜索树的后序遍历序列
 * 思路：后序最后一个值是根，前面部分按小于根、大于根划分左右子树，右子树出现小于根的值则不合法，再递归校验左右两段
 * 时间复杂度 O(n^2)，空间复杂度 O(n)
 */
public class VerifySequenceOfBST {
    /**
     * 判断数组是否为二叉搜索树的后序遍历序列
     */
    public static boolean verifySequenceOfBST(int[] sequence) {
        return verify(sequence, 0, sequence.length);
    }

    /**
     * 校验 sequence 的 [start, end) 区间是否为合法后序遍历
     */
    private static boolean verify(int[] sequence, int start, int end) {
        if (start >= end) {
            return true;
        }
        int root = sequence[end - 1];
        // 找到左、右子树的分界点
        int split = start;
        while (split < end - 1 && sequence[split] < root) {
            split++;
        }

        // 右子树中的值必须都大于根结点
        for (int i = split; i < end - 1; i++) {
            if (sequence[i] < root) {
                return false;
            }
        }

        return verify(sequence, start, split) && verify(sequence, split, end - 1);
    }

    /**
     * 打印序列及其校验结果
     */
    private static void printVerify(int[] sequence) {
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < sequence.length; i++) {
            if (i > 0) {
                sb.append(", ");
            }
            sb.append(sequence[i]);
        }
        sb.append("] 是否合法：").append(verifySequenceOfBST(sequence));
        System.out.println(sb);
    }

    public static void main(String[] args) {
        printVerify(new int[] {1, 3, 2});
        printVerify(new int[] {5, 7, 6, 9, 11, 10, 8});
        printVerify(new int[] {7, 4, 6, 5});
    }
}
