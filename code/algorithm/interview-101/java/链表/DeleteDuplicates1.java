/**
 * 删除有序链表中重复的元素（一）
 * 思路：遍历链表，当前结点与下一个结点值相同时跳过下一个结点，否则指针后移
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class DeleteDuplicates1 {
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
     * 删除有序链表中的重复元素，每个元素只保留一个
     */
    public static ListNode deleteDuplicates(ListNode head) {
        if (head == null) {
            return null;
        }
        ListNode current = head;
        while (current.next != null) {
            if (current.val == current.next.val) {
                // 跳过重复结点
                current.next = current.next.next;
            } else {
                current = current.next;
            }
        }
        return head;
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
        // 构造有序链表：1 -> 1 -> 2 -> 3 -> 3
        ListNode head = buildList(new int[] {1, 1, 2, 3, 3});
        printList("删除重复元素后的链表", deleteDuplicates(head));
    }
}
