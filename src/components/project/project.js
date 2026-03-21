import { TodoItem, getTodoInput } from "../todo-item/todo-item.js";

export class Project {
    constructor() {
        this.id = crypto.randomUUID();
        this.todoList = {};
    }

    addTodoItem() {
        const todoItem = new TodoItem(this);
        getTodoInput(todoItem);
        this.todoList[todoItem.id] = todoItem;
    }

    deleteTodoItem(todoItemID) {
        delete this.todoList[todoItemID];
    }

    render() {
        let project = document.createElement("button");
        project.textContent = prompt("Enter project name:");
        return project;
    }
}

