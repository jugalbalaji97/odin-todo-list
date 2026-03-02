export class TodoItem{
    constructor() {
        this.id = crypto.randomUUID();
        this.title = "";
        this.description = "";
        this.dueDate = "";
        this.priority = "";
    }

    render() {
        const todo = document.createElement("div");
        const todoTitle = document.createElement("h3");
        const todoDescription = document.createElement("p");
        todoTitle.textContent = this.title;
        todoDescription.textContent = this.description;
        todo.appendChild(todoTitle);
        todo.appendChild(todoDescription);
        return todo;
    }
}

export function getTodoInput(todoItem) {
    for (const field in todoItem) {
        if (field != 'id') todoItem[field] = prompt(`Enter input for ${field}: `);
    }
}