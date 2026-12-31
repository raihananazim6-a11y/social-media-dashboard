import { fetchData } from "./api.js";
const usersGrid = document.getElementById("users-grid");
const usersSection = document.getElementById("users-section");
const profilterSection = document.getElementById("user-profile-section");
const profileDetails = document.getElementById("user-profile-details");
const userPostsGrid = document.getElementById("user-posts-grid");
const backToUserBtn = document.getElementById("back-to-users-btn");

export async function initUsers() {
    const users = await fetchData("/users");
    usersGrid.textContent = "";

    users.forEach(function(user) {
        const card = document.createElement("div");
        card.className = "card";

        const name = document.createElement("h3");
        name.textContent = user.name;

        const username = document.createElement("p");
        username.textContent = "@" + user.username;

        const email = document.createElement("p");
        email.textContent = user.email;

        const btn = document.createElement("button");
        btn.className = "btn-primary";
        btn.textContent = "View Profile";
        btn.dataset.userId = user.id;

        card.append(name, username, email, btn);
        usersGrid.appendChild(card);
    });
}
usersGrid.addEventListener("click",async function(event) {
    if (!event.target.matches("button[data-user-id]")) return;
    const userId = event.target.dataset.userId;
    usersSection.classList.add("hidden");
    profilterSection.classList.remove("hidden");
    
    const[user, userPosts] = await Promise.all([
        fetchData("/users/" + userId),
        fetchData("/posts?userId=" + userId),
    ]);
    profileDetails.textContent = "";
    const title = document.createElement("h2");
    title.textContent = user.name + "(@" + user.username +  " )";

    const info = document.createElement("p");
    info.textContent = "Email:" + user.email + "|  Phone:" + user.phone + "| City: " + user.address.city;

    profileDetails.append(title, info);
     
    userPosts.forEach(function(post){
        const postCard = document.createElement("h3");
        postTitle.textContent = post.title;

        const postBody = document.createElement("p");
        postBody.textContent = post.body;

        postCard.append(postTitle, postBody);
        userPostsGrid.appendChild(postCard);
    });
});

backToUserBtn?.addEventListener("click", function (){
    profilterSection.classList.add("hidden");
    usersSection.classList.remove("hidden");
});