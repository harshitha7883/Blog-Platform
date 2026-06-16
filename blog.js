// Load saved posts when page opens
window.onload = function () {
    loadPosts();
};

// Add New Blog Post
function addPost() {

    let title = document.getElementById("title").value;
    let content = document.getElementById("content").value;

    if (title === "" || content === "") {
        alert("Please enter title and content");
        return;
    }

    let post = {
        title: title,
        content: content
    };

    let posts =
        JSON.parse(localStorage.getItem("posts")) || [];

    posts.push(post);

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";

    loadPosts();
}

// Load Posts
function loadPosts() {

    let blogContainer =
        document.getElementById("blogContainer");

    blogContainer.innerHTML = "";

    let posts =
        JSON.parse(localStorage.getItem("posts")) || [];

    posts.forEach((post, index) => {

        blogContainer.innerHTML += `

        <div class="post">

            <h3>${post.title}</h3>

            <p>${post.content}</p>

            <button onclick="deletePost(${index})">
                Delete Post
            </button>

            <div class="comments">

                <h4>Comments</h4>

                <div class="comment-list"></div>

                <input type="text"
                       class="comment-input"
                       placeholder="Write a comment">

                <button onclick="addComment(this)">
                    Add Comment
                </button>

            </div>

        </div>

        `;
    });
}

// Delete Post
function deletePost(index) {

    let posts =
        JSON.parse(localStorage.getItem("posts")) || [];

    posts.splice(index, 1);

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );

    loadPosts();
}

// Add Comment
function addComment(button) {

    let commentInput =
        button.previousElementSibling;

    let commentText =
        commentInput.value.trim();

    if (commentText === "") {
        alert("Enter a comment");
        return;
    }

    let commentList =
        button.parentElement.querySelector(
            ".comment-list"
        );

    let comment =
        document.createElement("div");

    comment.className = "comment";

    comment.innerText = commentText;

    commentList.appendChild(comment);

    commentInput.value = "";
}