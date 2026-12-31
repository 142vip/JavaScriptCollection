#include <stdio.h>

/**
 * 字符流中第一个不重复的字符
 * 思路：用数组按插入顺序记录每个字符及其出现次数，查询时取第一个计数为 1 的字符
 * 插入时间复杂度 O(n)，查询 O(n)，空间复杂度 O(n)
 */

typedef struct {
    char chars[256];
    int counts[256];
    int size;
} FirstAppearingOnce;

/**
 * 初始化字符流
 */
static void initStream(FirstAppearingOnce *stream) {
    stream->size = 0;
}

/**
 * 读入一个字符
 */
static void insert(FirstAppearingOnce *stream, char ch) {
    for (int i = 0; i < stream->size; i++) {
        if (stream->chars[i] == ch) {
            stream->counts[i]++;
            return;
        }
    }
    stream->chars[stream->size] = ch;
    stream->counts[stream->size] = 1;
    stream->size++;
}

/**
 * 获取当前第一个只出现一次的字符，不存在时返回 '#'
 */
static char firstAppearingOnce(const FirstAppearingOnce *stream) {
    for (int i = 0; i < stream->size; i++) {
        if (stream->counts[i] == 1) {
            return stream->chars[i];
        }
    }
    return '#';
}

int main(void) {
    FirstAppearingOnce stream;
    initStream(&stream);
    const char input[] = {'g', 'o', 'o', 'g', 'l'};
    printf("字符流结果：");
    for (int i = 0; i < 5; i++) {
        insert(&stream, input[i]);
        if (i > 0) {
            printf(", ");
        }
        printf("%c", firstAppearingOnce(&stream));
    }
    printf("\n");
    return 0;
}
