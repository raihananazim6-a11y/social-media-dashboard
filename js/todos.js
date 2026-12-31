import { fetchData } from "./api.js";
const todosList = document.getElementById("todos-list");
const totalE1 = document.getElementById("total-todos");
const completedE1 = document.getElementById("completed-todos");
const pendingE1 = document.getElementById("pending-todos");
const filterButtons = document.querySelectorAll(".todo-filter-btn");

let allTodos = [];
 export async function initTodos() {
    allTodos = await fetchData("/todos");

    const completedCount = allTodos.filter(function(t) {
        return t.completed === true;

    } ).length;
    totalE1.textContent = allTodos.length;
    completedE1.textContent = completedCount;
    pendingE1.textContent = allTodos.length - completedCount;

    renderTodos(allTodos);
 }
 function renderTodos(todos) {
    todosList.textContent = "";

    todos.forEach(function (todo) {
        const item = document.createElement("div");
        item.className = "todo-item";

        const title = document.createElement("span");
        title.textContent = todo.title;

        const badge = document.createElement("span");
        if (todo.completed){
            badge.className = "badge-done";
            badge.textContent = "Completed";
        }else {
            badge.className = "badge-pending";
            badge.textContent = "Pending";
        }
        item.append(title, badge);
        todosList.appendChild(item);

    });
 }

 filterButtons.forEach(function( button){
    button.addEventListener("click",function (){
        const status = button.dataset.status;


        if(status === "completed"){
            renderTodos(allTodos.filter((t) => t.completed));
        }else if (status === "pending"){
            renderTodos(allTodos.filter((t) => !t.completed));
        }else {
            renderTodos(allTodos);
        }
    } );
 });