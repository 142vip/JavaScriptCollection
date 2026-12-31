/**
 * 合并两个排序的链表
 * 思路：双指针依次比较两个链表头结点的值，较小的结点接到结果链表末尾，某个链表耗尽后把另一个整段接上
 * 时间复杂度 O(n + m)，空间复杂度 O(1)
 */
public class Merge {
    static class ListNode {
        int val;
        ListNode next;

        ListNode(int val) {
            this(val, null);
        }

        ListNode(int val, ListNode next) {
            this.val = val;
            this.next = next;
        }
    }

    /**
     * 合并两个递增排序的链表
     */
    public static ListNode merge(ListNode pHead1, ListNode pHead2) {
        ListNode dummy = new ListNode(0);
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
     * 把数组构建成单链表
     */
    private static ListNode buildList(int[] values) {
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        for (int value : values) {
            tail.next = new ListNode(value);
            tail = tail.next;
        }
        return dummy.next;
    }

    /**
     * 输出链表
     */
    private static void printList(String label, ListNode head) {
        StringBuilder sb = new StringBuilder();
        for (ListNode node = head; node != null; node = node.next) {
            if (sb.length() > 0) {
                sb.append(", ");
            }
            sb.append(node.val);
        }
        System.out.println(label + "：[" + sb + "]");
    }

    public static void main(String[] args) {
        // 合并 1 -> 3 -> 5 与 2 -> 4 -> 6
        ListNode result = merge(buildList(new int[] {1, 3, 5}), buildList(new int[] {2, 4, 6}));
        printList("合并结果", result);
    }
}
