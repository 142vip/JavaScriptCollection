/**
 * 判断一个链表是否为回文结构
 * 思路：快慢指针找到中点并反转后半段，再从头结点和后半段头结点逐位比较
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class IsPail {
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
     * 反转单链表
     */
    private static ListNode reverse(ListNode head) {
        ListNode prev = null;
        ListNode current = head;
        while (current != null) {
            ListNode next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        return prev;
    }

    /**
     * 判断链表是否为回文结构
     */
    public static boolean isPail(ListNode head) {
        if (head == null || head.next == null) {
            return true;
        }
        // 快慢指针找到中点
        ListNode slow = head;
        ListNode fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        // 反转后半段
        ListNode left = head;
        ListNode right = reverse(slow.next);
        while (right != null) {
            if (left.val != right.val) {
                return false;
            }
            left = left.next;
            right = right.next;
        }
        return true;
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

    public static void main(String[] args) {
        // 回文链表 1 -> 2 -> 2 -> 1 与非回文链表 1 -> 2 -> 3
        System.out.println("链表 [1, 2, 2, 1] 是否为回文：" + isPail(buildList(new int[] {1, 2, 2, 1})));
        System.out.println("链表 [1, 2, 3] 是否为回文：" + isPail(buildList(new int[] {1, 2, 3})));
    }
}
