export default class TodoItem{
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

    getInput() {
        return new Promise((resolve) => {
            const todoInput = document.createElement("dialog");
            document.body.appendChild(todoInput);
            const todoInputHeading = document.createElement("h3");
            todoInputHeading.textContent = "Create Todo";
            todoInput.appendChild(todoInputHeading);
            const todoInputForm = document.createElement("form");
            todoInput.appendChild(todoInputForm)

            function createField(fieldID, label, itemInput) {
                const itemField = document.createElement("div");
                todoInputForm.appendChild(itemField);
                const itemLabel = document.createElement("label");
                itemField.appendChild(itemLabel)
                itemField.appendChild(itemInput);
                
                itemInput.id = fieldID;
                itemLabel.for = fieldID;
                itemInput.name = fieldID;
                itemLabel.textContent = label;
            }

            const titleInput = document.createElement("input");
            titleInput.type = "text";
            createField("title", "Title: ", titleInput);

            const descriptionInput = document.createElement("textarea");
            descriptionInput.rows = 5;
            descriptionInput.cols = 50;
            createField("description", "Description: ", descriptionInput);

            const dueDateInput = document.createElement("input");
            dueDateInput.type = "datetime-local";
            createField("dueDate", "Due date: ", dueDateInput);

            const priorityInput = document.createElement("select");
            for(let priority of ["high", "medium", "low"]) {
                let priorityItem = document.createElement("option");
                priorityItem.value = priority;
                priorityItem.textContent = priority;
                priorityInput.appendChild(priorityItem);
            }
            createField("priority", "Priority: ", priorityInput);
            
            const addTodoItemButton = document.createElement("button");
            addTodoItemButton.textContent = "Create Todo";
            addTodoItemButton.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                if(titleInput.value) {
                    this.title = titleInput.value;
                    this.description = descriptionInput.value;
                    this.dueDate = dueDateInput.value;
                    this.priority = priorityInput.value;

                    todoInput.close();
                    resolve(true);
                }
            })
            todoInputForm.appendChild(addTodoItemButton);

            const cancelButton = document.createElement("button");
            cancelButton.textContent = "Cancel";
            cancelButton.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();

                todoInput.close();
                resolve(false);
            })
            todoInputForm.appendChild(cancelButton);
            
            todoInputForm.reset();
            todoInput.showModal();
        })
    }
}