import { TodoItem, getTodoInput } from "../todo-item/todo-item.js";

export class Project {
    constructor() {
        this.id = crypto.randomUUID();
        this.todoList = {};
    }

    addTodoItem() {
        const todoItem = new TodoItem();
        getTodoInput(todoItem);
        this.todoList[todoItem.id] = todoItem;
    }

    render() {
        let project = document.createElement("button");
        project.textContent = prompt("Enter project name:");
        return project;
    }
}

