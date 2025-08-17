const apiUrl = "https://jsonplaceholder.typicode.com/posts";

if (document.getElementById("posts")) {
  fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
      const postsDiv = document.getElementById("posts");
      postsDiv.innerHTML = ""; 
      data.slice(0, 6).forEach(post => {
        postsDiv.insertAdjacentHTML("beforeend", `
          <div class="post">
            <h2>${post.title}</h2>
            <p>${post.body}</p>
            <img src="https://picsum.photos/300?random=${post.id}" alt="Imagem do Post">
          </div>
        `);
      });
    })
    .catch(err => {
      document.getElementById("posts").innerHTML = "<p>Erro ao carregar posts.</p>";
      console.error(err);
    });
}

if (document.getElementById("createForm")) {
  document.getElementById("createForm").addEventListener("submit", e => {
    e.preventDefault();
    const title = document.getElementById("title").value.trim();
    const body = document.getElementById("body").value.trim();
    const msg = document.getElementById("msg");

    if (!title || !body) {
      msg.textContent = "Preencha todos os campos.";
      msg.style.color = "red";
      return;
    }

    fetch(apiUrl, {
      method: "POST",
      body: JSON.stringify({ title, body, userId: 1 }),
      headers: { "Content-Type": "application/json" }
    })
    .then(res => res.json())
    .then(data => {
      msg.textContent = `Post criado com ID: ${data.id}`;
      msg.style.color = "green";
      document.getElementById("createForm").reset();
    })
    .catch(err => {
      msg.textContent = "Erro ao criar post.";
      msg.style.color = "red";
      console.error(err);
    });
  });
}

if (document.getElementById("deleteForm")) {
  document.getElementById("deleteForm").addEventListener("submit", e => {
    e.preventDefault();
    const id = document.getElementById("postId").value;
    const msgDelete = document.getElementById("msgDelete");

    if (!id) {
      msgDelete.textContent = "Informe um ID válido.";
      msgDelete.style.color = "red";
      return;
    }

    fetch(`${apiUrl}/${id}`, { method: "DELETE" })
      .then(res => {
        if (res.ok) {
          msgDelete.textContent = `Post ${id} deletado!`;
          msgDelete.style.color = "green";
          document.getElementById("deleteForm").reset();
        } else {
          throw new Error("Erro ao deletar");
        }
      })
      .catch(err => {
        msgDelete.textContent = "Erro: post não encontrado.";
        msgDelete.style.color = "red";
        console.error(err);
      });
  });
}
