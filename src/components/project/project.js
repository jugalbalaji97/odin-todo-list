import TodoItem from "../todo-item/todo-item.js";

export class Project {
    constructor() {
        this.id = crypto.randomUUID();
        this.todoList = {};
    }

    async addTodoItem() {
        const todoItem = new TodoItem(this);
        let userResponse = await todoItem.getInput();
        if(userResponse) this.todoList[todoItem.id] = todoItem;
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

