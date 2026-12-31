/**
 * 删除有序链表中重复的元素（二）
 * 思路：用哨兵结点记录待删除结点的前驱，遇到连续重复的值时整段跳过，否则前驱指针后移
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class DeleteDuplicates2 {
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
     * 删除有序链表中所有重复出现的元素，只保留只出现一次的元素
     */
    public static ListNode deleteDuplicatesII(ListNode head) {
        // 哨兵结点，便于处理头结点被删除的情况
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode prev = dummy;
        ListNode current = head;

        while (current != null) {
            if (current.next != null && current.next.val == current.val) {
                // 跳过所有值相同的结点
                int value = current.val;
                while (current != null && current.val == value) {
                    current = current.next;
                }
                prev.next = current;
            } else {
                prev = current;
                current = current.next;
            }
        }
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
        // 构造有序链表：1 -> 1 -> 2 -> 3 -> 3 -> 4
        ListNode head = buildList(new int[] {1, 1, 2, 3, 3, 4});
        printList("删除所有重复元素后的链表", deleteDuplicatesII(head));
    }
}
