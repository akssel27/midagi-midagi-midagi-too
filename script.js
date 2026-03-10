const kast = document.querySelector("#kast");
const lisaNupp = document.querySelector("#lisa");
const todoList = document.querySelector("#todo-list");

async function fetchTodos() {
  const response = await fetch('https://tinkr.tech/sdb/my_database');
  const todos = await response.json();
  todos.forEach(todo => lisaElement(todo.text, todo.id));
}

async function lisaTodo(text) {
  const response = await fetch('https://tinkr.tech/sdb/my_database', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({text})
  });
  const todo = await response.json();
  lisaElement(todo.text, todo.id);
}

async function kustutaTodo(id, element) {
  await fetch(`https://tinkr.tech/sdb/my_database/${id}`, {method: 'DELETE'});
  element.remove();
}

function lisaElement(text, id) {
  const li = document.createElement("li");
  li.textContent = text;
  
  const nupp = document.createElement("button");
  nupp.textContent = "Kustuta";
  nupp.onclick = () => kustutaTodo(id, li);
  
  li.appendChild(nupp);
  todoList.appendChild(li);
}

lisaNupp.onclick = () => {
  const tekst = kast.value.trim();
  if (tekst) {
    lisaTodo(tekst);
    kast.value = "";
  }
};

fetchTodos();