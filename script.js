
const form = document.getElementById("commentForm");
const commentList = document.getElementById("commentList");

function loadComments() {
    const comments = JSON.parse(localStorage.getItem("comments")) || [];
    commentList.innerHTML = "";

    comments.forEach(c => {
        const div = document.createElement("div");
        div.classList.add("comment");
        div.innerHTML = `<h4>${c.name}</h4><p>${c.comment}</p>`;
        commentList.appendChild(div);
    });
}

form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    const comment = document.getElementById("comment").value;

    const comments = JSON.parse(localStorage.getItem("comments")) || [];

    comments.push({name, comment});

    localStorage.setItem("comments", JSON.stringify(comments));

    form.reset();
    loadComments();
});

loadComments();
