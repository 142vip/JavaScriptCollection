/**
 * 分块查找（索引顺序查找）
 * 思路：块间有序、块内无序，先在索引表中折半查找定位所在块，再在块内顺序查找
 * 时间复杂度 O(log b + s)，空间复杂度 O(b)，b 为块数，s 为块长
 */
public class BlockSearch {
    /**
     * 索引表项：一块的最大关键字和起止下标
     */
    private static class BlockIndex {
        int maxKey;
        int start;
        int end;

        BlockIndex(int maxKey, int start, int end) {
            this.maxKey = maxKey;
            this.start = start;
            this.end = end;
        }
    }

    /**
     * 在索引表中折半查找第一个 maxKey >= key 的块，返回块号，找不到返回 -1
     */
    private static int findBlock(BlockIndex[] index, int key) {
        int low = 0;
        int high = index.length - 1;
        int block = -1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (index[mid].maxKey >= key) {
                block = mid; // 记录候选块，继续向左尝试更靠前的块
                high = mid - 1;
            }
            else {
                low = mid + 1;
            }
        }
        return block;
    }

    /**
     * 分块查找：先定位块，再在块内顺序扫描，返回目标下标，未找到返回 -1
     */
    public static int blockSearch(int[] a, BlockIndex[] index, int key) {
        int block = findBlock(index, key);
        if (block == -1) {
            return -1;
        }
        for (int i = index[block].start; i <= index[block].end; i++) {
            if (a[i] == key) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] a = {22, 12, 13, 8, 23, 20, 33, 28, 44, 38, 42, 48};
        BlockIndex[] index = {
            new BlockIndex(22, 0, 3),
            new BlockIndex(33, 4, 7),
            new BlockIndex(48, 8, 11),
        };
        int[] keys = {38, 25, 8};
        for (int key : keys) {
            int pos = blockSearch(a, index, key);
            if (pos == -1) {
                System.out.println("查找 " + key + " 失败");
            }
            else {
                System.out.println("查找 " + key + " 成功，下标 " + pos);
            }
        }
    }
}
