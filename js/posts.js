import {fetchData} from "./api.js";
const postsGrid = document .getElementById("posts-grid");
const searchInput = document.getElementById("search-input");
const authorFilter = document.getElementById("author-filter");
const clearBtn = document.getElementById("clear-filters-btn");

const postsSection = document.getElementById("posts-section");
const detailsSection = document.getElementById("post-details-section");
const detailsContent = document.getElementById("post-details-content");
const commentsList = document.getElementById("comments-list");
const backBtn = document.getElementById("back-to-posts-btn");

let allPosts = [];
let usersMap = {};

export async function initPosts() {
    const [posts , users] = await Promise.all ([
        fetchData("/posts"),
        fetchData("/users"),
    ]);
    allPosts = posts;


    users.forEach(function(user) {
        usersMap[user.id] = user.name;
        const option = document.createElement("option");
        option.value = user.id;
        option.textContent = user.name;
        authorFilter.appendChild(option);
    });

    renderPosts(allPosts);
}
function renderPosts(posts) {
    postsGrid.textContent = "";

    if(posts.length === 0){
        const emptyMsg = document.createElement("p");
        emptyMsg.textContent = "No result found.";
        postsGrid.appendChild(emptyMsg);
        return;
    }
    posts.forEach(function(post){
        const card = document.createElement("div");
        card.className = "card";

        const author = document.createElement("small");
        author.textContent ="By:" + (usersMap[post.userId] || "Unknown");


        const title = document.createElement("h3");
        title.textContent = post.title;

        const excerpt = document.createElement("p");
        excerpt.textContent = post.body.slice (0, 90) + "...";

        const btn = document.createElement("button");
        btn.className = "btn-primary";
        btn.textContent = "View Details";
        btn.dataset.postId = post.id;


        card.append(author, title, excerpt, btn);
        postsGrid.appendChild(card);
    });
} 
function filterPosts(){
    const text = searchInput.value.toLowerCase();
    const selectedAuthor = authorFilter.value;


    const filtered = allPosts.filter(function(post) {
        const matchTitle = post.title.toLowerCase().includes(text);
        const matchAuthor = selectedAuthor === "" || String(post.userId) === selectedAuthor;
        return matchTitle && matchAuthor;
    });
    renderPosts(filtered);
}
searchInput.addEventListener("input", filterPosts);
authorFilter.addEventListener("change", filterPosts);

clearBtn.addEventListener("click", function (){
    searchInput.value = "";
    authorFilter.value ="";
    renderPosts(allPosts);
});
postsGrid.addEventListener("click",async function(event){
    if(!event.target.matches("button[data-post-id]")) return;

    const postId = event.target.dataset.postId;
    postsSection.classList.add("hidden");
    detailsSection.classList.remove("hidden");
    detailsContent.textContent = "Loading post details...";
    commentsList.textContent = "";


    const[post, comments] = await Promise.all([
        fetchData(`/posts/${postId}`),
        fetchData(`/posts/${postId}/comments`),
    ]);
    detailsContent.textContent = "";
    const title = document.createElement("h2");
    title.textContent = post.title;
    const body = document.createElement("p");
    body.textContent = post.body;
    detailsContent.append(title, body);

    comments.forEach(function (comment){
        const box = document.createElement("div");
        box.className = "comment-card";

        const name = document.createElement("strong");
        name.textContent = `${comment.name}(${comment.email})`;

        const text = document.createElement("p");
        text.textContent = comment.body;

        box.append(name, text);
        commentsList.appendChild(box);
    });
});
backBtn.addEventListener("click", function () {
    detailsSection.classList.add("hidden");
    postsSection.classList.remove("hidden");
});
