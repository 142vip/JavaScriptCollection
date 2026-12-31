/**
 * 简单工厂模式
 * - C 语言实现
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    void (*operation)(void);
} Product;

void ConcreteProductA_operation(void) {
    printf("ConcreteProductA operation.\n");
}

void ConcreteProductB_operation(void) {
    printf("ConcreteProductB operation.\n");
}

Product* SimpleFactory_createProduct(const char* type) {
    Product* product = (Product*)malloc(sizeof(Product));
    if (strcmp(type, "A") == 0) {
        product->operation = ConcreteProductA_operation;
        return product;
    } else if (strcmp(type, "B") == 0) {
        product->operation = ConcreteProductB_operation;
        return product;
    } else {
        free(product);
        fprintf(stderr, "Invalid product type.\n");
        exit(1);
    }
}

int main(void) {
    Product* productA = SimpleFactory_createProduct("A");
    productA->operation(); // 输出: ConcreteProductA operation.
    free(productA);

    Product* productB = SimpleFactory_createProduct("B");
    productB->operation(); // 输出: ConcreteProductB operation.
    free(productB);

    return 0;
}
