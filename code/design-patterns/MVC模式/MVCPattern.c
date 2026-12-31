/**
 * MVC 模式
 * - C 语言实现
 */
#include <stdio.h>
#include <string.h>

#define MAX_TODOS 10

typedef struct {
    int id;
    char title[64];
    int completed;
} Todo;

typedef struct {
    Todo todos[MAX_TODOS];
    int count;
} TodoModel;

// 模型：负责管理待办事项数据
void model_add_todo(TodoModel *model, Todo todo) {
    if (model->count < MAX_TODOS) {
        model->todos[model->count++] = todo;
    }
}

void model_update_status(TodoModel *model, int id, int completed) {
    for (int i = 0; i < model->count; i++) {
        if (model->todos[i].id == id) {
            model->todos[i].completed = completed;
            return;
        }
    }
}

// 视图：负责渲染待办事项列表
void view_render(const TodoModel *model) {
    printf("Todo List:\n");
    for (int i = 0; i < model->count; i++) {
        printf("[%c] %s\n", model->todos[i].completed ? 'x' : ' ', model->todos[i].title);
    }
}

// 控制器：协调模型和视图
typedef struct {
    TodoModel *model;
} TodoController;

void controller_add_todo(TodoController *controller, int id, const char *title, int completed) {
    Todo todo = {0};
    todo.id = id;
    snprintf(todo.title, sizeof(todo.title), "%s", title);
    todo.completed = completed;
    model_add_todo(controller->model, todo);
}

void controller_update_status(TodoController *controller, int id, int completed) {
    model_update_status(controller->model, id, completed);
}

void controller_update_view(TodoController *controller) {
    view_render(controller->model);
}

int main(void) {
    TodoModel model = {0};
    TodoController controller = {&model};

    controller_add_todo(&controller, 1, "Learn C", 0);
    controller_add_todo(&controller, 2, "Write Code", 1);

    controller_update_status(&controller, 1, 1);
    controller_update_view(&controller);

    return 0;
}
