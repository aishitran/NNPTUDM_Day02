async function LoadData() {
  let res = await fetch("http://localhost:3000/posts");
  let posts = await res.json();

  let body = document.getElementById("body_table");
  body.innerHTML = "";

  for (const post of posts) {
    let style = post.isDeleted
      ? "text-decoration: line-through; color: gray;"
      : "";

    body.innerHTML += `
      <tr style="${style}">
        <td>${post.id}</td>
        <td>${post.title}</td>
        <td>${post.views}</td>
        <td>
          <button onclick="EditPost('${post.id}')">Edit</button>
          <button onclick="DeletePost('${post.id}')">Soft Delete</button>
        </td>
      </tr>
    `;
  }
}

// Auto ID Post (max + 1)
async function GetNewPostId() {
  let res = await fetch("http://localhost:3000/posts");
  let posts = await res.json();

  let maxId = 0;
  posts.forEach(p => {
    let num = parseInt(p.id);
    if (num > maxId) maxId = num;
  });

  return String(maxId + 1);
}

async function Save() {
  let id = document.getElementById("id_txt").value.trim();
  let title = document.getElementById("title_txt").value;
  let views = document.getElementById("view_txt").value;


  if (id === "") {
    id = await GetNewPostId();

    await fetch("http://localhost:3000/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: id,
        title: title,
        views: Number(views),
        isDeleted: false
      })
    });

    console.log("✅ Created new post");

  } else {
    let oldRes = await fetch("http://localhost:3000/posts/" + id);
    let oldPost = await oldRes.json();

    await fetch("http://localhost:3000/posts/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: id,
        title: title,
        views: Number(views),
        isDeleted: oldPost.isDeleted
      })
    });

    console.log("✅ Updated post");
  }

  // Clear input
  document.getElementById("id_txt").value = "";
  document.getElementById("title_txt").value = "";
  document.getElementById("view_txt").value = "";

  LoadData();
}

// Edit Post
async function EditPost(id) {
  let res = await fetch("http://localhost:3000/posts/" + id);
  let post = await res.json();

  document.getElementById("id_txt").value = post.id;
  document.getElementById("title_txt").value = post.title;
  document.getElementById("view_txt").value = post.views;
}

// Soft Delete Post
async function DeletePost(id) {
  let res = await fetch("http://localhost:3000/posts/" + id);
  let post = await res.json();

  post.isDeleted = true;

  await fetch("http://localhost:3000/posts/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post)
  });

  LoadData();
}

async function LoadComments() {
  let res = await fetch("http://localhost:3000/comments");
  let comments = await res.json();

  let table = document.getElementById("comment_table");
  table.innerHTML = "";

  for (const cmt of comments) {
    let style = cmt.isDeleted
      ? "text-decoration: line-through; color: gray;"
      : "";

    table.innerHTML += `
      <tr style="${style}">
        <td>${cmt.id}</td>
        <td>${cmt.text}</td>
        <td>${cmt.postId}</td>
        <td>
          <button onclick="EditComment('${cmt.id}')">Edit</button>
          <button onclick="DeleteComment('${cmt.id}')">Soft Delete</button>
        </td>
      </tr>
    `;
  }
}

// Auto ID Comment (max + 1)
async function GetNewCommentId() {
  let res = await fetch("http://localhost:3000/comments");
  let cmts = await res.json();

  let maxId = 0;
  cmts.forEach(c => {
    let num = parseInt(c.id);
    if (num > maxId) maxId = num;
  });

  return String(maxId + 1);
}

async function SaveComment() {
  let id = document.getElementById("cmt_id").value.trim();
  let text = document.getElementById("cmt_text").value;
  let postId = document.getElementById("cmt_postId").value;

  // CREATE NEW
  if (id === "") {
    id = await GetNewCommentId();

    await fetch("http://localhost:3000/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: id,
        text: text,
        postId: postId,
        isDeleted: false
      })
    });

    console.log("✅ Created new comment");

  } else {

    let oldRes = await fetch("http://localhost:3000/comments/" + id);
    let oldCmt = await oldRes.json();

    await fetch("http://localhost:3000/comments/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: id,
        text: text,
        postId: postId,
        isDeleted: oldCmt.isDeleted
      })
    });

    console.log("✅ Updated comment");
  }

  // Clear input
  document.getElementById("cmt_id").value = "";
  document.getElementById("cmt_text").value = "";
  document.getElementById("cmt_postId").value = "";

  LoadComments();
}

// Edit Comment
async function EditComment(id) {
  let res = await fetch("http://localhost:3000/comments/" + id);
  let cmt = await res.json();

  document.getElementById("cmt_id").value = cmt.id;
  document.getElementById("cmt_text").value = cmt.text;
  document.getElementById("cmt_postId").value = cmt.postId;
}

// Soft Delete Comment
async function DeleteComment(id) {
  let res = await fetch("http://localhost:3000/comments/" + id);
  let cmt = await res.json();

  cmt.isDeleted = true;

  await fetch("http://localhost:3000/comments/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cmt)
  });

  LoadComments();
}

LoadData();
LoadComments();
