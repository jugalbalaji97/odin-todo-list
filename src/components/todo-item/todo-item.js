export class TodoItem{
    constructor(project) {
        this.id = crypto.randomUUID();
        this.project = project;
        this.title = "";
        this.description = "";
        this.dueDate = "";
        this.priority = "";
    }

    render() {
        const todo = document.createElement("div");
        todo.id = `id_${this.id}`;

        const todoTitle = document.createElement("h3");
        todoTitle.textContent = this.title;
        todo.appendChild(todoTitle);

        const todoDescription = document.createElement("p");
        todoDescription.textContent = this.description;
        todo.appendChild(todoDescription);

        const todoDeleteButton = document.createElement("button");
        todoDeleteButton.id = `delete_${this.id}`
        todoDeleteButton.textContent = "Delete";
        todoDeleteButton.addEventListener('click', (e) => {
            e.stopPropagation();
            this.delete();
        })
        todo.appendChild(todoDeleteButton);
        
        return todo;
    }

    delete() {
        const todoItem = document.querySelector(`#id_${this.id}`);
        todoItem.remove();
        this.project.deleteTodoItem(this.id);
    }
}

export function getTodoInput(todoItem) {
    for (const field in todoItem) {
        if (field != 'id' & field != 'project') todoItem[field] = prompt(`Enter input for ${field}: `);
    }
}