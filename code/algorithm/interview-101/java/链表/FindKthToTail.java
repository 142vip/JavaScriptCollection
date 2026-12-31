/**
 * 链表中倒数最后 k 个结点
 * 思路：快指针先走 k 步，然后快慢指针同步前进，快指针走到末尾时慢指针指向倒数第 k 个结点
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class FindKthToTail {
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
     * 寻找链表倒数第 k 个结点，不存在时返回 null
     */
    public static ListNode findKthToTail(ListNode pHead, int k) {
        if (pHead == null || k <= 0) {
            return null;
        }

        ListNode fast = pHead;
        ListNode slow = pHead;
        // 快指针先走 k 步
        for (int i = 0; i < k; i++) {
            if (fast == null) {
                return null;
            }
            fast = fast.next;
        }
        // 同步前进，快指针到底时慢指针即为答案
        while (fast != null) {
            fast = fast.next;
            slow = slow.next;
        }
        return slow;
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
     * 输出结点值，空结点输出 null
     */
    private static void printNode(String label, ListNode node) {
        if (node == null) {
            System.out.println(label + "：null");
        } else {
            System.out.println(label + "：" + node.val);
        }
    }

    public static void main(String[] args) {
        // 链表：1 -> 2 -> 3 -> 4 -> 5，倒数第 2 个结点是 4
        ListNode head = buildList(new int[] {1, 2, 3, 4, 5});
        printNode("倒数第 2 个结点的值", findKthToTail(head, 2));
        printNode("k 超出长度时的返回结果", findKthToTail(head, 10));
    }
}
