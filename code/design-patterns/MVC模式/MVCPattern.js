/**
 * MVC 模式
 * - JavaScript 实现
 */
class TodoModel {
  #todos = []

  addTodo(todo) {
    this.#todos.push(todo)
  }

  getTodos() {
    return this.#todos
  }

  updateTodoStatus(id, completed) {
    const todo = this.#todos.find(item => item.id === id)
    if (todo) {
      todo.completed = completed
    }
  }
}

class TodoView {
  render(todos) {
    console.log('Todo List:')
    todos.forEach((todo) => {
      console.log(`[${todo.completed ? 'x' : ' '}] ${todo.title}`)
    })
  }
}

class TodoController {
  constructor(model, view) {
    this.model = model
    this.view = view
  }

  addTodoToModel(todo) {
    this.model.addTodo(todo)
  }

  updateTodoStatusInModel(id, completed) {
    this.model.updateTodoStatus(id, completed)
  }

  updateView() {
    this.view.render(this.model.getTodos())
  }
}

// 使用示例
const model = new TodoModel()
const view = new TodoView()
const controller = new TodoController(model, view)

// 添加新任务
const todo1 = { id: 1, title: 'Learn JavaScript', completed: false }
const todo2 = { id: 2, title: 'Write Code', completed: true }

controller.addTodoToModel(todo1)
controller.addTodoToModel(todo2)

// 更新任务状态
controller.updateTodoStatusInModel(1, true)

// 更新视图
controller.updateView()
