/**
 * 链表中倒数第K个结点
 * 思路：快指针先走 k 步，再和慢指针同步前进，快指针到底时慢指针就是倒数第 k 个结点
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class FindKthToTail {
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
     * 寻找链表倒数第 k 个结点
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

    public static void main(String[] args) {
        ListNode head = buildList(new int[]{1, 2, 3, 4, 5});
        ListNode node = findKthToTail(head, 2);
        System.out.println("倒数第 2 个结点：" + (node == null ? "null" : node.val));
        System.out.println("k 越界结果：" + (findKthToTail(head, 6) == null ? "null" : "非空"));
    }
}
