import { initPosts} from "./posts.js";
import { initUsers } from "./users.js";
import { initTodos } from "./todos.js";






const tabButtons = document.querySelectorAll(".tab-btn");

const sections = document.querySelectorAll(".tab-content");
const statusBox = document.getElementById("status-message");


tabButtons.forEach(function (button) {
    button.addEventListener("click",function(){
        tabButtons.forEach(function(btn){
            btn.classList.remove("active");
        });
        button.classList.add("active");

        sections.forEach(function(section){
            section.classList.add("hidden");
        });
        const targetId = button.dataset.tab;
        document.getElementById(targetId).classList.remove("hidden");
    });
});
async function startApp (){
    try {
        statusBox.textContent = "Loading dashboard data ...";
        statusBox.classList.remove ("hidden");
         await Promise.all([
            initPosts(),
            initUsers(),
            initTodos(),
         ]);

        statusBox.classList.add("hidden");
    } catch (error){
        statusBox.textContent = "Could not load data. Please check your internet connection.";
    }
}
startApp();