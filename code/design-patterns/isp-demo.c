/**
 * 接口隔离原则 Demo
 * - C 语言实现：eat 与 fly 拆分为独立接口，Dog 只实现 eat
 */
#include <stdio.h>

// 动物接口：吃东西
typedef struct {
    void (*eat)(void);
} Animal;

// 可飞行接口
typedef struct {
    void (*fly)(void);
} Flyable;

void bird_eat(void) {
    printf("Bird is eating...\n");
}

void bird_fly(void) {
    printf("Bird is flying...\n");
}

void dog_eat(void) {
    printf("Dog is eating...\n");
}

int main(void) {
    Animal bird = {bird_eat};
    Flyable birdFlyable = {bird_fly};
    Animal dog = {dog_eat};

    bird.eat();
    birdFlyable.fly();
    dog.eat();

    return 0;
}
