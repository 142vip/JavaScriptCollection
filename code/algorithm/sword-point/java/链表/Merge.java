/**
 * 合并两个排序的链表
 * 思路：哨兵结点 + 双指针逐个比较，把较小结点接到结果链表末尾，剩余部分整段接上
 * 时间复杂度 O(m + n)，空间复杂度 O(1)
 */
public class Merge {
    /**
     * 单链表结点定义
     */
    static class ListNode {
        int val;
        ListNode next;

        ListNode(int val) {
            this.val = val;
        }
    }

    /**
     * 合并两个递增排序的链表
     */
    public static ListNode merge(ListNode pHead1, ListNode pHead2) {
        ListNode dummy = new ListNode(0); // 哨兵结点，省掉头结点的特判
        ListNode current = dummy;
        ListNode l1 = pHead1;
        ListNode l2 = pHead2;

        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) {
                current.next = l1;
                l1 = l1.next;
            } else {
                current.next = l2;
                l2 = l2.next;
            }
            current = current.next;
        }

        // 剩余的链表整段接上
        current.next = l1 != null ? l1 : l2;
        return dummy.next;
    }

    /**
     * 用数组构建链表，方便本地演示
     */
    static ListNode buildList(int[] values) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        for (int value : values) {
            tail.next = new ListNode(value);
            tail = tail.next;
        }
        return dummy.next;
    }

    /**
     * 把链表转成数组格式的字符串，方便打印结果
     */
    static String formatList(ListNode head) {
        StringBuilder sb = new StringBuilder("[");
        ListNode current = head;
        while (current != null) {
            sb.append(current.val);
            current = current.next;
            if (current != null) {
                sb.append(", ");
            }
        }
        return sb.append("]").toString();
    }

    public static void main(String[] args) {
        ListNode merged = merge(buildList(new int[]{1, 3, 5}), buildList(new int[]{2, 4, 6}));
        System.out.println("合并结果：" + formatList(merged));
    }
}
