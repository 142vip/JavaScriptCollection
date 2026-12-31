/**
 * 开闭原则 Demo
 * - C 语言实现：新增形状只需提供面积计算函数，无需修改 AreaCalculator
 */
#include <stdio.h>

typedef double (*AreaFn)(const void *shape);

typedef struct {
    const void *shape;
    AreaFn calculateArea;
} Shape;

typedef struct {
    double width;
    double height;
} Rectangle;

typedef struct {
    double radius;
} Circle;

double rectangle_area(const void *shape) {
    const Rectangle *rect = (const Rectangle *)shape;
    return rect->width * rect->height;
}

double circle_area(const void *shape) {
    const Circle *circle = (const Circle *)shape;
    return 3.141592653589793 * circle->radius * circle->radius;
}

double calculate_total_area(const Shape *shapes, int count) {
    double total = 0;
    for (int i = 0; i < count; i++) {
        total += shapes[i].calculateArea(shapes[i].shape);
    }
    return total;
}

int main(void) {
    Rectangle rectangle = {5, 10};
    Circle circle = {7};
    Shape shapes[] = {
        {&rectangle, rectangle_area},
        {&circle, circle_area},
    };

    printf("Total Area: %.2f\n", calculate_total_area(shapes, 2));
    return 0;
}
