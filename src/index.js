import {Project} from "./components/project/project.js";

const projects = {};
let active_project;

function createProject() {
    const project = new Project();
    projects[project.id] = project;
    return project
}

const createProjectButton = document.querySelector("#create-project-button");
const addToDoButton = document.querySelector("#add-todo-button");
const projectPane = document.querySelector("#projects-pane");
const todosPane = document.querySelector("#todos-pane");

function refresh() {
    todosPane.replaceChildren();
    for(const todoID in projects[active_project].todoList) {
        todosPane.append(projects[active_project].todoList[todoID].render());
    }
}

createProjectButton.addEventListener("click", (e) => {
    e.stopPropagation();
    let project = createProject();
    let projectButton = project.render();
    projectButton.addEventListener("click", (e) => {
        e.stopPropagation();
        active_project = project.id;
        refresh();
    })
    projectPane.appendChild(projectButton);
    active_project = project.id;
    refresh();
})

addToDoButton.addEventListener("click", async (e) => {
    e.stopPropagation();
    await projects[active_project].addTodoItem();
    refresh();
})