/**
 * 散列表（拉链法）
 * 思路：用除留余数法计算散列地址，同义词挂到同一个单链表中，插入时头插，查找时顺链逐个比较
 * 时间复杂度 平均 O(1)，最坏 O(n)，空间复杂度 O(n)
 */
public class HashTable {
    private static final int TABLE_SIZE = 11;

    /**
     * 拉链法中的链表结点
     */
    private static class HashNode {
        int key;
        HashNode next;

        HashNode(int key, HashNode next) {
            this.key = key;
            this.next = next;
        }
    }

    private final HashNode[] buckets = new HashNode[TABLE_SIZE];

    /**
     * 散列函数（除留余数法），对负关键字也取到非负地址
     */
    private int hashFunc(int key) {
        return ((key % TABLE_SIZE) + TABLE_SIZE) % TABLE_SIZE;
    }

    /**
     * 插入关键字：头插到对应桶的链表中
     */
    public void insert(int key) {
        int bucket = hashFunc(key);
        buckets[bucket] = new HashNode(key, buckets[bucket]);
    }

    /**
     * 查找关键字：命中返回 true，否则返回 false
     */
    public boolean search(int key) {
        for (HashNode cur = buckets[hashFunc(key)]; cur != null; cur = cur.next) {
            if (cur.key == key) {
                return true;
            }
        }
        return false;
    }

    /**
     * 打印每个槽位的链表，用于观察冲突分布
     */
    public void print() {
        for (int i = 0; i < TABLE_SIZE; i++) {
            System.out.print(String.format("%2d:", i));
            for (HashNode cur = buckets[i]; cur != null; cur = cur.next) {
                System.out.print(" " + cur.key);
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        HashTable table = new HashTable();
        int[] keys = {19, 14, 23, 1, 68, 20, 84, 27, 55, 11, 10};
        for (int key : keys) {
            table.insert(key);
        }

        System.out.println("散列表（key % " + TABLE_SIZE + " + 拉链法）：");
        table.print();

        int[] queries = {23, 99};
        for (int key : queries) {
            System.out.println("查找 " + key + "：" + (table.search(key) ? "成功" : "失败"));
        }
    }
}
