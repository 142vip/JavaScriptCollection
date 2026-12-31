/**
 * 盛水最多的容器
 * 思路：左右指针从两端向中间收缩，每次移动高度较小的一侧，过程中记录最大水量
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */
public class MaxArea {
    /**
     * 计算容器能容纳的最大水量
     */
    public static int maxArea(int[] height) {
        int left = 0;
        int right = height.length - 1;
        int result = 0;
        while (left < right) {
            int width = right - left;
            int h = Math.min(height[left], height[right]);
            result = Math.max(result, width * h);
            if (height[left] < height[right]) {
                left += 1;
            }
            else {
                right -= 1;
            }
        }
        return result;
    }

    public static void main(String[] args) {
        int[] height = {1, 8, 6, 2, 5, 4, 8, 3, 7};
        System.out.println("容器能容纳的最大水量：" + maxArea(height));
    }
}
