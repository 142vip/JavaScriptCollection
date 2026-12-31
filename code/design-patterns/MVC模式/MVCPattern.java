import java.util.ArrayList;
import java.util.List;

/**
 * MVC 模式
 * - Java 实现
 */
class Todo {
    int id;
    String title;
    boolean completed;

    Todo(int id, String title, boolean completed) {
        this.id = id;
        this.title = title;
        this.completed = completed;
    }
}

// 模型：负责管理待办事项数据
class TodoModel {
    private final List<Todo> todos = new ArrayList<>();

    void addTodo(Todo todo) {
        todos.add(todo);
    }

    List<Todo> getTodos() {
        return todos;
    }

    void updateTodoStatus(int id, boolean completed) {
        for (Todo todo : todos) {
            if (todo.id == id) {
                todo.completed = completed;
                return;
            }
        }
    }
}

// 视图：负责渲染待办事项列表
class TodoView {
    void render(List<Todo> todos) {
        System.out.println("Todo List:");
        for (Todo todo : todos) {
            System.out.println("[" + (todo.completed ? "x" : " ") + "] " + todo.title);
        }
    }
}

// 控制器：协调模型和视图
class TodoController {
    private final TodoModel model;
    private final TodoView view;

    TodoController(TodoModel model, TodoView view) {
        this.model = model;
        this.view = view;
    }

    void addTodoToModel(Todo todo) {
        model.addTodo(todo);
    }

    void updateTodoStatusInModel(int id, boolean completed) {
        model.updateTodoStatus(id, completed);
    }

    void updateView() {
        view.render(model.getTodos());
    }
}

class MvcPatternDemo {
    public static void main(String[] args) {
        TodoModel model = new TodoModel();
        TodoView view = new TodoView();
        TodoController controller = new TodoController(model, view);

        // 添加新任务
        controller.addTodoToModel(new Todo(1, "Learn Java", false));
        controller.addTodoToModel(new Todo(2, "Write Code", true));

        // 更新任务状态
        controller.updateTodoStatusInModel(1, true);

        // 更新视图
        controller.updateView();
    }
}
