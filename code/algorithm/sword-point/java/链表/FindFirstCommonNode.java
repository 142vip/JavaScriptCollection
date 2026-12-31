/**
 * 两个链表的第一个公共结点
 * 思路：两指针走到末尾后切到对方链表头继续走，相交时会在第一个公共结点相遇，不相交时同时为 null
 * 时间复杂度 O(m + n)，空间复杂度 O(1)
 */
public class FindFirstCommonNode {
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
     * 寻找两个链表的第一个公共结点
     */
    public static ListNode findFirstCommonNode(ListNode pHead1, ListNode pHead2) {
        ListNode a = pHead1;
        ListNode b = pHead2;
        // 两个指针每轮各前进一步，走到末尾后切到另一个链表头
        while (a != b) {
            a = a == null ? pHead2 : a.next;
            b = b == null ? pHead1 : b.next;
        }
        return a;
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
        // 链表 A：1 -> 2 -> 3，链表 B：4 -> 5 -> 3，两者共用结点 3
        ListNode headA = buildList(new int[]{1, 2, 3});
        ListNode headB = buildList(new int[]{4, 5});
        headB.next.next = headA.next.next;

        ListNode common = findFirstCommonNode(headA, headB);
        System.out.println("公共结点：" + (common == null ? "null" : common.val));

        // 不相交的两条链表
        ListNode noCommon = findFirstCommonNode(buildList(new int[]{1, 2}), buildList(new int[]{3, 4}));
        System.out.println("无公共结点结果：" + (noCommon == null ? "null" : noCommon.val));
    }
}
