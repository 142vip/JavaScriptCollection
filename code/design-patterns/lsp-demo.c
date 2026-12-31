/**
 * 里氏替换原则 Demo
 * - C 语言实现：正方形设置宽高时联动修改，替换后结果与矩形不一致
 */
#include <stdio.h>

typedef struct {
    int width;
    int height;
} Rectangle;

void rectangle_set_width(Rectangle *rect, int width) {
    rect->width = width;
}

void rectangle_set_height(Rectangle *rect, int height) {
    rect->height = height;
}

// 正方形：宽高始终相等，与矩形的设置语义不一致
void square_set_width(Rectangle *rect, int width) {
    rect->width = width;
    rect->height = width;
}

void square_set_height(Rectangle *rect, int height) {
    rect->width = height;
    rect->height = height;
}

int get_area(const Rectangle *rect) {
    return rect->width * rect->height;
}

void print_area(Rectangle *rect, void (*set_width)(Rectangle *, int), void (*set_height)(Rectangle *, int)) {
    set_width(rect, 4);
    set_height(rect, 5);
    printf("Area: %d\n", get_area(rect));
}

int main(void) {
    Rectangle rectangle = {0, 0};
    print_area(&rectangle, rectangle_set_width, rectangle_set_height); // Area: 20

    Rectangle square = {0, 0};
    print_area(&square, square_set_width, square_set_height); // Area: 25

    return 0;
}
