/**
 * 链表中的结点每 k 个一组翻转
 * 思路：哨兵结点定位每组的前驱，检查剩余结点是否够 k 个后原地反转该组，再把上一组接到本组新的头结点上
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class ReverseGroup {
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
     * 反转链表，每 k 个结点一组
     */
    public static ListNode reverseGroup(ListNode head, int k) {
        if (head == null || k <= 1) {
            return head;
        }
        // 哨兵结点，统一处理第一组
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode groupPrev = dummy;
        ListNode current = head;

        while (current != null) {
            // 检查剩余结点是否够 k 个
            ListNode last = current;
            for (int i = 1; i < k; i++) {
                last = last.next;
                if (last == null) {
                    return dummy.next;
                }
            }
            ListNode nextGroup = last.next;
            // 反转 current 到 last 这一组
            ListNode groupHead = current;
            ListNode prev = nextGroup;
            while (current != nextGroup) {
                ListNode next = current.next;
                current.next = prev;
                prev = current;
                current = next;
            }
            // 接上上一组
            groupPrev.next = last;
            groupPrev = groupHead;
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
        // 1 -> 2 -> 3 -> 4 -> 5 每 2 个一组翻转，末尾不足 2 个的保持原样
        ListNode result = reverseGroup(buildList(new int[] {1, 2, 3, 4, 5}), 2);
        printList("每 2 个一组翻转后", result);
    }
}
