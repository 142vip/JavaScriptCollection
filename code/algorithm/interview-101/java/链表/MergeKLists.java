/**
 * 合并 k 个已排序的链表
 * 思路：分治两两合并，每轮把相邻的两条链表合并成一条，链表数量减半，直到只剩一条
 * 时间复杂度 O(n log k)，空间复杂度 O(1)
 */
public class MergeKLists {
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
    private static ListNode mergeTwo(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode current = dummy;
        ListNode a = l1;
        ListNode b = l2;
        while (a != null && b != null) {
            if (a.val <= b.val) {
                current.next = a;
                a = a.next;
            } else {
                current.next = b;
                b = b.next;
            }
            current = current.next;
        }
        current.next = a != null ? a : b;
        return dummy.next;
    }

    /**
     * 合并 k 个递增排序的链表
     */
    public static ListNode mergeKLists(ListNode[] lists) {
        if (lists.length == 0) {
            return null;
        }
        ListNode[] current = lists;
        // 两两合并，直到只剩一个链表
        while (current.length > 1) {
            ListNode[] next = new ListNode[(current.length + 1) / 2];
            for (int i = 0, index = 0; i < current.length; i += 2, index++) {
                ListNode right = i + 1 < current.length ? current[i + 1] : null;
                next[index] = mergeTwo(current[i], right);
            }
            current = next;
        }
        return current[0];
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
        // 合并 [1, 4, 5]、[1, 3, 4]、[2, 6] 三条有序链表
        ListNode[] lists = {
            buildList(new int[] {1, 4, 5}),
            buildList(new int[] {1, 3, 4}),
            buildList(new int[] {2, 6})
        };
        printList("合并 3 条有序链表", mergeKLists(lists));
    }
}
