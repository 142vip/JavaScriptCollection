#include <stdio.h>
#include <stdbool.h>
#include <string.h>

/**
 * 两数之和
 * 思路：用开放寻址哈希表记录已遍历数字及其下标，遍历时先查目标差值是否出现过，命中则返回两个数的 1 基下标
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

#define HASH_SIZE 128

/**
 * 计算整数对应的哈希槽位（兼容负数）
 */
static int hashSlot(int value) {
    return ((value % HASH_SIZE) + HASH_SIZE) % HASH_SIZE;
}

/**
 * 找出两数之和等于目标值的两个数 1 基下标，按升序写入 result
 */
static void twoSum(const int *numbers, int length, int target, int *result) {
    int keys[HASH_SIZE];
    int values[HASH_SIZE];
    bool used[HASH_SIZE];
    memset(used, 0, sizeof(used));
    for (int i = 0; i < length; i++) {
        int complement = target - numbers[i];
        // 查找差值是否已在哈希表中
        int slot = hashSlot(complement);
        while (used[slot]) {
            if (keys[slot] == complement) {
                result[0] = values[slot] + 1;
                result[1] = i + 1;
                return;
            }
            slot = (slot + 1) % HASH_SIZE;
        }
        // 把当前数字及其下标插入哈希表
        int insertSlot = hashSlot(numbers[i]);
        while (used[insertSlot])
            insertSlot = (insertSlot + 1) % HASH_SIZE;
        used[insertSlot] = true;
        keys[insertSlot] = numbers[i];
        values[insertSlot] = i;
    }
    result[0] = -1;
    result[1] = -1;
}

int main(void) {
    int numbers[] = {3, 2, 4};
    int result[2];
    twoSum(numbers, 3, 6, result);
    printf("数组 [3, 2, 4] 中和为 6 的两个数下标：[%d, %d]\n", result[0], result[1]);
    return 0;
}
