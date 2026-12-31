/**
 * 删除链表中重复的结点
 * 思路：链表有序，重复结点一定相邻；用哨兵结点配合 prev/current 跳过整段相同值的结点
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class DeleteDuplication {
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
     * 删除排序链表中所有重复的结点
     */
    public static ListNode deleteDuplication(ListNode pHead) {
        ListNode dummy = new ListNode(0);
        dummy.next = pHead;
        ListNode prev = dummy;
        ListNode current = pHead;

        while (current != null) {
            ListNode next = current.next;
            if (next != null && next.val == current.val) {
                // 跳过所有与 current 值相同的结点
                ListNode temp = next;
                while (temp != null && temp.val == current.val) {
                    temp = temp.next;
                }
                prev.next = temp;
                current = temp;
            } else {
                prev = current;
                current = next;
            }
        }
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
        ListNode result = deleteDuplication(buildList(new int[]{1, 2, 3, 3, 4, 4, 5}));
        System.out.println("删除重复结点：" + formatList(result));
    }
}
